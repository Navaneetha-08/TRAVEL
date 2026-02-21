// 🌸 Auto Changing Hero Background

document.addEventListener("DOMContentLoaded", function () {

    const hero = document.querySelector(".hero-image");

    const images = [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEinb-nSJa51RqlQYtFGK2QkqsLSOBkJkKUA&s.jpg",
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        "https://images.unsplash.com/photo-1473625247510-8ceb1760943f"
    ];

    let current = 0;

    function changeBackground() {
        hero.style.backgroundImage = `url('${images[current]}')`;
        current = (current + 1) % images.length;
    }

    changeBackground(); // initial load
    setInterval(changeBackground, 5000); // change every 5 seconds
});
// Payment Success Modal
let paymentForm = document.getElementById("paymentForm");

if(paymentForm){
    paymentForm.addEventListener("submit", function(e){
        e.preventDefault();
        let modal = new bootstrap.Modal(document.getElementById("successModal"));
        modal.show();
    });
}
// Live Destination Search
document.addEventListener("DOMContentLoaded", function(){
let input = document.getElementById("searchInput");
if(input){
input.addEventListener("keyup", function(){
let filter = input.value.toLowerCase();
let items = document.getElementsByClassName("destination-item");

for(let i=0; i<items.length; i++){
let text = items[i].innerText.toLowerCase();
items[i].style.display = text.includes(filter) ? "" : "none";
}
});
}
});

// Booking Alert
let bookingForm = document.getElementById("bookingForm");
if(bookingForm){
bookingForm.addEventListener("submit", function(e){
e.preventDefault();
alert("🎉 Booking Confirmed! Check payment page 💳");
});
}

// Payment Demo
let PaymentForm = document.getElementById("paymentForm");
if(paymentForm){
paymentForm.addEventListener("submit", function(e){
e.preventDefault();
alert("✅ Payment Successful! Happy Journey 🌸✈️");
});
}