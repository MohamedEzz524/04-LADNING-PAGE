gsap.from("nav li", 1, {
  opacity: 0,
  y: 400,
  stagger: 0.2,
});

gsap.to(".main_section img", 2, {
  clipPath: "polygon(0 0 , 100% 0 , 100% 100% , 0 100%  )",
});
gsap.to(".main_section h1", 2, {
  clipPath: "polygon(0 0 , 100% 0 , 100% 100% , 0 100%  )",
});
gsap.to(".main_section p", 1.7, {
  clipPath: "polygon(0 0 , 100% 0 , 100% 100% , 0 100%  )",
});
gsap.to(".main_section a", 1.4, {
  clipPath: "polygon(0 0 , 100% 0 , 100% 100% , 0 100%  )",
});

const btn = document.getElementById("know-more");
const exit = document.getElementById("back");

const tl = gsap.timeline();
tl.paused(true);
tl.to(".second_section", { y: "-100vh", duration: 1, ease: "power2.out" });
tl.to(".line", { y: "-90%", duration: 1, ease: "power2.out" });
tl.to(".title", { y: "100vh", duration: 1, ease: "power2.out" }, "=.2");
tl.from(
  ".glitch_img img",
  {
    y: "100vh",
    duration: 1,
    ease: "power2.out",
    stagger: 0.2,
  },
  "-=.05"
);

tl.to(
  "#turbulnce",
  1.7,
  {
    attr: { baseFrequency: "0 0" },
    delay: 0.01,
    ease: "power2.out",
  },
  "-=.05"
);

btn.addEventListener("click", () => {
  tl.play();
});
exit.addEventListener("click", () => {
  tl.reverse();
});
