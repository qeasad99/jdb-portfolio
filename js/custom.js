/*header li 하단선 */
$("header li").on("mouseenter", function () {
    $(this).find(".line").css({ width: "100%" });
});
$("header li").on("mouseleave", function () {
    $(this).find(".line").css({ width: "0" });
});
/*header 모바일 메뉴바 */
// 메뉴 열기
$(".menu_open").on("click", function (e) {
    e.preventDefault();

    $(".mo_menu").css("display", "flex").hide().fadeIn(400);
    $(".menu_open").hide();
    $(".menu_close").show();
});


/* 메뉴 이동 */

// // 기존 스크롤 애니메이션 중복 방지
// let menuMoving = false;

// function moveSection(target) {

//     const section = document.querySelector(target);

//     if (!section) return;

//     // 진행 중인 스크롤 애니메이션 정리
//     gsap.killTweensOf(window);
//     $("html, body").stop();

//     // ScrollTrigger 위치 갱신
//     ScrollTrigger.refresh();

//     menuMoving = true;

//     // 해당 섹션으로 이동
//     gsap.to(window, {
//         duration: 1.2,
//         scrollTo: {
//             y: section,
//             offsetY: 80,
//             autoKill: true
//         },
//         ease: "power2.inOut",

//         onComplete: () => {
//             menuMoving = false;
//             ScrollTrigger.update();
//         },

//         onInterrupt: () => {
//             menuMoving = false;
//         }
//     });
// }

let menuMoving = false;

function moveSection(target) {
    const section = document.querySelector(target);

    if (!section) return;

    gsap.killTweensOf(window);
    $("html, body").stop();

    menuMoving = true;

    gsap.to(window, {
        duration: 1.2,
        scrollTo: {
            y: target,
            offsetY: 80,
            autoKill: false
        },
        ease: "power2.inOut",
        onComplete: () => {
            menuMoving = false;
            ScrollTrigger.update();
        },
        onInterrupt: () => {
            menuMoving = false;
        }
    });
}



// PC 메뉴 이동
$(".pc_menu a").on("click", function (e) {

    e.preventDefault();

    if (menuMoving) return;

    const target = $(this).attr("href");

    moveSection(target);
});


// // 모바일 메뉴 이동
// $(".mo_menu a").on("click", function (e) {

//   e.preventDefault();

//   if (menuMoving) return;

//   const target = $(this).attr("href");

//   $(".mo_menu").fadeOut(300);
//   $(".menu_close").hide();
//   $(".menu_open").show();

//   moveSection(target);
// });

/* 모바일 메뉴 이동 */
$(document).on("click", ".mo_menu a", function (e) {
    e.preventDefault();

    const target = $(this).attr("href");

    // 메뉴 먼저 닫기
    $(".mo_menu").stop(true, true).fadeOut(300);
    $(".menu_close").hide();
    $(".menu_open").show();

    // 스크롤 이동
    menuMoving = false;
    moveSection(target);
});
/* 모바일 메뉴 닫기 */
$(".menu_close").on("click", function (e) {
    e.preventDefault();

    $(".mo_menu").stop(true, true).fadeOut(300);
    $(".menu_close").hide();
    $(".menu_open").show();
});



gsap.registerPlugin(ScrollTrigger);

window.addEventListener("scroll", function () {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

/*visual*/
gsap.to(".scroll-btn", {
    opacity: 0,
    y: 20,
    scrollTrigger: {
        trigger: ".visual",
        start: "top top",
        end: "+=100",
        scrub: true
    }
});
gsap.timeline({
    scrollTrigger: {
        trigger: "#visual",
        start: "top top",
        scrub: 2,//스크롤의 영향을 다시 받도록
        pin: true, //고정
    }

})
    .fromTo("#visual p:nth-of-type(1)",
        { x: -50, opacity: 0, scale: 3, }, //시작지점
        { x: 30, opacity: 1, scale: 1, duration: 2 } //끝나는지점

    )
    .fromTo("#visual p:nth-of-type(2)",
        { x: 0, opacity: 0, scale: 2, },
        { x: 50, opacity: 1, scale: 1, duration: 1 }

    )
    .fromTo("#visual p:nth-of-type(3)",
        { x: 0, opacity: 0, scale: 2, },
        { x: 10, opacity: 1, scale: 1, duration: 1 }

    )

    /*DETAIL*/
    .fromTo("#visual h2:nth-of-type(1)",
        { x: 100, opacity: 0, scale: 1, },
        { x: -50, opacity: 1, scale: 1, duration: 1.5 }

    )
    .fromTo("#visual h2:nth-of-type(2)",
        { x: 500, opacity: 0, scale: 1, },
        { x: -200, opacity: 1, scale: 1, duration: 1.5 }

    )
    .fromTo("#visual h2:nth-of-type(2) span",
        { x: 500, opacity: 0, scale: 1, },
        { x: -300, opacity: 1, scale: 1, duration: 1.5 }

    )
    .fromTo("#visual img",
        { x: -5, opacity: 0, scale: 1, },
        { x: 5, opacity: 1, scale: 1, duration: 1.5 }

    )

/*container*/
/*con01+con02 wrap01*/

/* container */
/* con01 + con02 wrap01 */

gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

/* PC 버전 */
mm.add("(min-width: 769px)", () => {

    // VanillaTilt
    if (typeof VanillaTilt !== "undefined") {
        VanillaTilt.init(
            document.querySelectorAll("#con01 .profile-tilt"),
            {
                max: 9,
                speed: 400,
                scale: 1.02,
                glare: true,
                "max-glare": 0.15
            }
        );
    }

    // 기존 PC Pin 애니메이션
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#wrap01",
            start: "top top",
            end: "+=3000",
            scrub: 2,
            pin: true
        }
    });

    tl.fromTo("#con01 h3",
        { y: -100, opacity: 0, scale: 1.2 },
        { y: 80, opacity: 1, scale: 1, duration: 1 }
    )

        .fromTo("#con01 li",
            { x: -60, opacity: 0, scale: 1.05 },
            {
                x: 0,
                opacity: 1,
                scale: 1,
                duration: 0.8,
                stagger: 0.15
            }
        )

        .fromTo("#con02",
            { x: "100%", opacity: 0 },
            { x: "0%", opacity: 1, duration: 2 }
        )

        .fromTo("#con02 h3",
            { y: -100, opacity: 0, scale: 1.2 },
            { y: 80, opacity: 1, scale: 1, duration: 1 }
        )

        .fromTo("#con02 li:nth-of-type(1)>p:nth-of-type(1)",
            { y: -50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1 }
        )

        .fromTo("#con02 li:nth-of-type(1)>p:nth-of-type(2)",
            { y: -50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1 }
        )

        .fromTo("#con02 li:nth-of-type(1)>p:nth-of-type(3)",
            { y: -50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1 }
        )

        .fromTo("#con02 .input",
            { y: -40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2 }
        )

        .fromTo("#con02 .flow-arrow",
            { opacity: 0, scale: 0.85 },
            { opacity: 1, scale: 1, duration: 0.8 }
        )

        .fromTo("#con02 li:nth-of-type(2)>p:nth-of-type(1)",
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 }
        )

        .fromTo("#con02 li:nth-of-type(2)>p:nth-of-type(2)",
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 }
        )

        .fromTo("#con02 li:nth-of-type(2)>p:nth-of-type(3)",
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 }
        )

        .fromTo("#con02 .output",
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2 }
        );

    // PC에서만 실행
});


// 모바일 버전
mm.add("(max-width: 768px)", () => {

    // con01 제목
    gsap.from("#con01 h3", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
            trigger: "#con01 h3",
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    });

    // con01 프로필 카드
    gsap.from("#con01 li", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        scrollTrigger: {
            trigger: "#con01 ul",
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    });

    // con02 제목
    gsap.from("#con02 h3", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
            trigger: "#con02 h3",
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    });

    // INPUT 카드
    gsap.from("#con02 li:nth-child(1)", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
            trigger: "#con02 li:nth-child(1)",
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    });

    // OUTPUT 카드
    gsap.from("#con02 li:nth-child(2)", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
            trigger: "#con02 li:nth-child(2)",
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    });

});

// if (typeof VanillaTilt !== "undefined") {
//     VanillaTilt.init(document.querySelectorAll("#con01 .profile-tilt"), {
//         max: 9,            // 최대 기울기 각도 (8~10 추천)
//         speed: 400,        // 반응 속도
//         scale: 1.02,       // 호버 시 살짝 확대
//         glare: true,       // 은은한 빛 반사 효과
//         "max-glare": 0.15  // 빛 반사 강도
//     });
// }


// gsap.timeline({
//     scrollTrigger: {
//         trigger: "#wrap01",
//         start: "top top",
//         end: "+=3000",
//         scrub: 2,
//         pin: true, //고정
//         // markers: true,
//     }

// })

//     .fromTo("#con01 h3",
//         { y: -100, opacity: 0, scale: 1.2, },
//         { y: 80, opacity: 1, scale: 1, duration: 1 }

//     )

//     .fromTo("#con01 li",
//         { x: -60, opacity: 0, scale: 1.05 },
//         {
//             x: 0,
//             opacity: 1,
//             scale: 1,
//             duration: 0.8,
//             stagger: 0.15
//         }
//     )
//     /* con02 올라오기 */
//     .fromTo("#con02",
//         { x: "100%", opacity: 0 },
//         { x: "0%", opacity: 1, duration: 2 }
//     )
//     .fromTo("#con02 h3",
//         { y: -100, opacity: 0, scale: 1.2 },
//         { y: 80, opacity: 1, scale: 1, duration: 1 }
//     )
//     .fromTo("#con02 li:nth-of-type(1)>p:nth-of-type(1)",
//         { y: -50, opacity: 0 },
//         { y: 0, opacity: 1, duration: 1 }
//     )
//     .fromTo("#con02 li:nth-of-type(1)>p:nth-of-type(2)",
//         { y: -50, opacity: 0 },
//         { y: 0, opacity: 1, duration: 1 }
//     )
//     .fromTo("#con02 li:nth-of-type(1)>p:nth-of-type(3)",
//         { y: -50, opacity: 0 },
//         { y: 0, opacity: 1, duration: 1 }
//     )
//     .fromTo("#con02 .input",
//         { y: -40, opacity: 0 },
//         { y: 0, opacity: 1, duration: 1.2 }
//     )
//     .fromTo("#con02 .flow-arrow",
//         { opacity: 0, scale: 0.85 },
//         { opacity: 1, scale: 1, duration: 0.8 }
//     )
//     .fromTo("#con02 li:nth-of-type(2)>p:nth-of-type(1)",
//         { y: 40, opacity: 0 },
//         { y: 0, opacity: 1, duration: 0.8 }
//     )
//     .fromTo("#con02 li:nth-of-type(2)>p:nth-of-type(2)",
//         { y: 40, opacity: 0 },
//         { y: 0, opacity: 1, duration: 0.8 }
//     )
//     .fromTo("#con02 li:nth-of-type(2)>p:nth-of-type(3)",
//         { y: 40, opacity: 0 },
//         { y: 0, opacity: 1, duration: 0.8 }
//     )
//     .fromTo("#con02 .output",
//         { y: 50, opacity: 0 },
//         { y: 0, opacity: 1, duration: 1.2 }
//     );
/*container*/
/*con03+con04 wrap02*/
/* con03 로고 효과 */

gsap.registerPlugin(ScrollTrigger);

// 글자 분리
Splitting();

// Splitting 실행 후 #con03 p 안쪽 .char에만 인덱스 부여
document.querySelectorAll("#con03 p .char").forEach((el, idx) => {
    el.style.setProperty("--char-index", idx);
});

let logoPath = document.querySelector(".logo-path");
let pathLength = logoPath.getTotalLength();

console.log(pathLength);

// 처음 상태 설정
gsap.set(logoPath, {
    fill: "none",
    stroke: "#1560A8",
    strokeWidth: 3,
    strokeDasharray: pathLength,
    strokeDashoffset: pathLength
});

// 글자 처음 상태 설정
gsap.set("#con03 h4, #con03 p", {
    opacity: 1
});

// 로고 드로잉 애니메이션
let tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".wrap02",
        start: "top top",
        end: "+=3000",
        scrub: 2,
        pin: true,
        // markers: true
    }
});

// 제목 등장
tl.fromTo("#con03 h3",
    {
        y: -100,
        opacity: 0,
        scale: 1.2
    },
    {
        y: 100,
        opacity: 1,
        scale: 1,
        duration: 1
    }
)

    // 로고 그리기
    .to(logoPath, {
        strokeDashoffset: 0,
        ease: "none",
        duration: 3
    })

    // 로고 색상 채우기
    .to(logoPath, {
        fill: "#1e69af",
        duration: 0.5
    })
    // 이름 등장
    .fromTo("#con03 h4 .char",
        {
            opacity: 0,
            x: -50,
            rotation: -45
        },
        {
            opacity: 1,
            x: 0,
            rotation: 0,
            duration: 0.8,
            stagger: 0.08
        },
        "<"
    )

    // 설명 등장 (원래 CSS slide-in 실행)
    .add(() => {
        document.querySelector("#con03 p")?.classList.add("is-active");
    }, "<")
    /*con04 올라오기*/
    .fromTo("#con04",
        { x: "100%", opacity: 0 },
        { x: "0%", opacity: 1, duration: 2 }
    )

    // 제목 등장
    .fromTo("#con04 h3",
        {
            y: -100,
            opacity: 0
        },
        {
            y: 0,
            opacity: 1,
            duration: 1
        }
    )

    // li 순서대로 등장
    .fromTo("#con04 li",
        {
            x: 100,
            opacity: 0
        },
        {
            x: 0,
            opacity: 1,
            duration: 1,
            stagger: 1
        }
    )// main 등장할 때 li 반투명하게
    .to("#con04 li",
        {
            opacity: 0.2,
            duration: 1
        }
    )
    .fromTo("#con04 .main",
        { x: "-50%", y: "-20%", opacity: 0, scale: 2 },
        { x: "-50%", y: "-50%", opacity: 1, scale: 1, duration: 1 }
    )
/*container*/
/*con05+con06 wrap03*/

/* container */
/* con05+con06 wrap03 */
const wrap03Tl = gsap.timeline({
    scrollTrigger: {
        trigger: "#wrap03",
        start: "top top",
        end: "+=3500",
        scrub: 2,
        pin: true
        // markers: true,
    }
});

const track = document.querySelector("#con06 .project-list");
const flowLine = document.querySelector("#con06 .flow-line");
const cards = gsap.utils.toArray("#con06 .project-list > li");

// 초기 상태: 가로 간격이 일정하도록 scale은 1로 통일하고 y 굴곡만 적용
gsap.set(cards, {
    x: 0,
    y: (i) => (i === 2 ? -8 : i % 2 === 0 ? -34 : 34),
    scale: 1,
    zIndex: (i) => (i === 2 ? 5 : 3),
    transformOrigin: "center center"
});

gsap.set(flowLine, {
    x: 0,
    y: 0
});

wrap03Tl
    // 1. #con05 문구 등장
    .fromTo(
        "#con05 p",
        { y: -60, opacity: 0, scale: 1.5 },
        { y: 0, opacity: 1, scale: 1, duration: 1 }
    )

    // 2. #con06 등장
    .fromTo(
        "#con06",
        { x: "100%", autoAlpha: 0, pointerEvents: "none" },
        {
            x: "0%",
            autoAlpha: 1,
            pointerEvents: "auto",
            duration: 1.8,
            ease: "power2.out"
        },
        "+=0.2"
    )

    // 3. 스크롤에 맞춰 카드 트랙이 왼쪽으로 이동 (마지막 작업물까지 여백 확보)
    .to(
        track,
        {
            x: () => {
                if (!track) return 0;
                const padRight = parseFloat(getComputedStyle(track).paddingRight) || 0;
                const overflow = track.scrollWidth - window.innerWidth + Math.min(padRight, 120);
                return overflow > 0 ? -overflow : 0;
            },
            duration: 4,
            ease: "none"
        },
        "-=0.4"
    )

    // 4. 점선도 위아래가 아니라 곡선 모양 그대로 왼쪽으로 흐름
    .to(
        flowLine,
        {
            x: -260,
            duration: 4,
            ease: "none"
        },
        "<"
    )

    // 5. 이동하면서 카드들이 점선 굴곡을 따라 위/아래로 교차(가로 간격은 일정하게 유지)
    .to(
        cards,
        {
            y: (i) => (i === 2 ? -10 : i % 2 === 0 ? 34 : -34),
            duration: 2,
            ease: "sine.inOut"
        },
        "<+0.6"
    )
    .to(
        cards,
        {
            y: (i) => (i === 2 ? -8 : i % 2 === 0 ? -34 : 34),
            duration: 2,
            ease: "sine.inOut"
        }
    );
/*container*/
/*con07+con08 wrap04*/
/* con07 + con08 wrap04 */

/* wrap04 메인 타임라인 */
const wrap04Tl = gsap.timeline({
    scrollTrigger: {
        trigger: "#wrap04",
        start: "top top",
        end: "+=3000",
        scrub: 2,
        pin: true,
    }
})

    // Project 1 제목
    .fromTo("#con07 h3",
        { y: -100, opacity: 0, scale: 1.2 },
        { y: 80, opacity: 1, scale: 1, duration: 1 }
    )

    // Project 2 등장
    .fromTo("#con08",
        { x: "100%", opacity: 0 },
        { x: "0%", opacity: 1, duration: 2 }
    )

    // Project 2 제목
    .fromTo("#con08 h3",
        { y: -100, opacity: 0, scale: 1.2 },
        { y: 80, opacity: 1, scale: 1, duration: 1 }
    );


// Project 1 이미지
gsap.to(".folio", {
    backgroundPositionY: "100%",
    duration: 10,
    ease: "none",
    scrollTrigger: {
        trigger: "#wrap04",
        start: "top top",
        toggleActions: "play none none reverse"
    }
});

// Project 2 이미지
gsap.to(".folio02", {
    backgroundPositionY: "100%",
    duration: 10,
    ease: "none",
    scrollTrigger: {
        trigger: "#wrap04",
        start: "top top",
        end: "+=3000",
        toggleActions: "play none none reverse"
    }
});


/*con09*/
{
    const con09Cards = gsap.utils.toArray("#con09 .cardset > li");
    const total = con09Cards.length;
    const isMobile = window.innerWidth <= 768;
    const spreadX = isMobile ? 150 : 380;
    const spreadY = isMobile ? 110 : 180;

    con09Cards.forEach((card, i) => {
        if (i === 0) {
            card.classList.add("active");
            gsap.set(card, {
                x: 0,
                y: 0,
                rotation: 0,
                scale: 1,
                zIndex: total + 2,
                opacity: 1
            });
        } else if (i === 1) {
            card.classList.remove("active");
            gsap.set(card, {
                x: spreadX,
                y: spreadY,
                rotation: 9,
                scale: 0.94,
                zIndex: total,
                opacity: 0.96
            });
        } else {
            card.classList.remove("active");
            gsap.set(card, {
                x: spreadX + (i - 1) * 55,
                y: spreadY + (i - 1) * 45,
                rotation: 11,
                scale: 0.9,
                zIndex: total - i,
                opacity: 0
            });
        }
    });

    const con09Tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#con09",
            start: "top top",
            end: `+=${(total - 1) * 900}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                const activeIndex = Math.round(self.progress * (total - 1));
                con09Cards.forEach((card, i) => {
                    card.classList.toggle("active", i === activeIndex);
                });
            }
        }
    });

    for (let i = 0; i < total - 1; i++) {
        const current = con09Cards[i];
        const next = con09Cards[i + 1];
        const afterNext = con09Cards[i + 2];

        con09Tl
            .to(current, {
                x: -spreadX,
                y: -spreadY,
                rotation: -9,
                scale: 0.92,
                opacity: 0.88,
                zIndex: 2,
                duration: 1,
                ease: "power2.inOut"
            }, i)
            .to(next, {
                x: 0,
                y: 0,
                rotation: 0,
                scale: 1,
                opacity: 1,
                zIndex: total + 2,
                duration: 1,
                ease: "power2.inOut"
            }, i);

        if (afterNext) {
            con09Tl.to(afterNext, {
                x: spreadX,
                y: spreadY,
                rotation: 9,
                scale: 0.94,
                opacity: 0.96,
                zIndex: total,
                duration: 1,
                ease: "power2.inOut"
            }, i);
        }
    }
}

/*con10*/

gsap.timeline({
    scrollTrigger: {
        trigger: "#con10",
        scrub: 1,
        start: "top top",
        end: "+=1000",

        // markers: true,
    },
})
    .fromTo("#con10 h3",
        {
            y: -100,
            opacity: 0,
            scale: 1.2,
        },
        {
            y: 80,
            opacity: 1,
            scale: 1,
            duration: 0.2
        }
    )

    .fromTo("#con10 .my",
        {
            x: "-100%",
            opacity: 0
        }, {
        x: "0%",
        opacity: 1
    }, 0
    )
    .fromTo("#con10 .work",
        {
            x: "100%",
            opacity: 0
        }, {
        x: "0%",
        opacity: 1
    }, 0
    )
//body
gsap.timeline({
    scrollTrigger: {
        trigger: "#con10 ul",
        start: "30% 100%",
        end: "top 0%",
        scrub: 3,
        // markers: true,

    }
})
    .to("body", {
        backgroundColor: "#000",
        color: "#fff"
    })
    .to("#con10 .title", {
        position: "fixed",
        left: 0,
        top: 0,

    })
/*title 글자 밖으로 나가게함*/
gsap.timeline({
    scrollTrigger: {
        trigger: "#con10 ul",
        // markers: true,
        scrub: 3,
        start: "60% 100%",
        end: "90% 80%",
    },
})
    .to("#con10 .my", {
        x: "-100%", opacity: 0

    }, 0)
    .to("#con10 .work", {
        x: "100%", opacity: 0
    }, 0)
/*footer*/


const footerTl = gsap.timeline({
    scrollTrigger: {
        trigger: "footer",
        start: "top 85%",
        end: "bottom 100%",
        scrub: 1,
        // markers: true,
    }
});

footerTl
    .from("footer .txt h3", {
        y: -60,
        opacity: 0,
        duration: 1
    })
    .from("footer .txt p", {
        y: 20,
        opacity: 0,
        duration: 0.5
    })
    .from("footer .txt02 p:first-child", {
        y: 30,
        opacity: 0,
        duration: 0.6
    })
    .from("footer .txt02 p:last-child", {
        y: 30,
        opacity: 0,
        duration: 0.6
    })
    .from("footer .info p", {
        x: -30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.5
    });

/*마우스*/
$(document).on("mousemove", function (e) {
    $(".cursor").css({
        left: `${e.clientX}px`,
        top: `${e.clientY}px`
    });
});

$(".inner").on("mouseenter", function () {
    $(".cursor").addClass("on");
});

$(".inner").on("mouseleave", function () {
    $(".cursor").removeClass("on");
});
