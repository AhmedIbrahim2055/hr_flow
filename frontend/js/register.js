goToDashboardIfLoggedIn();

var departmentSelect = document.getElementById("department");

async function fillDepartmentDropdown() {
    var departments = await getDepartments();
    for (var i = 0; i < departments.length; i++) {
        var option = document.createElement("option");
        option.value = departments[i].name;
        option.textContent = departments[i].name;
        departmentSelect.appendChild(option);
    }
}
fillDepartmentDropdown();

async function handleRegister(event) {
    event.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var department = departmentSelect.value;
    var jobTitle = document.getElementById("jobTitle").value || "New Employee";
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return false;
    }

    var success = await registerUser(name, email, password, phone, department, jobTitle);

    if (success) {
        window.location.href = "dashboard.html";
    } else {
        alert("This email is already registered. Please login instead.");
    }

    return false;
}
