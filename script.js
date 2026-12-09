document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches

    if (prefersReducedMotion) return

    function createBloom(clientX, clientY) {
        const bloom = document.createElement("span")
        bloom.className = "mc-bloom"

        bloom.style.left = clientX + "px"
        bloom.style.top = clientY + "px"

        document.body.appendChild(bloom)

        setTimeout(() => {
            bloom.remove()
        }, 2000)
    }

    document.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return

        createBloom(event.clientX, event.clientY)
    })
})