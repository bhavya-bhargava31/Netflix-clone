// Navbar CSS property in Scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Profile section redirecting
const profileIcon = document.querySelector(".profile-icon");
profileIcon.addEventListener("click", () => {
  window.location.href = "profile-details.html";
});

// Movie card
const movieCard = document.querySelectorAll(".content-card");
movieCard.forEach((card) => {
  card.addEventListener("mouseEnter", () => {
    card.style.transform = "scale(1.05)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});
function searchMovie(){

let input = document.getElementById("searchInput").value.toLowerCase();

let movies = document.querySelectorAll(".content-card");

movies.forEach(function(movie){

let title = movie.getAttribute("data-title");

if(title.includes(input)){
movie.style.display = "block";
}else{
movie.style.display = "none";
}

});

}
document.querySelectorAll(".content-card").forEach(function(card){

card.addEventListener("click", function(){

let link = card.getAttribute("data-link");

window.open(link, "_blank");

});

});