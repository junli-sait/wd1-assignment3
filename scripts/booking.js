/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified. 
// Do any of these variables need to be initialized when the page is loaded?  Yes
// When do they need to be reset or updated? when the status changed.
let cost_per_day = 35;
let number_of_days_selected = 0;
let totalCost = 0;

let elementMonday = document.getElementById("monday");
let elementTuesday = document.getElementById("tuesday");
let elementWednesday = document.getElementById("wednesday");
let elementThursday = document.getElementById("thursday");
let elementFriday = document.getElementById("friday");

let elementFullDay = document.getElementById("full");
let elementHalfDay = document.getElementById("half");

let elementCost = document.getElementById("calculated-cost");
let elementClearButton = document.getElementById("clear-button");

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!
function handleMondayButtonClicked() {
    if (elementMonday.classList.contains("clicked")) {
        elementMonday.classList.remove("clicked");
        number_of_days_selected -= 1;
    } else {
        elementMonday.classList.add("clicked");
        number_of_days_selected += 1;
    }
    calculateTotalCost();
}
function handleTuesdayButtonClicked() {
    if (elementTuesday.classList.contains("clicked")) {
        elementTuesday.classList.remove("clicked");
        number_of_days_selected -= 1;
    } else {
        elementTuesday.classList.add("clicked");
        number_of_days_selected += 1;
    }
    calculateTotalCost();
}
function handleWednesdayButtonClicked() {
    if (elementWednesday.classList.contains("clicked")) {
        elementWednesday.classList.remove("clicked");
        number_of_days_selected -= 1;
    } else {
        elementWednesday.classList.add("clicked");
        number_of_days_selected += 1;
    }
    calculateTotalCost();
}
function handleThursdayButtonClicked() {
    if (elementThursday.classList.contains("clicked")) {
        elementThursday.classList.remove("clicked");
        number_of_days_selected -= 1;
    } else {
        elementThursday.classList.add("clicked");
        number_of_days_selected += 1;
    }
    calculateTotalCost();
}
function handleFridayButtonClicked() {
    if (elementFriday.classList.contains("clicked")) {
        elementFriday.classList.remove("clicked");
        number_of_days_selected -= 1;
    } else {
        elementFriday.classList.add("clicked");
        number_of_days_selected += 1;
    }
    calculateTotalCost();
}

function handleMondayButtonHoverEvent() {
    if (elementMonday.classList.contains("blue-hover")) {
        elementMonday.classList.remove("blue-hover");
    } else {
        elementMonday.classList.add("blue-hover");
    }
}
function handleTuesdayButtonHoverEvent() {
    if (elementTuesday.classList.contains("blue-hover")) {
        elementTuesday.classList.remove("blue-hover");
    } else {
        elementTuesday.classList.add("blue-hover");
    }
}
function handleWednesdayButtonHoverEvent() {
    if (elementWednesday.classList.contains("blue-hover")) {
        elementWednesday.classList.remove("blue-hover");
    } else {
        elementWednesday.classList.add("blue-hover");
    }
}
function handleThursdayButtonHoverEvent() {
    if (elementThursday.classList.contains("blue-hover")) {
        elementThursday.classList.remove("blue-hover");
    } else {
        elementThursday.classList.add("blue-hover");
    }
}
function handleFridayButtonHoverEvent() {
    if (elementFriday.classList.contains("blue-hover")) {
        elementFriday.classList.remove("blue-hover");
    } else {
        elementFriday.classList.add("blue-hover");
    }
}

elementMonday.addEventListener("click", handleMondayButtonClicked);
elementTuesday.addEventListener("click", handleTuesdayButtonClicked);
elementWednesday.addEventListener("click", handleWednesdayButtonClicked);
elementThursday.addEventListener("click", handleThursdayButtonClicked);
elementFriday.addEventListener("click", handleFridayButtonClicked);

elementMonday.addEventListener("mouseenter", handleMondayButtonHoverEvent);
elementMonday.addEventListener("mouseout", handleMondayButtonHoverEvent);
elementTuesday.addEventListener("mouseenter", handleTuesdayButtonHoverEvent);
elementTuesday.addEventListener("mouseout", handleTuesdayButtonHoverEvent);
elementWednesday.addEventListener("mouseenter", handleWednesdayButtonHoverEvent);
elementWednesday.addEventListener("mouseout", handleWednesdayButtonHoverEvent);
elementThursday.addEventListener("mouseenter", handleThursdayButtonHoverEvent);
elementThursday.addEventListener("mouseout", handleThursdayButtonHoverEvent);
elementFriday.addEventListener("mouseenter", handleFridayButtonHoverEvent);
elementFriday.addEventListener("mouseout", handleFridayButtonHoverEvent);

/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.
function clearAllSelectedDays() {
    elementMonday.classList.remove("clicked");
    elementTuesday.classList.remove("clicked");
    elementWednesday.classList.remove("clicked");
    elementThursday.classList.remove("clicked");
    elementFriday.classList.remove("clicked");

    number_of_days_selected = 0;
    calculateTotalCost();
}
function handleClearButtonHoverEvent() {
    if (elementClearButton.classList.contains("blue-hover")) {
        elementClearButton.classList.remove("blue-hover");
    } else {
        elementClearButton.classList.add("blue-hover");
    }
}
elementClearButton.addEventListener("click", clearAllSelectedDays);
elementClearButton.addEventListener("mouseenter", handleClearButtonHoverEvent);
elementClearButton.addEventListener("mouseout", handleClearButtonHoverEvent);


/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.
function handleHalfButtonClicked() {
    if (!elementHalfDay.classList.contains("clicked")) {
        elementHalfDay.classList.add("clicked");
        elementFullDay.classList.remove("clicked");
    }
    cost_per_day = 20;
    calculateTotalCost();
}
function handleHalfButtonHoverEvent() {
    if (elementHalfDay.classList.contains("blue-hover")) {
        elementHalfDay.classList.remove("blue-hover");
    } else {
        elementHalfDay.classList.add("blue-hover");
    }
}
elementHalfDay.addEventListener("click", handleHalfButtonClicked);
elementHalfDay.addEventListener("mouseenter", handleHalfButtonHoverEvent);
elementHalfDay.addEventListener("mouseout", handleHalfButtonHoverEvent);


// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.
function handleFullButtonClicked() {
    if (!elementFullDay.classList.contains("clicked")) {
        elementFullDay.classList.add("clicked");
        elementHalfDay.classList.remove("clicked");
    }
    cost_per_day = 35;
    calculateTotalCost();
}
function handleFullButtonHoverEvent() {
    if (elementFullDay.classList.contains("blue-hover")) {
        elementFullDay.classList.remove("blue-hover");
    } else {
        elementFullDay.classList.add("blue-hover");
    }
}
elementFullDay.addEventListener("click", handleFullButtonClicked);
elementFullDay.addEventListener("mouseenter", handleFullButtonHoverEvent);
elementFullDay.addEventListener("mouseout", handleFullButtonHoverEvent);



/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value
function calculateTotalCost() {
    totalCost = cost_per_day * number_of_days_selected;
    elementCost.innerHTML = totalCost;
}
