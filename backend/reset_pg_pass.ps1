$pgData = "C:\Program Files\PostgreSQL\18\data"
$pgBin  = "C:\Program Files\PostgreSQL\18\bin"
$hbaFile = "$pgData\pg_hba.conf"
$psql    = "$pgBin\psql.exe"
$pg_ctl  = "$pgBin\pg_ctl.exe"

# Backup original hba
Write-Host "Backing up pg_hba.conf..."
Copy-Item $hbaFile "$hbaFile.bak" -Force

# Replace all auth methods with trust temporarily
Write-Host "Setting pg_hba.conf to trust mode..."
$content = Get-Content $hbaFile
$newContent = $content | ForEach-Object {
    if ($_ -match '^(host|local)\s+' -and $_ -notmatch '^#') {
        $_ -replace '(scram-sha-256|md5|peer|ident|password)$', 'trust'
    } else { $_ }
}
$newContent | Set-Content $hbaFile

# Reload PostgreSQL config
Write-Host "Reloading PostgreSQL service..."
Restart-Service -Name "postgresql-x64-18" -Force
Start-Sleep -Seconds 3

# Now connect without password and reset it
Write-Host "Resetting postgres password to 'Admin@123'..."
$env:PGPASSWORD = ""
$result = & $psql -U postgres -c "ALTER USER postgres WITH PASSWORD 'Admin@123';" 2>&1
Write-Host $result

# Restore original hba
Write-Host "Restoring pg_hba.conf to secure mode..."
Copy-Item "$hbaFile.bak" $hbaFile -Force

# Reload again with secure config
Restart-Service -Name "postgresql-x64-18" -Force
Start-Sleep -Seconds 3

# Verify new password
$env:PGPASSWORD = "Admin@123"
$check = & $psql -U postgres -tAc "SELECT current_user;" 2>&1
if ($check -match "postgres") {
    Write-Host "SUCCESS: Password reset and verified!"
} else {
    Write-Host "Verification result: $check"
}
