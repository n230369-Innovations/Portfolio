let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    let error = document.getElementById("error");

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    error.style.color = "#B23A48";

    if (name === "") {
        error.innerText = "Please enter your name.";
    }

    else if (email === "") {
        error.innerText = "Please enter your email.";
    }

    else if (!emailPattern.test(email)) {
        error.innerText = "Please enter a valid email.";
    }

    else if (message === "") {
        error.innerText = "Please enter your message.";
    }

    else {
        error.style.color = "#674D66";

        error.innerText = "Your form is validated successfully!";

        form.reset();
    }

});