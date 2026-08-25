Get-ChildItem Env: | Where-Object Name -Like 'npm_*' | ForEach-Object { [Environment]::SetEnvironmentVariable($_.Name, $null, 'Process') }
& node .\node_modules\next\dist\bin\next start
