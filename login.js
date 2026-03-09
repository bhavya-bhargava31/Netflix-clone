document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Simple demo login (you can change this)
    if(email === "admin@gmail.com" && password === "1234") {
        window.location.href = "index.html"; // Your main Netflix page
    } else {
        document.getElementById("error-msg").innerText = "Invalid email or password!";
    }
});