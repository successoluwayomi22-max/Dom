const formData = document.getElementById("myForm");
formData.addEventListener("submit", (e) => {

    e.preventDefault(); // stops form submission,
    let valid = true; // global scope

    // reset Messages
    let errorMessage = document.querySelectorAll(".error")
    errorMessage.forEach(el => el.textContent = "")
    let SuccessMessage = document.getElementById("successMsg")
    SuccessMessage.textContent = "";

    //FULL NAME
    const name = document.getElementById("name").value.trim()
    if (name.length < 3) {
        let nameError = document.getElementById("nameError")
        nameError.textContent = "Name must be atleast 3 characters";
        valid = false;
    }


    //Email
    const email = document.getElementById("email").value.trim()
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/
    if (!emailPattern.test(email)) {
        let emailError = document.getElementById("emailError")
        emailError.textContent = "Email Address is not valid";
        valid = false;
    }

    //Passowrd
    const password = document.getElementById("password").value
    if (password.length < 6) {
        let PasswordError = document.getElementById("passwordError")
        PasswordError.textContent = "Password must be at least 6 characters";
        valid = false;
    }

    //Age
    const age = document.getElementById("age").value
    if (age && (age < 18 || age > 99)) {
        let ageError = document.getElementById("ageError")
        ageError.textContent = "Enter a valid age";
        valid = false;
    }

    //Date of birth
    const dob = document.getElementById("dob").value
    if (!dob) {
        let dobError = document.getElementById("dobError")
        dobError.textContent = "Enter your date of birth";
        valid = false;
    }

    //Gender
    const gender = document.querySelector('input[name="gender"]:checked')
    if (!gender) {
        let genderError = document.getElementById("genderError")
        genderError.textContent = "Select your Gender";
        valid = false;
    }

    //Country
    const country = document.getElementById("country").value
    if (!country) {
        let countryError = document.getElementById("countryError")
        countryError.textContent = "select your country";
        valid = false;
    }

    //Interest
    const interests = document.querySelectorAll('input[name="interests"]:checked')
    if (interests.length === 0) {
        let interestsError = document.getElementById("interestsError")
        interestsError.textContent = "Select atleast 1 interest";
        valid = false;
    }

    //About
    const about = document.getElementById("about").value.trim()
    if (about.length < 10) {
        let aboutError = document.getElementById("aboutError")
        aboutError.textContent = "Please write at least 10 characters";
        valid = false;
    }

    if (valid) {
        let success = document.getElementById("successMsg")
        success.textContent = "Form Submitted Sucessfully";
    }
});