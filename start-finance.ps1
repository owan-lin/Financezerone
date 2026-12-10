$ErrorActionPreference = 'Stop'
$workspaceRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$appUrl = 'http://localhost:4173/'
function Test-Finance {
  $response = $null
  $reader = $null
  try {
    $request = [System.Net.WebRequest]::Create('http://127.0.0.1:4173/')
    $request.Proxy = $null
    $request.Timeout = 2000
    $response = $request.GetResponse()
    $reader = New-Object System.IO.StreamReader($response.GetResponseStream())
    $titleMarker = '<title>' + [char]0x660e + [char]0x8d26
    return $reader.ReadToEnd().Contains($titleMarker)
  } catch { return $false }
  finally {
    if ($reader) { $reader.Dispose() }
    if ($response) { $response.Close() }
  }
}
if (Test-Finance) { Start-Process $appUrl; exit 0 }
$nodeCommand = Get-Command node.exe -ErrorAction SilentlyContinue
if (-not $nodeCommand) { throw 'Node.js was not found. Please install Node.js or add it to PATH.' }
$logDirectory = Join-Path $workspaceRoot 'output'
New-Item -ItemType Directory -Force -Path $logDirectory | Out-Null
$errorLog = Join-Path $logDirectory 'finance-service.log'
# Launch through Windows management so the service is not a child of this terminal.
$startup = New-CimInstance -ClassName Win32_ProcessStartup -ClientOnly -Property @{ ShowWindow = [uint16]0 }
$runner = Join-Path $workspaceRoot 'scripts\serve-finance.cjs'
$result = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{
  CommandLine = ('"{0}" "{1}"' -f $nodeCommand.Source, $runner)
  CurrentDirectory = $workspaceRoot
  ProcessStartupInformation = $startup
}
if ($result.ReturnValue -ne 0) { throw "Windows could not start Finance (code $($result.ReturnValue))." }
for ($attempt = 0; $attempt -lt 20; $attempt++) {
  Start-Sleep -Milliseconds 250
  if (Test-Finance) { Start-Process $appUrl; exit 0 }
  if (-not (Get-Process -Id $result.ProcessId -ErrorAction SilentlyContinue)) { break }
}
throw "Finance failed to start. See $errorLog (port 4173 may be occupied)."
