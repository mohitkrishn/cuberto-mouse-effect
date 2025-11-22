const cursor = document.querySelector(".cursor");
const spanContainer = document.querySelector(".span-container");

//lerp equation
const lerp = (x, y, a) => x * (1 - a) + y * a;

window.addEventListener("mousemove", (e) => {
    gsap.to(".cursor", {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3,
        ease: "Power2.easeOut"
    })
});

spanContainer.addEventListener("mousemove", (e) => {
    const rect = spanContainer.getBoundingClientRect();

    const xleft = rect.left;
    const xright = rect.right;

    let zeroone = gsap.utils.mapRange(xleft, xright, 0, 1, e.clientX);

    gsap.to(cursor, {
        scale: 8,
    });

    gsap.to(".span-container span", {
        y: "-2.5rem",
        color: "#fff",
    });

    gsap.to(".span-container span", {
        x: lerp(-50, 50, zeroone),
        duration: 0.3,
        ease: "Power2.easeOut"
    });
});

spanContainer.addEventListener("mouseleave", () => {
    gsap.to(cursor, {
        scale: 1,
    });

    gsap.to(".span-container span", {
        y: "0rem",
        color: "#000",
    });

    gsap.to(".span-container span", {
        x: 0,
        duration: 0.3,
        ease: "Power2.easeOut"
    });
});

