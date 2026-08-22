initPage();
var currentUser = getCurrentUser();

var profileAvatar = document.getElementById("profileAvatar");
profileAvatar.textContent = getInitials(currentUser.name);
profileAvatar.style.background = currentUser.avatarColor || "#16a34a";

document.getElementById("profileName").textContent = currentUser.name;

var roleBadge = document.getElementById("profileRoleBadge");
if (currentUser.role === "admin") {
    roleBadge.textContent = "Admin";
} else {
    roleBadge.textContent = "Employee";
}

document.getElementById("profileJobLine").textContent = (currentUser.jobTitle || "-") + " · " + (currentUser.department || "-");

document.getElementById("formName").value = currentUser.name;
document.getElementById("formPhone").value = currentUser.phone;
document.getElementById("formJobTitle").value = currentUser.jobTitle;
document.getElementById("formEmail").value = currentUser.email;

var statusText = {
    active: "Active",
    on_leave: "On Leave",
    inactive: "Inactive",
};

// show the linked employee record (department/position/etc) below the profile form, if there is one
async function loadEmploymentBox() {
    var employmentBody = document.getElementById("employmentBody");

    if (currentUser.employeeId) {
        var linkedEmployee = await getEmployeeById(currentUser.employeeId);

        if (linkedEmployee) {
            var statusBadge = '<span class="badge-status ' + linkedEmployee.status + '">' + statusText[linkedEmployee.status] + "</span>";

            employmentBody.innerHTML =
                '<div class="col-sm-6 col-lg-3"><div class="text-muted small">Department</div><div class="fw-semibold">' + linkedEmployee.department + '</div></div>' +
                '<div class="col-sm-6 col-lg-3"><div class="text-muted small">Position</div><div class="fw-semibold">' + linkedEmployee.position + '</div></div>' +
                '<div class="col-sm-6 col-lg-3"><div class="text-muted small">Join Date</div><div class="fw-semibold">' + formatDate(linkedEmployee.joinDate) + '</div></div>' +
                '<div class="col-sm-6 col-lg-3"><div class="text-muted small">Status</div>' + statusBadge + "</div>";
        } else {
            employmentBody.innerHTML = '<div class="text-muted small">No linked employee record found.</div>';
        }
    } else {
        employmentBody.innerHTML = '<div class="text-muted small">No linked employee record for this account.</div>';
    }
}

async function handleProfileSave(event) {
    event.preventDefault();

    var name = document.getElementById("formName").value;
    var phone = document.getElementById("formPhone").value;
    var jobTitle = document.getElementById("formJobTitle").value;

    await updateUser(currentUser.id, { name: name, phone: phone, jobTitle: jobTitle });

    if (currentUser.employeeId) {
        await updateEmployee(currentUser.employeeId, { name: name, phone: phone, position: jobTitle });
    }

    alert("Profile updated!");
    window.location.reload();
    return false;
}

loadEmploymentBox();
