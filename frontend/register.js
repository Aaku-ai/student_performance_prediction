const form = document.getElementById("registerForm");
const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const errorMessage = document.getElementById("errorMessage");

// Toggle Password Visibility
togglePassword.addEventListener("click", () => {
    const type = password.type === "password" ? "text" : "password";
    password.type = type;
});

// Form Submit
form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const pass = password.value.trim();
    const confirmPass = confirmPassword.value.trim();

    // Validation
    if (!name || !email || !pass || !confirmPass) {
        errorMessage.textContent = "All fields are required.";
        return;
    }

    if (pass.length < 6) {
        errorMessage.textContent = "Password must be at least 6 characters.";
        return;
    }

    if (pass !== confirmPass) {
        errorMessage.textContent = "Passwords do not match.";
        return;
    }

    errorMessage.textContent = "";

    try {
        const response = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: pass
            })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Registration Successful ✅");
            window.location.href = "login.html";
        } else {
            errorMessage.textContent = data.message || "Registration failed.";
        }

    } catch (error) {
        console.error("Error:", error);
        errorMessage.textContent = "Server error. Try again later.";
    }
});