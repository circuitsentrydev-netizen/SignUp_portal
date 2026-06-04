var signupForm = document.getElementById("signupForm");

var usernameInput = document.getElementById("username");
var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var termsCheckbox = document.getElementById("terms");

var usernameError = document.getElementById("usernameError");
var emailError = document.getElementById("emailError");
var passwordError = document.getElementById("passwordError");
var termsError = document.getElementById("termsError");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    var isValid = true;

    // Validate username
    if (usernameInput.value.trim() === "") {
        usernameError.textContent = "Username cannot be empty.";
        usernameInput.style.borderColor = "red";
        isValid = false;
    } else {
        usernameError.textContent = "";
        usernameInput.style.borderColor = "#cccccc";
    }

    // Validate email - must not be empty and must match the required pattern
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput.value.trim() === "") {
        emailError.textContent = "Email cannot be empty.";
        emailInput.style.borderColor = "red";
        isValid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        emailInput.style.borderColor = "red";
        isValid = false;
    } else {
        emailError.textContent = "";
        emailInput.style.borderColor = "#cccccc";
    }

    // Validate password - must not be empty and must be at least 8 characters
    if (passwordInput.value.trim() === "") {
        passwordError.textContent = "Password cannot be empty.";
        passwordInput.style.borderColor = "red";
        isValid = false;
    } else if (passwordInput.value.trim().length < 8) {
        passwordError.textContent = "Password must be at least 8 characters.";
        passwordInput.style.borderColor = "red";
        isValid = false;
    } else {
        passwordError.textContent = "";
        passwordInput.style.borderColor = "#cccccc";
    }

    // Validate terms checkbox
    if (!termsCheckbox.checked) {
        termsError.textContent = "You must agree to the Terms and Conditions.";
        isValid = false;
    } else {
        termsError.textContent = "";
    }

    if (isValid) {
        alert("Sign up successful! Please check your email for verification.");
    }

});


// Countdown timer for the Resend Verification button
var resendBtn = document.getElementById("resendBtn");
var countdown = 10;

var countdownTimer = setInterval(function() {

    countdown = countdown - 1;
    resendBtn.textContent = "Resend Verification (" + countdown + ")";

    if (countdown === 0) {
        clearInterval(countdownTimer);
        resendBtn.disabled = false;
        resendBtn.textContent = "Resend Verification";
    }

}, 1000);
