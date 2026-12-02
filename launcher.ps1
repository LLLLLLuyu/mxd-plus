# 冒险岛小助手 本地启动器：在本机 http://localhost 上提供本文件夹，供浏览器加载识别组件（wasm）并允许窗口捕获。
# 只监听本机，不对外开放；关闭这个窗口即退出。
$ErrorActionPreference = 'Stop'
$root = [IO.Path]::GetFullPath((Split-Path -Parent $MyInvocation.MyCommand.Path)).TrimEnd('\','/')
$listener = $null; $port = 0
for ($p = 17321; $p -lt 17421; $p++) {
  try { $l = New-Object System.Net.HttpListener; $l.Prefixes.Add("http://localhost:$p/"); $l.Start(); $listener = $l; $port = $p; break } catch { }
}
if (-not $listener) { Write-Host '无法启动本地服务（端口都被占用）。'; Read-Host '按回车退出'; exit 1 }
$mime = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.wasm'='application/wasm'; '.png'='image/png'; '.svg'='image/svg+xml'; '.json'='application/json'; '.md'='text/plain; charset=utf-8'; '.ico'='image/x-icon' }
$url = "http://localhost:$port/index.html"
Write-Host "已启动：$url"
Write-Host '使用期间请保持这个窗口打开；关闭窗口即停止。'
try { Start-Process $url } catch { Write-Host '请手动用 Chrome 打开上面的地址。' }
while ($listener.IsListening) {
  $ctx = $listener.GetContext(); $res = $ctx.Response
  try {
    $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
    if (-not $rel) { $rel = 'index.html' }
    $path = [IO.Path]::GetFullPath([IO.Path]::Combine($root, $rel))
    if (-not $path.StartsWith($root) -or -not [IO.File]::Exists($path)) { $res.StatusCode = 404; continue }
    $ext = [IO.Path]::GetExtension($path).ToLower()
    $res.ContentType = $(if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' })
    $res.Headers.Add('Cache-Control', 'no-cache')
    $bytes = [IO.File]::ReadAllBytes($path); $res.ContentLength64 = $bytes.Length
    $res.OutputStream.Write($bytes, 0, $bytes.Length)
  } catch { } finally { try { $res.Close() } catch { } }
}
