/* Navigation menu */

const menuToggle = document.querySelector(".mc-menu-toggle")
const menu = document.querySelector(".mc-menu")

if (menuToggle && menu) {
    function setMenu(open) {
        menuToggle.setAttribute("aria-expanded", String(open))
        menu.hidden = !open
    }

    menuToggle.addEventListener("click", () => {
        setMenu(menu.hidden)
    })

    document.addEventListener("click", (event) => {
        if (!event.target.closest(".mc-header")) {
            setMenu(false)
        }
    })

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !menu.hidden) {
            setMenu(false)
            menuToggle.focus()
        }
    })

    menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            setMenu(false)
            menuToggle.focus()
        }
    })
}

// Scroll reveal animations

const revealElements = document.querySelectorAll(".mc-reveal");

if ("IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    const revealObserver = new IntersectionObserver((entries) => {
        const visibleEntries = entries.filter(
            entry => entry.isIntersecting
        );

        visibleEntries.forEach((entry, index) => {
            entry.target.style.setProperty(
                "--mc-reveal-delay",
                `${Math.min(index * 300, 1000)}ms`
            );

            entry.target.classList.add("mc-visible");
            revealObserver.unobserve(entry.target);
        });
    }, {
        threshold: 0.1
    });

    document.documentElement.classList.add("mc-reveal-ready");

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            revealElements.forEach((element) => {
                revealObserver.observe(element);
            });
        });
    });
}
