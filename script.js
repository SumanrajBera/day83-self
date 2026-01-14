let split1 = SplitText.create(".start > h1");

gsap.from(split1.chars, {
    opacity: 0,
    duration: 0.5,
    stagger: { each: 0.1, from: "center" },
});

gsap.to(split1.chars, {
    y: -150,
    stagger: { each: 0.2, from: "center" },
    scrollTrigger: {
        trigger: ".start",
        start: "top top",
        end: "50%",
        scrub: true,
        pin: true,
        markers: true
    }
});

let split2 = SplitText.create(".end > h1");

gsap.from(split2.chars, {
    y: 150,
    stagger: { each: 0.2, from: "center" },
    scrollTrigger: {
        trigger: ".end",
        start: "top top",
        end: "50%",
        scrub: true,
        pin: true,
        markers: true
    }
});