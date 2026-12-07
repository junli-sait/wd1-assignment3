// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <p> element that reads "Thank you for your message" in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.

let elementSubmitBtn = document.getElementById("submit-button");
let elementContentsContainer = document.getElementById("contact-page");

function handleFormSubmit() {
    elementContentsContainer.innerHTML = "<p>Thank you for your message</p>";
}

elementSubmitBtn.addEventListener("click", handleFormSubmit);