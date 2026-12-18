# Prepara una PC con Windows para trabajar en Quisoft One.
# Instala lo que falte con winget: Git, GitHub CLI, Node 24, pnpm, SDK de .NET 10 y Docker Desktop.
# Uso (PowerShell): powershell -ExecutionPolicy Bypass -File scripts\preparar-pc.ps1
# Es repetible: lo que ya está instalado se omite.

$ErrorActionPreference = "Stop"

function Instalar($id, $comando) {
    if (Get-Command $comando -ErrorAction SilentlyContinue) {
        Write-Host "OK  $comando ya está instalado"
        return
    }
    Write-Host "... instalando $id"
    winget install -e --id $id --accept-package-agreements --accept-source-agreements --silent
}

Instalar "Git.Git" "git"
Instalar "GitHub.cli" "gh"
Instalar "OpenJS.NodeJS" "node"
Instalar "Microsoft.DotNet.SDK.10" "dotnet"
Instalar "Docker.DockerDesktop" "docker"

if (Get-Command npm -ErrorAction SilentlyContinue) {
    if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) {
        Write-Host "... instalando pnpm"
        npm install -g pnpm
    }
}

Write-Host ""
Write-Host "Pasos manuales que quedan:"
Write-Host " 1. Abre una terminal nueva para que se actualice el PATH."
Write-Host " 2. gh auth login          (inicia sesión en GitHub)"
Write-Host " 3. Abre Docker Desktop una vez y espera a ver 'Engine running'."
Write-Host " 4. git clone https://github.com/Melvin-Ortiz/quisoft-one.git"
Write-Host " 5. En la carpeta: pnpm install; docker compose up -d; cd api; dotnet test"
