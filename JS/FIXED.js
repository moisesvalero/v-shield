if (!document.body.classList.contains("elementor-editor-active")) {

    document.addEventListener('focusin', function(e) {
        const target = e.target;
        const isHidden = target.offsetWidth === 0 && target.offsetHeight === 0;

        if (isHidden && target.tagName === "TEXTAREA") {
            e.preventDefault();
            e.stopImmediatePropagation();
            target.blur();
        }
    }, true);

    document.addEventListener("focusin", function(e) {
        const termInput = document.querySelector("#vs-terminal-command");

        if (e.target === termInput && !e.isTrusted) {
            e.preventDefault();
            e.stopImmediatePropagation();
            termInput.blur();
        }
    }, true);

}


