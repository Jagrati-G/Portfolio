
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});


const glow = document.createElement("div");
glow.style.position = "fixed";
glow.style.width = "200px";
glow.style.height = "200px";
glow.style.borderRadius = "50%";
glow.style.background = "rgba(0,230,195,0.15)";
glow.style.pointerEvents = "none";
glow.style.filter = "blur(40px)";
glow.style.zIndex = "1";
document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX - 100 + "px";
    glow.style.top = e.clientY - 100 + "px";
});



document.querySelectorAll(".bubbles span").forEach(bubble => {
    bubble.addEventListener("mouseover", () => {
        bubble.style.transform = "scale(1.5)";
        bubble.style.background = "rgba(32, 189, 43, 0.4)";
    });

    bubble.addEventListener("mouseout", () => {
        bubble.style.transform = "scale(1)";
        bubble.style.background = "rgba(0,230,195,0.15)";
    });
});