let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

//Function to show the slides 
function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides"); 
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1} //reset to the first slide
  if (n < 1) {slideIndex = slides.length} //reset to the last slide 
  //hide all the slides 
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  //reset the dots 
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block"; //display the current slide 
  dots[slideIndex-1].className += " active";
}

//Make buttons responsive
const rightSound = document.getElementById("right-sound");  //variable that holds correct sound
const wrongSound = document.getElementById("wrong-sound"); //variable that holds wrong sound

//select all elements with quiz
document.querySelectorAll(".quiz").forEach(quiz =>{
  const button = quiz.querySelectorAll(".quiz-button"); //Get all the buttons inside the quiz
  const response = quiz.querySelector(".response"); //Get response in the quiz 

  //for each button
  button.forEach(b => {
    //when users click
    b.addEventListener("click", () => {
      //if users select a correct answer, 
      if (b.dataset.answer === "correct"){
        response.textContent = "You're right!"; 
        response.style.color =  "green"; //set color to green
        rightSound.currentTime = 0; //set time to 0 when clicking 
        rightSound.play(); //play the sound
      } else{ //otherwise, 
        response.textContent = "Nope. Try Again!"; 
        response.style.color = "red"; //set color to red
        wrongSound.currentTime = 0; 
        wrongSound.play(); 
      }
    }); 
  }); 
}); 