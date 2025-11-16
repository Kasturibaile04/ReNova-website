// locomotive js - smooth scrolling
const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});
// gsap to animate 
gsap.from(".n-link",{
    stagger : .2,
    y:20,
    duration:1,
    ease:Power3,
    opacity:0

});

Shery.textAnimate("#headings h1", {
  //Parameters are optional.
  style: 3,
  y: 10,
  delay: 0.1,
  duration: 2,
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  multiplier: 0.1,
});

gsap.from(".anim2",{
    y:50,
    stagger:.3,
    opacity:0,
    ease:Expo,
    duration:1,

   
});
// Shery.imageEffect("#img-text img",{
//     style:3,
//     // config: ,
//     debug:true
    
// })
// gsap.from("#picture img",{
//     y:50,
//     opacity:0,
//     duration:1,
//     ease:Power3,
//     scrollTrigger:{
//         trigger:#picture,
//     }
    
// });