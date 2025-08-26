// DOM Elements
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent page refresh

  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const course = document.getElementById("course").value;

  // Basic Validation
  if (password !== confirmPassword) {
    message.textContent = "❌ Passwords do not match!";
    message.style.color = "red";
    return;
  }

  if (!fullname || !email || !password || !course) {
    message.textContent = "❌ Please fill in all fields!";
    message.style.color = "red";
    return;
  }

  // If valid
  message.textContent = `✅ Registration Successful! Welcome, ${fullname}.`;
  message.style.color = "green";

  // Clear form
  form.reset();
});
