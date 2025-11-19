let images = [
  { src: "images/Picture2.jpg", caption: "Our Core Team" },
  { src: "images/Picture1.jpg", caption: "Head Of Department" },
  { src: "images/Picture3.jpg", caption: "Cyclist Delivery People" },
  { src: "images/Picture4.jpg", caption: "Founder Of EcoPedal Deliveries" }
];

let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  document.getElementById("lightbox-img").src = images[currentIndex].src;
  document.getElementById("lightbox-caption").textContent = images[currentIndex].caption;
  document.getElementById("lightbox").style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
  document.body.style.overflow = "auto";
}

function changeSlide(direction) {
  currentIndex += direction;
  if (currentIndex < 0) currentIndex = images.length - 1;
  if (currentIndex >= images.length) currentIndex = 0;

  document.getElementById("lightbox-img").src = images[currentIndex].src;
  document.getElementById("lightbox-caption").textContent = images[currentIndex].caption;
}

// Close lightbox if clicking outside image
document.getElementById("lightbox").addEventListener("click", (e) => {
  if (e.target.id === "lightbox") closeLightbox();
});
$(document).ready(function () {

  // Accordion
  $("#accordion").accordion();

  // Tabs
  $("#tabs").tabs();

  // Modal (Opens once when page loads)
  $("#infoModal").dialog({
    modal: true,
    width: 400,
    buttons: {
      Close: function () {
        $(this).dialog("close");
      }
    }
  });

  // Add jQuery fade animations to your lightbox
  $("#lightbox").hide(); // make sure hidden at start

});

// Override your open function to fade in:
function openLightbox(index) {
  currentIndex = index;
  $("#lightbox-img").attr("src", images[currentIndex].src);
  $("#lightbox-caption").text(images[currentIndex].caption);

  $("#lightbox").fadeIn(400);   // jQuery animation
  document.body.style.overflow = "hidden";
}

// Override close function:
function closeLightbox() {
  $("#lightbox").fadeOut(300);  // jQuery fade
  document.body.style.overflow = "auto";
}

// Slide animation
function changeSlide(dir) {
  currentIndex += dir;
  if (currentIndex < 0) currentIndex = images.length - 1;
  if (currentIndex >= images.length) currentIndex = 0;

  $("#lightbox-img").fadeOut(200, function () {
    $("#lightbox-img").attr("src", images[currentIndex].src).fadeIn(200);
  });

  $("#lightbox-caption").text(images[currentIndex].caption);
}
const teamMembers = [
  { name: "T.Shilaluke", role: "Founder & Operations Lead" },
  { name: "L.Khune", role: "Head of Community Engagement" },
  { name: "S.Dingiswayo", role: "Lead Cyclist Trainer" },
  { name: "A.Pahlane", role: "Logistics & Scheduling Manager" }
];

const teamContainer = document.getElementById("dynamic-team");

teamMembers.forEach(member => {
  const li = document.createElement("li");
  li.innerHTML = `<strong>${member.name} –</strong> ${member.role}`;
  teamContainer.appendChild(li);
});
// EmailJS init
emailjs.init("Z2-V5ln5HoarK4JWj"); // replace with your EmailJS User ID

// Dynamically populate vendors
const vendors = ["Tuckshop A", "Tuckshop B", "Tuckshop C", "Vendor D", "Other"];
const vendorSelect = document.getElementById("vendor");
vendors.forEach(vendor => {
  const option = document.createElement("option");
  option.value = vendor;
  option.textContent = vendor;
  vendorSelect.appendChild(option);
});

// Form submission
document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const messageDiv = document.getElementById("message");

  emailjs.sendForm('service_6abl0ho', 'template_jf2b32h', this)
    .then(function(){
      messageDiv.textContent = "Order submitted successfully!";
      messageDiv.style.color = "green";
      document.getElementById("orderForm").reset();
    }, function(error){
      messageDiv.textContent = "Oops! Something went wrong. Try again.";
      messageDiv.style.color = "red";
      console.log('FAILED...', error);
    });
});