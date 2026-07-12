$psql = "C:\Program Files\PostgreSQL\18\bin\psql.exe"
$passwords = @('postgres','Admin@123','admin','password','1234','admin@123','transitops')

foreach ($p in $passwords) {
    $env:PGPASSWORD = $p
    $result = & $psql -U postgres -tAc "SELECT 1" 2>&1
    if ($result -match "^1$") {
        Write-Host "SUCCESS - Password found: $p"
        exit 0
    } else {
        Write-Host "FAIL - Not: $p"
    }
}

Write-Host "None of the common passwords worked. Need to reset postgres password."
exit 1
