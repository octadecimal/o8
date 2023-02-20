Set-Location apps/longlost/server
heroku container:push web --context-path=../../../ --app=longlost-server --verbose | Out-Host
heroku container:release web --app=longlost-server --verbose | Out-Host
Set-Location ../../../

Set-Location apps/longlost/client
heroku container:push web --context-path=../../../ --app=longlost --verbose | Out-Host
heroku container:release web --app=longlost --verbose | Out-Host
Set-Location ../../../