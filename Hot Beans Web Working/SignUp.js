// JavaScript source code

document.getElementById("SignupForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let valid = true;

    // Get field values
    const firstName = document.getElementById("firstName").value.trim();
    const secondName = document.getElementById("secondName").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const resident = document.querySelector('input[name="ukResident"]:checked');

    // Clear previous error messages
    document.querySelectorAll(".ErrorMessage").forEach(function (error) {
        error.textContent = "";
    });

    document.getElementById("successMessage").textContent = "";

    // First name validation
    if (!/^[A-Za-z '-]+$/.test(firstName)) {
        document.getElementById("firstNameError").textContent =
            "Please enter a valid first name.";
        valid = false;
    }

    // Second name validation
    if (!/^[A-Za-z '-]+$/.test(secondName)) {
        document.getElementById("secondNameError").textContent =
            "Please enter a valid second name.";
        valid = false;
    }

    // UK residency validation
    if (!resident) {
        document.getElementById("residentError").textContent =
            "Please select Yes or No.";
        valid = false;
    }

    // Telephone or email validation
    const phoneValid = /^\+?[0-9\s()-]{7,20}$/.test(telephone);
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!telephone && !email) {
        document.getElementById("contactError").textContent =
            "Please enter a telephone number or email address.";
        valid = false;
    }
    else if (telephone && !phoneValid && !email) {
        document.getElementById("contactError").textContent =
            "Please enter a valid telephone number or email address.";
        valid = false;
    }
    else if (email && !emailValid && !telephone) {
        document.getElementById("contactError").textContent =
            "Please enter a valid email address or telephone number.";
        valid = false;
    }
    else if (telephone && !phoneValid && email && !emailValid) {
        document.getElementById("contactError").textContent =
            "Please enter a valid telephone number or email address.";
        valid = false;
    }

    // Password validation
    if (password.length < 8 ||
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password) ||
        !/[0-9]/.test(password)) {

        document.getElementById("passwordError").textContent =
            "Password must contain at least 8 characters, an uppercase letter, a lowercase letter and a number.";

        valid = false;
    }

    // Confirm password validation
    if (confirmPassword === "") {
        document.getElementById("confirmPasswordError").textContent =
            "Please confirm your password.";
        valid = false;
    }
    else if (password !== confirmPassword) {
        document.getElementById("confirmPasswordError").textContent =
            "Passwords do not match.";
        valid = false;
    }

    // Successful validation
    if (valid) {
        document.getElementById("successMessage").textContent =
            "Your details have passed validation!";

        this.reset();
    }

});
