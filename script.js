function showSlide(number){

document
.querySelectorAll(
".slide"
)

.forEach(

slide=>{

slide.classList.add(
"hidden"
);

}

);

document

.getElementById(
"slide"+number
)

.classList.remove(
"hidden"
);

}



function wrong(){

alert(
"Try again 😌"
);

}



function correct(){

document
.getElementById(
"slide3"
)

.innerHTML=

`

<h2>

Achievement 🏆

</h2>

<p>

Best Friend Detector ✨

</p>

<button onclick="showSlide(4)">

Continue

</button>

`;

}



const heart=

document
.getElementById(
"heart"
);



setInterval(

()=>{

if(

document
.getElementById(
"slide2"
)

.classList.contains(
"hidden"
)

)

return;



heart.style.left=

Math.random()*250

+

"px";



heart.style.top=

Math.random()*500

+

"px";



},

700

);



heart.addEventListener(

"click",

()=>{

document
.getElementById(
"slide2"
)

.innerHTML=

`

<h2>

Mission Complete!

🏆

</h2>

<p>

Heart Catcher 💜

</p>

<button onclick="showSlide(3)">

Next

</button>

`;

}

);



function openEnvelope(){

document
.getElementById(
"envelope"
)

.style.display=

"none";



document
.getElementById(
"letter"
)

.classList.remove(
"hidden"
);

}



function showLetterPrize(){

showSlide(5);



document
.getElementById(
"slide5"
)

.innerHTML=

`

<h2>

Achievement 🏆

</h2>

<p>

Letter Explorer 💌

</p>

<button onclick="showSlide(6)">

Continue

</button>

`;

}



function openGift(){

document
.getElementById(
"giftText"
)

.classList.remove(
"hidden"
);

}