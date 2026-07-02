let menus = document.querySelector(".menu-p")
let overlay = document.querySelector(".overlay")
let video = document.querySelector(".video-container")
let boxes = document.querySelectorAll(".box")
// let images = document.querySelectorAll(".img")
let cat = document.querySelectorAll(".categories")


let flag = 0;
menus.addEventListener("click",()=>{
    if(!flag){
   overlay.style.top ="0%"
    overlay.style.transform = "rotate(5deg)"
    flag = 1;
    } else{
          overlay.style.top ="-120%"
   overlay.style.transform = "rotate(5deg)"

       flag = 0;
     }

})
document.addEventListener("mousemove",(e)=>{
    video.style.top = e.clientY + "px"
    video.style.left = e.clientX + "px"
    video.style.transition = "linear .3s"
    video.style.transform = "translate(-50%,-50%)"


})

// boxes.addEventListener("click",()=>{
//     if(!flag){
//         boxes.style.left ="-800px"
  
//     } else{
        

//        flag = 0;
//      }

// })
boxes.forEach(e=>{
   e.addEventListener("mouseenter",()=>{
        e.style.backgroundColor="plum"
    })
})





let images = document.querySelectorAll(".imag")
let h1 = document.querySelector(".mark")

// console.log(images);
let index = 0;
let interval ;
h1.addEventListener("mouseenter", ()=>{

 interval = setInterval(() => {
        images.forEach(hello => {
  
   hello.style.opacity = 0;
     hello.style.transform = "translateY(50px)";
//    hello.style.transform = "translate(0%,-50px)"

        });

 images[index].style.opacity = 1
images[index].style.transform = "translateY(0px)";

     images[index].style.zIndex = index + 100;
index++;

   if(index >= images.length){
            index = 0;
        }
}, 400);
});
h1.addEventListener("mouseleave",()=>{
     clearInterval(interval);
     images.forEach(hello =>{
        hello.style.opacity = 0;
        //  hello.style.transform = "translate(0%,50px)"

     });
});

/// 2 photos
let photos= document.querySelectorAll(".photos")
let h2 = document.querySelector(".mark1")

// console.log(images);
let index1 = 0;
let interval2 ;
h2.addEventListener("mouseenter", ()=>{

 interval2 = setInterval(() => {
        photos.forEach(hello => {
  
   hello.style.opacity = 0;
     hello.style.transform = "translateY(50px)";
//    hello.style.transform = "translate(0%,-50px)"

        });

 photos[index1].style.opacity = 1
photos[index1].style.transform = "translateY(0px)";

     photos[index1].style.zIndex = index1 + 100;
index1++;

   if(index1 >= photos.length){
            index1 = 0;
        }
}, 400);
});
h2.addEventListener("mouseleave",()=>{
     clearInterval(interval2);
     photos.forEach(hello =>{
        hello.style.opacity = 0;
        //  hello.style.transform = "translate(0%,50px)"

     });
});









