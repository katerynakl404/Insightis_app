$ErrorActionPreference = 'Stop'
$root = Resolve-Path (Join-Path $PSScriptRoot '..')
Set-Location $root.Path
$port = if ($env:PORT) { $env:PORT } else { '8765' }
$L = [System.Net.HttpListener]::new()
$L.Prefixes.Add("http://localhost:$port/")
$L.Start()
Write-Host "Listening on http://localhost:$port/ (root: $($root.Path))"
while ($L.IsListening) {
  try {
    $c = $L.GetContext()
    $p = $c.Request.Url.AbsolutePath
    if ($p -eq '/') { $p = '/index.html' }
    $f = Join-Path $root.Path ($p.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar))
    if (Test-Path $f -PathType Leaf) {
      $ct = switch -Wildcard ($f) {
        '*.html' { 'text/html; charset=utf-8' }
        '*.css'  { 'text/css; charset=utf-8' }
        '*.js'   { 'application/javascript; charset=utf-8' }
        '*.svg'  { 'image/svg+xml' }
        '*.md'   { 'text/markdown; charset=utf-8' }
        '*.png'  { 'image/png' }
        '*.jpg'  { 'image/jpeg' }
        default  { 'application/octet-stream' }
      }
      $b = [System.IO.File]::ReadAllBytes($f)
      $c.Response.ContentType = $ct
      $c.Response.Headers.Add('Cache-Control', 'no-store, no-cache, must-revalidate')
      $c.Response.Headers.Add('Pragma', 'no-cache')
      $c.Response.ContentLength64 = $b.Length
      $c.Response.OutputStream.Write($b, 0, $b.Length)
      Write-Host "200 $p ($($b.Length) bytes)"
    } else {
      $c.Response.StatusCode = 404
      $msg = [System.Text.Encoding]::UTF8.GetBytes("404: $p")
      $c.Response.OutputStream.Write($msg, 0, $msg.Length)
      Write-Host "404 $p"
    }
    $c.Response.Close()
  } catch {
    Write-Host "ERR: $_"
  }
}
