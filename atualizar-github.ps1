# Envia as alterações do site para o GitHub.
# Uso (na pasta do projeto):
#   powershell -ExecutionPolicy Bypass -File .\atualizar-github.ps1 "Descrição da mudança"

param(
    [string]$Mensagem = "Atualiza o site"
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path ".git")) {
    Write-Host "Esta pasta não tem Git inicializado. Rode os comandos de primeira publicação antes." -ForegroundColor Red
    exit 1
}

git add -A

git diff --cached --quiet
if ($LASTEXITCODE -eq 0) {
    Write-Host "Nenhuma alteração para enviar." -ForegroundColor Yellow
    exit 0
}

git commit -m $Mensagem
git push

Write-Host ""
Write-Host "Pronto. O site atualiza em 1 a 3 minutos." -ForegroundColor Green
