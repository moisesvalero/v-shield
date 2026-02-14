document.addEventListener("DOMContentLoaded", () => {
    const lines = document.querySelectorAll(".vs-log-line");
    let delay = 0;

    lines.forEach((line) => {
        const text = line.getAttribute("data-text");
        line.textContent = "";

        setTimeout(() => {
            let i = 0;
            const interval = setInterval(() => {
                line.textContent += text.charAt(i);
                i++;
                if (i === text.length) clearInterval(interval);
            }, 30);
        }, delay);

        delay += text.length * 30 + 300;
    });
});
// Micro‑glitch sutil cada 8–10 segundos
setInterval(() => {
    const lines = document.querySelectorAll(".vs-terminal-line");
    if (lines.length > 0) {
        const last = lines[lines.length - 1];
        last.classList.add("glitch");
        setTimeout(() => last.classList.remove("glitch"), 120);
    }
}, 8000 + Math.random() * 2000);


