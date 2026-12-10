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

