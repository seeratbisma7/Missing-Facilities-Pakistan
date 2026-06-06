/* SEARCH FILTER */

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    const cityCards = document.querySelectorAll(".city-card");

    searchInput.addEventListener("keyup", function () {

        const searchValue = searchInput.value.toLowerCase();

        cityCards.forEach(function (card) {

            const cityName =
            card.querySelector("h3").innerText.toLowerCase();

            if (cityName.includes(searchValue)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}


/* BACK TO TOP BUTTON */

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    topBtn.addEventListener("click", function () {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}

function submitFeedback(){

    alert("Thank you for your feedback!");

}

const contactForm =
document.getElementById("contactForm");

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        alert("Message Sent Successfully!");

        contactForm.reset();

    });

}