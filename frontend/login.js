// login.js

const loginForm = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");

loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Basic Validation
    if (!email || !password) {
        errorMessage.textContent = "All fields are required.";
        return;
    }

    errorMessage.textContent = "";

    try {
        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {

            // If backend sends token
            if (data.token) {
                localStorage.setItem("token", data.token);
            }

            alert("Login Successful ✅");

            // Redirect to dashboard
            window.location.href = "dashboard.html";

        } else {
            errorMessage.textContent = data.message || "Login failed.";
        }

    } catch (error) {
        console.error("Error:", error);
        errorMessage.textContent = "Server error. Please try again later.";
    }
});