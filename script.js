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
//     config: ,
//     debug:true
    
// })
// Shery.imgeEffect(".img-eff img",{
//      style:3,
//      debug:true
// })
Shery.imageEffect("#b-img ",{
    style:4,
    gooey:true,
    // debug:true
    config:{"uColor":{"value":false},"uSpeed":{"value":0.12,"range":[0.1,1],"rangep":[1,10]},"uAmplitude":{"value":1.5,"range":[0,5]},"uFrequency":{"value":3.5,"range":[0,10]},"geoVertex":{"range":[1,64],"value":1.96},"zindex":{"value":-9996999,"range":[-9999999,9999999]},"aspect":{"value":2.01988568166775},"ignoreShapeAspect":{"value":true},"shapePosition":{"value":{"x":0,"y":0}},"shapeScale":{"value":{"x":0.5,"y":0.5}},"shapeEdgeSoftness":{"value":0,"range":[0,0.5]},"shapeRadius":{"value":0,"range":[0,2]},"currentScroll":{"value":0},"scrollLerp":{"value":0.07},"gooey":{"value":true},"infiniteGooey":{"value":false},"growSize":{"value":2.28,"range":[1,15]},"durationOut":{"value":0.51,"range":[0.1,5]},"durationIn":{"value":1.5,"range":[0.1,5]},"displaceAmount":{"value":0.5},"masker":{"value":true},"maskVal":{"value":1.21,"range":[1,5]},"scrollType":{"value":0},"noEffectGooey":{"value":true},"onMouse":{"value":0},"noise_speed":{"value":0.31,"range":[0,10]},"metaball":{"value":0.17,"range":[0,2]},"discard_threshold":{"value":0.37,"range":[0,1]},"antialias_threshold":{"value":0,"range":[0,0.1]},"noise_height":{"value":0.12,"range":[0,2]},"noise_scale":{"value":6.11,"range":[0,100]}}
});

document.querySelector("#f-text button")
.addEventListener("mouseover",function(){
   gsap.to("#future video",{
    opacity:1,
    duration:1,
    ease:Power4
   })
})

document.querySelector("#f-text button")
.addEventListener("mouseleave",function(){
    gsap.to("#future video",{
    opacity:0,
    duration:1,
    ease:Power4
})
});