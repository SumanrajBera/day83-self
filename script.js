let split1 = SplitText.create(".start > h1");
let split2 = SplitText.create(".end > h1");

let split3 = SplitText.create(".paraText > p")

let split4 = SplitText.create(".newText > p")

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
        // markers: true
    }
});

gsap.from(split3.words, {
    z: 1500,
    rotationX: 180,
    opacity: 0,
    stagger: {
        each: 0.08,
        from: "random"
    },
    scrollTrigger: {
        trigger: ".paraText",
        start: "top",
        end: "70%",
        scrub: 2,
        pin: true,
        // markers: true
    }
})


gsap.from(split4.words, {
    opacity: 0.5,
    stagger: 0.5,
    scrollTrigger: {
        trigger: ".newText",
        start: "top",
        end: "70%",
        scrub: 2,
        pin: true
    }
})

gsap.from(split2.chars, {
    y: 150,
    stagger: { each: 0.2, from: "center" },
    scrollTrigger: {
        trigger: ".end",
        start: "top top",
        end: "50%",
        scrub: true,
        pin: true
    }
});
