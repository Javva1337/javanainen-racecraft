#requires -Version 5.1
$ErrorActionPreference = 'Stop'
if ($env:GITHUB_ACTIONS -or $env:CI -or $env:VERCEL) {
    throw 'Endast lokala kontroller tillåts.'
}

function Invoke-VerifiedStep {
    param([string]$Program, [string[]]$Parameters)
    Write-Host ("Kör {0} {1}" -f $Program, ($Parameters -join ' ')) -ForegroundColor Cyan
    & $Program @Parameters
    if ($LASTEXITCODE -ne 0) {
        throw "$Program misslyckades med felkod $LASTEXITCODE."
    }
}

Push-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
try {
    foreach ($File in @('AGENTS.md', 'docs/LESSONS.md', 'docs/DECISIONS.md')) {
        if (-not (Test-Path -LiteralPath $File -PathType Leaf)) { throw "Saknar $File." }
        $Lines = @(Get-Content -LiteralPath $File -Encoding UTF8)
        if (-not ($Lines -match '^# ')) { throw "Rubrik saknas i $File." }
        if ($File -eq 'AGENTS.md' -and $Lines.Count -ge 80) { throw 'AGENTS.md ska ha färre än 80 rader.' }
        if ($File -ne 'AGENTS.md' -and @($Lines -match '^\| ').Count -lt 2) {
            throw "Loggen i $File saknar poster."
        }
    }
    Invoke-VerifiedStep 'npm.cmd' @('--ignore-scripts', 'run', 'test')
    Invoke-VerifiedStep 'npm.cmd' @('--ignore-scripts', 'run', 'build')
    Write-Host 'Projektets lokala grundkontroller godkända.' -ForegroundColor Green
}
catch {
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}
finally {
    Pop-Location
}
exit 0
