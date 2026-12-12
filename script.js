
    (() => {
        "use strict";

        const NS = "http://www.w3.org/2000/svg";

        function mk(tag, attrs, parent) {
            const element = document.createElementNS(NS, tag);
            Object.entries(attrs).forEach(([key, value]) => {
                element.setAttribute(key, String(value));
            });
            parent.appendChild(element);
            return element;
        }

        function mix(a, b, t) {
            return "rgb(" + a.map((v, i) =>
                Math.round(v + (b[i] - v) * t)
            ).join(",") + ")";
        }

        const DARK = [90, 8, 16];
        const LIGHT = [205, 120, 112];

        const arms = document.getElementById("arms");
        const back = document.getElementById("blueBack");
        const front = document.getElementById("blueFront");
        const marks = document.getElementById("marks");

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        // ÜÇ KATMANLI BORDO SARMAL
        if (arms) {
            arms.replaceChildren();

            const ARM_COUNT = 3;
            const STEPS = 90;

            const layers = [
                {
                    R: 340,
                    r0: 72,
                    sweep: 4.3,
                    wid: 2.3,
                    op: 1,
                    off: 0,
                    lines: 72
                },
                {
                    R: 230,
                    r0: 60,
                    sweep: 3.8,
                    wid: 1.8,
                    op: .55,
                    off: Math.PI / 3,
                    lines: 50
                },
                {
                    R: 275,
                    r0: 92,
                    sweep: 4.8,
                    wid: 1.5,
                    op: .3,
                    off: Math.PI / 6,
                    lines: 36
                }
            ];

            layers.forEach(layer => {
                for (let k = 0; k < ARM_COUNT; k++) {
                    const phi =
                        layer.off + k * 2 * Math.PI / ARM_COUNT;

                    for (let j = 0; j < layer.lines; j++) {
                        const s = j / (layer.lines - 1);
                        let d = "";

                        for (let i = 0; i <= STEPS; i++) {
                            const u = i / STEPS;

                            const r =
                                layer.r0 +
                                layer.R * Math.pow(u, .85);

                            const w =
                                layer.wid *
                                Math.pow(
                                    Math.sin(
                                        Math.PI * Math.pow(u, .7)
                                    ),
                                    1.1
                                );

                            const angle =
                                phi + u * layer.sweep + s * w;

                            const x = r * Math.cos(angle);
                            const y = r * Math.sin(angle);

                            d +=
                                (i ? "L" : "M") +
                                x.toFixed(1) + " " +
                                y.toFixed(1) + " ";
                        }

                        const edge = j === 0;

                        mk("path", {
                            d,
                            stroke: edge
                                ? "rgb(90,8,16)"
                                : mix(DARK, LIGHT, s),
                            "stroke-width": edge ? 1.7 : .65,
                            opacity:
                                (edge
                                    ? .95
                                    : .2 + .6 * (1 - s)
                                ) * layer.op
                        }, arms);
                    }
                }
            });

            if (!reduceMotion) {
                mk("animateTransform", {
                    attributeName: "transform",
                    type: "rotate",
                    from: "0",
                    to: "360",
                    dur: "160s",
                    repeatCount: "indefinite"
                }, arms);
            }
        }

        // MAVİ BÉZIER KURDELELERİ
        function ribbon(points, width, count, parent) {
            if (!parent) return;

            for (let j = 0; j < count; j++) {
                const s = j / (count - 1) - .5;
                let d = "";

                for (let i = 0; i <= 70; i++) {
                    const t = i / 70;
                    const m = 1 - t;

                    const x =
                        m*m*m*points[0][0] +
                        3*m*m*t*points[1][0] +
                        3*m*t*t*points[2][0] +
                        t*t*t*points[3][0];

                    const y =
                        m*m*m*points[0][1] +
                        3*m*m*t*points[1][1] +
                        3*m*t*t*points[2][1] +
                        t*t*t*points[3][1];

                    const dx =
                        3*m*m*(points[1][0]-points[0][0]) +
                        6*m*t*(points[2][0]-points[1][0]) +
                        3*t*t*(points[3][0]-points[2][0]);

                    const dy =
                        3*m*m*(points[1][1]-points[0][1]) +
                        6*m*t*(points[2][1]-points[1][1]) +
                        3*t*t*(points[3][1]-points[2][1]);

                    const len = Math.hypot(dx, dy) || 1;

                    const offset =
                        s * width *
                        Math.pow(Math.sin(Math.PI * t), .8);

                    d +=
                        (i ? "L" : "M") +
                        (x - dy / len * offset).toFixed(1) +
                        " " +
                        (y + dx / len * offset).toFixed(1) +
                        " ";
                }

                mk("path", { d }, parent);
            }
        }

        const R1 = [
            [-400, 110],
            [-250, 20],
            [-80, 170],
            [30, 30]
        ];

        const R2 = [
            [10, -30],
            [160, -110],
            [310, -200],
            [405, -100]
        ];

        const R3 = [
            [-330, 250],
            [-200, 200],
            [-110, 120],
            [-20, 60]
        ];

        if (back && front) {
            back.replaceChildren();
            front.replaceChildren();

            ribbon(R1, 80, 30, back);
            ribbon(R2, 70, 26, back);
            ribbon(R3, 46, 18, back);

            ribbon(R1, 70, 14, front);
            ribbon(R2, 60, 12, front);
        }

        // MİSTİK YILDIZLAR VE NOKTALAR
        function star(x, y, size, opacity) {
            const d =
                `M${x} ${y-size}` +
                `Q${x} ${y} ${x+size} ${y}` +
                `Q${x} ${y} ${x} ${y+size}` +
                `Q${x} ${y} ${x-size} ${y}` +
                `Q${x} ${y} ${x} ${y-size}Z`;

            mk("path", {
                d,
                opacity,
                class: "spiro-mark-star"
            }, marks);
        }

        if (marks) {
            marks.replaceChildren();

            star(0, 0, 42, 1);
            star(322, -282, 15, .55);
            star(-292, 212, 13, .55);

            [
                [-215, -258, 4.5],
                [305, -232, 5],
                [338, 40, 3],
                [150, 305, 4],
                [-240, 78, 3.5],
                [-318, -118, 3]
            ].forEach(([x, y, r]) => {
                mk("circle", {
                    cx: x,
                    cy: y,
                    r,
                    class: "spiro-mark-dot"
                }, marks);
            });
        }

        // SAYFA KAYDIRMA ANİMASYONLARI
        if (!reduceMotion && "IntersectionObserver" in window) {
            const elements = document.querySelectorAll(
                ".project-card, .service-box, .about, .contact"
            );

            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: .08 });

            elements.forEach(element => observer.observe(element));
            document.documentElement.classList.add("reveal-ready");
        }

        // FAREYE HAFİF TEPKİ
        if (!reduceMotion) {
            const art = document.getElementById("spiral");
            const hero = document.querySelector(".hero");

            if (art && hero) {
                hero.addEventListener("pointermove", event => {
                    const rect = hero.getBoundingClientRect();

                    const x =
                        (event.clientX - rect.left) /
                        rect.width - .5;

                    const y =
                        (event.clientY - rect.top) /
                        rect.height - .5;

                    art.style.transform =
                        `translate(${x * 10}px, ${y * 10}px)`;
                });

                hero.addEventListener("pointerleave", () => {
                    art.style.transform = "";
                });
            }
        }
    })();
    