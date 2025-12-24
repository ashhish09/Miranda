const scroll = new LocomotiveScroll({
    el: document.querySelector('.page1'),
    smooth: true
});

var tl=gsap.timeline();

tl
.to(".main",{
     x:"-100vh",
     scale:0.4,
     duration:0
})
.to(".main",{
     x:"0vh",
     duration:1,
     ease:"power3.out"
})
.to(".main",{
     rotate:360,
     scale:1,
     duration:1,
     ease:"power3.out"
})

