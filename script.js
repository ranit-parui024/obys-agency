function loaderAnime() {
    var tl = gsap.timeline()
    tl.from(".line h1", {
        y: 170,
        stagger: 0.4,
        duration: 0.6,
        delay: 0.5
    })
    tl.from("#line-counter, .line h2", {
        opacity: 0,
        onStart: function () {
            // timer code
            var h5timer = document.querySelector("#line-counter h5");
            var grow = 0;

            var counter = setInterval(function () {

                if (grow <= 100) {
                    h5timer.innerHTML = String(grow).padStart(2, "0");
                    grow++;
                } else {
                    clearInterval(counter);
                }

            }, 20);
        }
    })
    tl.to(".line h2", {
        opacity: 1,
        animationName: "Anime",
    })
    tl.to("#loader", {
        opacity: 0,
        delay: 1.9,
        duration: 0.5
    })
    tl.from("#page1", {
        y: "100%",
        opacity: 0,
        delay: 0.2,
        ease: "power4.out",
        duration: 0.7

    })
    tl.to("#loader", {
        display: "none"
    })

    // page1 animation
    tl.from("#nav", {
        opacity: 0
    })
    tl.from("#hero1 h1, #hero2 h1, #hero3 h2, #hero4 h1", {
        y: 120,
        stagger: 0.2
    })

}
function cursorAnimation() {
    Shery.mouseFollower({
        skew: true,
        ease: "cubic-bezier(0.23, 1, 0.320, 1)",
        duration: 0.4,
    });
    Shery.makeMagnet("#nav-part2 h4");
}
cursorAnimation();
loaderAnime();
