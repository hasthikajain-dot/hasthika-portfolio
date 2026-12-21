document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".card");

    if ("IntersectionObserver" in window &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.animate(
                        [
                            { opacity: 0, transform: "translateY(25px)" },
                            { opacity: 1, transform: "translateY(0)" }
                        ],
                        { duration: 600, easing: "ease-out" }
                    );

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        cards.forEach(card => observer.observe(card));
    }
});