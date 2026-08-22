// note: getUsers/getCurrentUser/login/goToDashboardIfLoggedIn used to be
// copied here too, but those are already defined in script.js (loaded
// before this file) and login() there now talks to the real database,
// so the old copies here would have overridden it and broken the login.

goToDashboardIfLoggedIn();

function fillAdmin() {
    document.getElementById("email").value = "admin@hrflow.com";
    document.getElementById("password").value = "Admin123";
}

function fillEmployee() {
    document.getElementById("email").value = "employee@hrflow.com";
    document.getElementById("password").value = "Employee123";
}

async function handleLogin(event) {
    event.preventDefault();

    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var success = await login(email, password);

    if (success) {
        window.location.href = "dashboard.html";
    } else {
        alert("Wrong email or password. Please try again.");
    }

    return false;
}
