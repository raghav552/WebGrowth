gsap.registerPlugin(MotionPathPlugin);

  const cards = gsap.utils.toArray(".card");
  const total = cards.length;

  // spacing on the path (0–1)
  const spacing = 1 / total;

  cards.forEach((card, i) => {
    const delay = i * spacing * 15; // spacing in seconds

    gsap.to(card, {
      duration: 15,        // full loop duration
      repeat: -1,
      ease: "none",
      motionPath: {
        path: "#wavePath",
        align: "#wavePath",
        alignOrigin: [0.5, 0.5],
        start: i * spacing,  // stagger start positions
        end: i * spacing + spacing,
        autoRotate: true
      },
      transformOrigin: "center",
      modifiers: {
        // optional: tilt cards slightly for 3D feel
        rotateY: () => "10deg"
      },
      delay
    });
  });