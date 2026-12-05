// Toggle mobile navigation menu
function toggleMenu() {
  var menu = document.getElementById("navMenu");
  if (menu.className === "nav-links") {
    menu.className += " show-menu";
  } else {
    menu.className = "nav-links";
  }
}

// Handle contact form submission
function sendContactMessage(event) {
  event.preventDefault();

  var name = document.getElementById("userName").value;
  var email = document.getElementById("userEmail").value;
  var message = document.getElementById("userMessage").value;

  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields before sending.");
  } else {
    alert("Thank you, " + name + "! Your message has been sent.");
    document.getElementById("contactForm").reset();
  }
}