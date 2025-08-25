const btn1 = document.querySelector("#btn1");
const btn2 = document.querySelector("#btn2"); 
const copyCode = document.querySelector(".copy-code")
let rgb1 = "#051937";
let rgb2 = "#a8eb12";




const haxaValues = () => {
  let hexa = "0123456789abcdef";
  let color = "#";
  for(let i =0; i<6; i++){
    color += hexa[Math.floor(Math.random() * 16)];
  }
  return color; // because all the things are storing in the color varaible;
};


const handleBtn1 = () => {
  rgb1 = haxaValues();
  console.log(rgb1);
  document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1}, ${rgb2})`;
  copyCode.innerText = `backgorund-image: linear-gradient(to right, ${rgb1}, ${rgb2}); `;
  btn1.innerText = `${rgb1}`;
}


const handleBtn2 = () => {
   rgb2 = haxaValues();
  console.log(rgb2);
  document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1}, ${rgb2})`;
  copyCode.innerText = `backgorund-image: linear-gradient(to right, ${rgb1}, ${rgb2})`;
  btn2.innerText = `${rgb2}`;
}


// btn1.addEventListener("click", handleBtn1());  
  //! imp when i am calling handleBtn();    with these are brackets it is not working 
btn1.addEventListener("click", handleBtn1);  //! now it is working 
btn2.addEventListener("click", handleBtn2);

copyCode.addEventListener("click", () => {
  navigator.clipboard.writeText(copyCode.innerText);  //! to copy the text 
  alert("Text Copied");
})