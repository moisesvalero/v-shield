document.addEventListener("DOMContentLoaded", function() {

    const introLine = "Cargando módulo: MOISES.VALERO.security.profile";
    const autoCommand = "help"; 
    const helpLogs = [
        "Comandos disponibles:",
        "audit  - Ejecuta auditoría completa",
        "scan   - Escaneo de puertos y servicios",
        "status - Estado del sistema",
        "help   - Mostrar ayuda"
    ];

    const auto = document.getElementById("vs-auto-command");
    const cursor = document.getElementById("vs-cursor");
    const body = document.getElementById("vs-terminal-body");
    const inputBox = document.getElementById("vs-terminal-input");
    const input = document.getElementById("vs-terminal-command");

    function printLine(text, type = "info") {
        const line = document.createElement("div");
        line.className = "vs-terminal-line " + type;
        line.textContent = text;
        body.appendChild(line);
        body.scrollTop = body.scrollHeight;
    }

    function showIntro() {
        printLine(introLine, "info");
        setTimeout(typeAutoCommand, 600);
    }

    let i = 0;
    function typeAutoCommand() {
        if (i < autoCommand.length) {
            auto.textContent += autoCommand[i];
            i++;
            setTimeout(typeAutoCommand, 70);
        } else {
            cursor.style.display = "none";
            setTimeout(showHelp, 300);
        }
    }

    let logIndex = 0;
    function showHelp() {
        if (logIndex < helpLogs.length) {
            printLine(helpLogs[logIndex], "info");
            logIndex++;
            setTimeout(showHelp, 600);
        } else {
            setTimeout(() => {
                inputBox.style.display = "flex";
                // ❌ input.focus();  ← ELIMINADO
                // No autofocus automático
            }, 400);
        }
    }

    showIntro();

    const responses = {
        "audit": [
            "Iniciando auditoría completa...",
            "Analizando servicios críticos...",
            "Auditoría completada sin errores."
        ],
        "scan": [
            "Escaneando puertos abiertos...",
            "Detectando servicios expuestos...",
            "Escaneo completado."
        ],
        "status": [
            "Monitorización activa: OK",
            "Firewall: Reglas aplicadas",
            "Integridad del sistema: Estable"
        ],
        "help": helpLogs
    };

    input.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            const cmd = input.value.trim();
            printLine("root@v-shield:~# " + cmd, "cmd");
            input.value = "";

            if (responses[cmd]) {
                let j = 0;
                function showUserLogs() {
                    if (j < responses[cmd].length) {
                        printLine(responses[cmd][j], "info");
                        j++;
                        setTimeout(showUserLogs, 600);
                    }
                }
                showUserLogs();
            } else {
                printLine("Comando no reconocido. Escribe 'help' para ver opciones.", "warn");
            }
        }
    });
});



