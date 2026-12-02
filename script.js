function enableButton() {
    let fit = document.getElementById("fit");

    document.getElementById("joinBtn").disabled = !fit.checked;
}

function validateForm() {
    let valid = true;
    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value;
    let mobile = document.getElementById("mobile").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    let plan = document.getElementById("plan").value;
    let date = document.getElementById("date").value;
    let main = document.getElementById("main").value;
    let backup = document.getElementById("backup").value;
    let addons = document.getElementById("addons").value;
    let errors = document.getElementssByClassName("error");

    for (let i = 0; i < errors.length; i++) {
        errors[i].innerHTML = "";
    }

    let result = document.getElementById("finalMessage");
    result.innerHTML = "";
    result.style.display = "none";

    if (name == "") {
        document.getElementById("nameError").innerHTML =
            "Your full name is missing.";
        valid = false;
    }
    else if (name.length < 3) {
        document.getElementById("nameError").innerHTML =
            "Full name is too short (minimum 3 letters).";
        valid = false;
    }
    else {
        for (let i = 0; i < name.length; i++) {

            let ch = name.charAt(i);

            if (!((ch >= "A" && ch <= "Z") ||
                  (ch >= "a" && ch <= "z") ||
                  ch == " ")) {

                document.getElementById("nameError").innerHTML =
                    "Digits and symbols are not allowed in the full name.";

                valid = false;
                break;
            }
        }
    }


    if (age == "" || isNaN(age) || age < 16 || age > 65) {
        document.getElementById("ageError").innerHTML =
            "Age must be a number from 16 to 65.";
        valid = false;
    }

    let mobileValid = true;

    if (mobile.length != 11 || mobile.indexOf("01") != 0) {
        mobileValid = false;
    }

    for (let i = 0; i < mobile.length; i++) {
        let ch = mobile.charAt(i);

        if (ch < "0" || ch > "9") {
            mobileValid = false;
        }
    }

    if (mobile.charAt(2) < "3" || mobile.charAt(2) > "9") {
        mobileValid = false;
    }

    if (!mobileValid) {
        document.getElementById("mobileError").innerHTML =
            "Enter a valid mobile number (11 digits, starting with 013 to 019).";
        valid = false;
    }

    let at = email.indexOf("@");
    let dot = email.indexOf(".", at);

    if (email == "") {
        document.getElementById("emailError").innerHTML =
            "Email cannot be left empty.";
        valid = false;
    }
    else if (email.indexOf(" ") != -1 ||
             at == -1 || at == 0 || dot == -1) {

        document.getElementById("emailError").innerHTML =
            "This email does not look right.";
        valid = false;
    }

    if (password.length < 8) {
        document.getElementById("passwordError").innerHTML =
            "Use a password of 8 or more characters.";
        valid = false;
    }
    else {
        let capital = false;
        let digit = false;

        for (let i = 0; i < password.length; i++) {

            let ch = password.charAt(i);

            if (ch >= "A" && ch <= "Z") {
                capital = true;
            }

            if (ch >= "0" && ch <= "9") {
                digit = true;
            }
        }

        if (capital == false || digit == false) {
            document.getElementById("passwordError").innerHTML =
                "Password needs at least one capital letter and one digit.";
            valid = false;
        }
    }

    if (confirm != password) {
        document.getElementById("confirmError").innerHTML =
            "The two passwords are not the same.";
        valid = false;
    }

    if (plan == "") {
        document.getElementById("planError").innerHTML =
            "Please choose a plan.";
        valid = false;
    }

    if (date == "") {
        document.getElementById("dateError").innerHTML =
            "Please pick a start date.";
        valid = false;
    }

    let workout = document.getElementsByName("workout");
    let selected = false;

    for (let i = 0; i < workout.length; i++) {

        if (workout[i].checked) {
            selected = true;
        }
    }

    if (selected == false) {
        document.getElementById("workoutError").innerHTML =
            "Please choose a workout time.";
        valid = false;
    }

    if (main == "") {
        document.getElementById("mainError").innerHTML =
            "Please choose a main trainer.";
        valid = false;
    }

    if (backup == "") {
        document.getElementById("backupError").innerHTML =
            "Please choose a backup trainer.";
        valid = false;
    }
    else if (main != "" && main == backup) {
        document.getElementById("backupError").innerHTML =
            "Backup trainer must be different from the main trainer.";
        valid = false;
    }

    if (addons == "" || isNaN(addons) ||
        addons.indexOf(".") != -1 ||
        addons < 0 || addons > 3) {

        document.getElementById("addonsError").innerHTML =
            "Add-ons must be a whole number from 0 to 3.";

        valid = false;
    }


    // If Form is Invalid
    if (valid == false) {
        return false;
    }


    // Calculate Membership Fee
    let fee = 0;

    if (plan == "Monthly") {
        fee = 1500;
    }
    else if (plan == "Quarterly") {
        fee = 4000;
    }
    else if (plan == "Yearly") {
        fee = 14000;
    }

    let total = fee + (Number(addons) * 500);


    // Display Success Message
    result.innerHTML =
        "Welcome, " + name +
        "! Your " + plan +
        " membership starts on " + date +
        ". Total payable: " + total + " Taka.";

    result.style.display = "block";


    // Reset All Fields
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("mobile").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("confirm").value = "";

    document.getElementById("date").value = "";
    document.getElementById("addons").value = "";

    document.getElementById("plan").selectedIndex = 0;
    document.getElementById("main").selectedIndex = 0;
    document.getElementById("backup").selectedIndex = 0;

    for (let i = 0; i < workout.length; i++) {
        workout[i].checked = false;
    }

    document.getElementById("fit").checked = false;

    document.getElementById("joinBtn").disabled = true;

    return false;
}
