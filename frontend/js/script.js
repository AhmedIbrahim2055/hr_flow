// this file only talks to the PHP backend now -- it used to read/write
// localStorage directly, but all the real data lives in MySQL now.
// every function that touches data is "async" and must be called with
// "await" (or .then()), because fetch() takes a moment to get an answer
// back from the server -- it can't return the data instantly like
// localStorage.getItem() used to.

var API_BASE = "/backend/api";

// small helpers so every function below isn't repeating the same
// fetch() boilerplate. get for reading, post for add/update/delete.
function getFromApi(file) {
    return fetch(API_BASE + "/" + file).then(function (response) {
        return response.json();
    });
}
function postToApi(file, data) {
    return fetch(API_BASE + "/" + file, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data)
    }).then(function (response) {
        return response.json();
    });
}

// Employees

function getEmployees() {
    return getFromApi("employees/get.php");
}
function addEmployee(employee) {
    return postToApi("employees/add.php", employee);
}
function updateEmployee(id, changes) {
    changes.id = id;
    return postToApi("employees/update.php", changes);
}
function deleteEmployee(id) {
    return postToApi("employees/delete.php", { id: id });
}
async function getEmployeeById(id) {
    var list = await getEmployees();
    for (var i = 0; i < list.length; i++) {
        if (list[i].id == id) return list[i];
    }
    return null;
}

// Departments

function getDepartments() {
    return getFromApi("departments/get.php");
}
function addDepartment(department) {
    return postToApi("departments/add.php", department);
}
function updateDepartment(id, changes) {
    changes.id = id;
    return postToApi("departments/update.php", changes);
}
function deleteDepartment(id) {
    return postToApi("departments/delete.php", { id: id });
}

// Attendance

function getAttendance() {
    return getFromApi("attendance/get.php");
}
function addAttendance(record) {
    return postToApi("attendance/add.php", record);
}
function updateAttendance(id, changes) {
    changes.id = id;
    return postToApi("attendance/update.php", changes);
}
function deleteAttendance(id) {
    return postToApi("attendance/delete.php", { id: id });
}

// Leave requests

function getLeaves() {
    return getFromApi("leaves/get.php");
}
function addLeave(leave) {
    return postToApi("leaves/add.php", leave);
}
function updateLeave(id, changes) {
    changes.id = id;
    return postToApi("leaves/update.php", changes);
}
function deleteLeave(id) {
    return postToApi("leaves/delete.php", { id: id });
}

// Payroll

function getPayroll() {
    return getFromApi("payroll/get.php");
}
function addPayroll(record) {
    return postToApi("payroll/add.php", record);
}
function updatePayroll(id, changes) {
    changes.id = id;
    return postToApi("payroll/update.php", changes);
}
function deletePayroll(id) {
    return postToApi("payroll/delete.php", { id: id });
}

// Performance reviews

function getPerformance() {
    return getFromApi("performance/get.php");
}
function addPerformance(review) {
    return postToApi("performance/add.php", review);
}
function updatePerformance(id, changes) {
    changes.id = id;
    return postToApi("performance/update.php", changes);
}
function deletePerformance(id) {
    return postToApi("performance/delete.php", { id: id });
}

// Job postings

function getJobs() {
    return getFromApi("jobs/get.php");
}
function addJob(job) {
    return postToApi("jobs/add.php", job);
}
function updateJob(id, changes) {
    changes.id = id;
    return postToApi("jobs/update.php", changes);
}
function deleteJob(id) {
    return postToApi("jobs/delete.php", { id: id });
}

// Login / account stuff
// the logged-in user is still kept in localStorage (just their info,
// not their password) so every page can check who's logged in without
// asking the server every time.

async function login(email, password) {
    var result = await postToApi("auth/login.php", { email: email, password: password });
    if (result.success) {
        localStorage.setItem("currentUser", JSON.stringify(result.user));
        return true;
    }
    return false;
}

async function registerUser(name, email, password, phone, department, jobTitle) {
    var result = await postToApi("auth/register.php", {
        name: name,
        email: email,
        password: password,
        phone: phone,
        department: department,
        jobTitle: jobTitle
    });
    if (result.success) {
        localStorage.setItem("currentUser", JSON.stringify(result.user));
        return true;
    }
    return false;
}

function updateUser(id, changes) {
    changes.id = id;
    return postToApi("users/update.php", changes);
}
function deleteUser(id) {
    return postToApi("users/delete.php", { id: id });
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}

function getCurrentUser() {
    var data = localStorage.getItem("currentUser");
    return data ? JSON.parse(data) : null;
}

function goToDashboardIfLoggedIn() {
    if (getCurrentUser()) {
        window.location.href = "dashboard.html";
    }
}

function getInitials(name) {
    var parts = name.trim().split(" ");
    var initials = parts[0][0];
    if (parts.length > 1) initials += parts[1][0];
    return initials.toUpperCase();
}

function formatMoney(value) {
    return "$" + Number(value || 0).toLocaleString("en-US");
}

function formatDate(value) {
    if (!value || value === "-") return "-";
    var date = new Date(value);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

// runs at the top of every inside page
// initPage()     -> just needs to be logged in
// initPage(true) -> needs to be an admin too
function initPage(adminOnly) {
    var user = getCurrentUser();

    if (!user) {
        window.location.href = "login.html";
        return;
    }
    if (adminOnly && user.role !== "admin") {
        window.location.href = "dashboard.html";
        return;
    }

    document.getElementById("userName").textContent = user.name;
    document.getElementById("userRoleBadge").textContent = user.role === "admin" ? "Admin" : "Employee";

    var avatar = document.getElementById("userAvatar");
    avatar.textContent = getInitials(user.name);
    avatar.style.background = user.avatarColor || "#16a34a";

    // non-admins shouldn't see admin-only links/buttons
    if (user.role !== "admin") {
        var adminLinks = document.querySelectorAll(".admin-only");
        for (var i = 0; i < adminLinks.length; i++) {
            adminLinks[i].style.display = "none";
        }
    }
}

function toggleNav() {
    document.getElementById("navLinks").classList.toggle("show");
}
