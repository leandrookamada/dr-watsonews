# Registra a rotina diária (scripts/rotina-diaria.sh) no Agendador de Tarefas do Windows.
# Uso:  powershell -ExecutionPolicy Bypass -File scripts\agendar-rotina.ps1 [-Hora 09:30]
# Remover: Unregister-ScheduledTask -TaskName "Dr Watsonews - rotina diaria" -Confirm:$false
param([string]$Hora = "09:30")

$nome   = "Dr Watsonews - rotina diaria"
$bash   = "C:\Program Files\Git\bin\bash.exe"
$script = Join-Path $PSScriptRoot "rotina-diaria.sh"
if (-not (Test-Path $bash)) { throw "Git Bash não encontrado em $bash" }

# PowerShell oculto chamando o Git Bash, para não deixar janela aberta durante a execução.
$cmd    = "& '$bash' '$script'"
$acao   = New-ScheduledTaskAction -Execute "powershell.exe" `
            -Argument "-NoProfile -WindowStyle Hidden -Command `"$cmd`"" `
            -WorkingDirectory (Split-Path $PSScriptRoot -Parent)
$gatilho = New-ScheduledTaskTrigger -Daily -At $Hora
# WakeToRun: acorda o PC se estiver em suspensão/hibernação.
# StartWhenAvailable: se o PC estava desligado às 9:30, roda assim que ele for ligado.
$config = New-ScheduledTaskSettingsSet -WakeToRun -StartWhenAvailable `
            -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
            -ExecutionTimeLimit (New-TimeSpan -Hours 3) -MultipleInstances IgnoreNew
# Roda com o seu usuário logado: os logins do Claude, Codex e agy ficam no seu perfil.
$quem   = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive

Register-ScheduledTask -TaskName $nome -Action $acao -Trigger $gatilho -Settings $config `
  -Principal $quem -Description "Briefing diário do Dr. Watsonews com Codex e agy como verificadores" -Force |
  Select-Object TaskName, State
