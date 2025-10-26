document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("form");
    const fullName = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const repeatPassword = document.getElementById("repeatpassword");
    const successMessage = document.createElement("p");
    successMessage.id = "success-message";
    form.appendChild(successMessage);

    form.addEventListener("submit", (e) => {
        e.preventDefault(); 
        validateForm();
    });

    function validateForm() {
        let isValid = true;

        
        successMessage.textContent = "";

        const nameValue = fullName.value.trim();
        const emailValue = email.value.trim();
        const passwordValue = password.value.trim();
        const repeatPasswordValue = repeatPassword.value.trim();

        
        if (nameValue === "") {
            setError(fullName, "Full name is required");
            isValid = false;
        } else {
            setSuccess(fullName);
        }

        
        if (emailValue === "") {
            setError(email, "Email is required");
            isValid = false;
        } else if (!isValidEmail(emailValue)) {
            setError(email, "Enter a valid email");
            isValid = false;
        } else {
            setSuccess(email);
        }

        
        if (passwordValue === "") {
            setError(password, "Password is required");
            isValid = false;
        } else if (passwordValue.length < 6) {
            setError(password, "Password must be at least 6 characters");
            isValid = false;
        } else {
            setSuccess(password);
        }

        
        if (repeatPasswordValue === "") {
            setError(repeatPassword, "Please repeat your password");
            isValid = false;
        } else if (repeatPasswordValue !== passwordValue) {
            setError(repeatPassword, "Passwords do not match");
            isValid = false;
        } else {
            setSuccess(repeatPassword);
        }

        
        if (isValid) {
            successMessage.textContent = "🎉 Signup successful!";
            form.reset();
            clearValidation(fullName, email, password, repeatPassword);
        }
    }

    function setError(input, message) {
        const parent = input.parentElement;
        parent.classList.add("error");
        parent.classList.remove("success");

        
        let errorDisplay = parent.querySelector(".error-message");
        if (!errorDisplay) {
            errorDisplay = document.createElement("div");
            errorDisplay.className = "error-message";
            parent.appendChild(errorDisplay);
        }
        errorDisplay.textContent = message;
    }

    function setSuccess(input) {
        const parent = input.parentElement;
        parent.classList.add("success");
        parent.classList.remove("error");

        
        const errorDisplay = parent.querySelector(".error-message");
        if (errorDisplay) {
            errorDisplay.remove();
        }
    }

    function clearValidation(...inputs) {
        inputs.forEach(input => {
            const parent = input.parentElement;
            parent.classList.remove("success", "error");
            const errorDisplay = parent.querySelector(".error-message");
            if (errorDisplay) errorDisplay.remove();
        });
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
});
