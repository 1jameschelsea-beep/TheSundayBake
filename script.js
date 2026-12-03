var form = document.getElementById("subscribe-form");
var error = document.getElementById("error");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value.trim();
    var interest = document.getElementById("interest").value;

    var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (valid) {

        error.textContent = "Sending...";
        error.style.color = "#c5b8aa";
        error.style.display = "block";

        const templateParams = {
            name: name,
            email: email,
            interest: interest
        };

        emailjs.send('service_pi5cpei', 'template_ociwubk', templateParams)
            .then(function () {
                error.textContent = "Thank you for subscribing!";
                error.style.color = "green";
                form.reset();
            })
            .catch(function () {
                error.textContent = "Something went wrong. Please try again.";
                error.style.color = "red";
            });

    } else {
        error.textContent = "Please insert a valid email address.";
        error.style.color = "red";
        error.style.display = "block";
    }
});