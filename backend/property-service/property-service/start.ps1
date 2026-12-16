
$envFile = Join-Path $PSScriptRoot ".env"

if (Test-Path $envFile) {
    Get-Content $envFile | ForEach-Object {
        $line = $_.Trim()

        if ($line -and -not $line.StartsWith("#")) {
            $parts = $line -split "=", 2

            if ($parts.Length -eq 2) {
                [Environment]::SetEnvironmentVariable(
                    $parts[0].Trim(),
                    $parts[1].Trim(),
                    "Process"
                )
            }
        }
    }
}

Set-Location $PSScriptRoot
.\mvnw.cmd spring-boot:run
