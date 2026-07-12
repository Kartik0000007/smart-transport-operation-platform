$env:PGPASSWORD = "Admin@123"
$psql = "C:\Program Files\PostgreSQL\18\bin\psql.exe"

Write-Host "=== Creating database 'transitops' ==="
& $psql -U postgres -c "CREATE DATABASE transitops;" 2>&1 | Write-Host

Write-Host "=== Creating user 'transitops_user' ==="
& $psql -U postgres -c "CREATE USER transitops_user WITH PASSWORD 'Admin@123';" 2>&1 | Write-Host

Write-Host "=== Granting privileges ==="
& $psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE transitops TO transitops_user;" 2>&1 | Write-Host
& $psql -U postgres -d transitops -c "GRANT ALL ON SCHEMA public TO transitops_user;" 2>&1 | Write-Host
& $psql -U postgres -d transitops -c "ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO transitops_user;" 2>&1 | Write-Host
& $psql -U postgres -d transitops -c "ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO transitops_user;" 2>&1 | Write-Host

Write-Host "=== Verifying connection as transitops_user ==="
$env:PGPASSWORD = "Admin@123"
& $psql -U transitops_user -d transitops -c "SELECT current_user, current_database();" 2>&1 | Write-Host

Write-Host "=== ALL DONE ==="
