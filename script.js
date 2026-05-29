function toggleMode(){
    document.body.classList.toggle("dark");
}

function joinUs(){
    alert("Thank you for supporting She Can Foundation!");
}
// CAROUSEL

let index = 0;
const slide = document.getElementById("slide");
const dots = document.querySelectorAll(".dot");

function updateCarousel(){
    slide.style.transform =
        `translateX(-${index * 100}%)`;

    dots.forEach(dot =>
        dot.classList.remove("active-dot")
    );

    dots[index].classList.add("active-dot");
}

function nextSlide(){
    index = (index + 1) % 3;
    updateCarousel();
}

function prevSlide(){
    index = (index - 1 + 3) % 3;
    updateCarousel();
}

function goToSlide(i){
    index = i;
    updateCarousel();
}

/* Auto Slide */

setInterval(nextSlide,4000);
