document.addEventListener("DOMContentLoaded", () => {
    console.log("REVEAL ACTIVADO");

    const reveals = document.querySelectorAll(".reveal");
    console.log("Elementos reveal encontrados:", reveals.length);

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;

        reveals.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < windowHeight - 50) {
                el.classList.add("active");
            }
        });
    };

    revealOnScroll();
    window.addEventListener("scroll", revealOnScroll);
});
