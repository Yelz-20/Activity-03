// Mock DB variables (In future, these will come from a real database)
var db_username = "testuser@example.com"; // Example placeholder from DB

function validateLogin() {
    var email = document.getElementById("email").value;
    var pass = document.getElementById("password").value;

    if (email === "" || pass === "") {
        alert("Please fill all fields");
        return false;
    }
    alert("Login Successful! (Simulation)");
    return true;
}

function validateRegister() {
    var email = document.getElementById("reg_email").value;
    var pass = document.getElementById("reg_password").value;

    if (pass.length < 6) {
        alert("Password must be at least 6 characters long.");
        return false;
    }
    alert("Registration Successful! (Simulation)");
    return true;
}