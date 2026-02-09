// Get elements by ID
const title = document.getElementById("title");
const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const output = document.getElementById("output");

// Query selector
const description = document.querySelector(".description");
const button = document.querySelector("#btnClick"); // Fixed

// Event handler
button.addEventListener("click", function () {

    // Change button text
    button.textContent = "Clicked!";

    let name = nameInput.value;
    let age = ageInput.value;

    output.innerHTML = "<p style='color:green;'>Button was clicked!</p>";

    // Loose equality
    if (age == 18) {
        output.innerHTML = "<p style='color:blue;'>You are 18 years old!</p>";
    } else {
        output.innerHTML = "<p style='color:red;'>You are not 18 years old!</p>";
    }
    // Strict quality   
    if (age === '18') {
        output.innerHTML = "<p style='color:blue;'>You are 18 years old! (STRICT)</p>";
    } else {
        output.innerHTML = "<p style='color:red;'>You are not 18 years old! (STRICT)</p>";
    }


    if (name != "") {
        output.innerHTML += "<p style='color:black'> Hello, " + name + " I am " + age + " years old! </p>";
    }
    else {
        output.innerHTML += "<p style='color:black;'> Please enter your name! </p>"
    }
});
