let btn= document.querySelector("button");
let img1 = document.querySelector("#img1");
let img2 = document.querySelector("#img2");

btn.addEventListener("click",()=>{
    let image1= img1.getAttribute("src");
    let image2= img2.getAttribute("src");
   
    img1.setAttribute("src",image2);
    img2.setAttribute("src",image1);
})