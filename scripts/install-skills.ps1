# Instala as skills do reelsFlow. Padrão: ~/.claude/skills (global). Com -Project <pasta>: <pasta>/.claude/skills.
# Não sobrescreve skills existentes sem -Force.
param([string]$Project = "", [switch]$Force)

$src = Join-Path $PSScriptRoot "..\skills"
$dest = if ($Project) { Join-Path $Project ".claude\skills" } else { Join-Path $HOME ".claude\skills" }
New-Item -ItemType Directory -Force -Path $dest | Out-Null

Get-ChildItem $src -Directory | ForEach-Object {
  $target = Join-Path $dest $_.Name
  if ((Test-Path $target) -and -not $Force) { Write-Host "Já existe (pulado): $($_.Name)  (use -Force para sobrescrever)"; return }
  Copy-Item $_.FullName $target -Recurse -Force
  Write-Host "Instalada: $($_.Name)"
}
Write-Host "`nDestino: $dest"
