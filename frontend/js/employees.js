initPage();

var currentUser = getCurrentUser();
var statusText = { active: "Active", on_leave: "On Leave", inactive: "Inactive" };

async function fillDepartmentDropdowns() {
    var departments = await getDepartments();
    var filterDepartmentSelect = document.getElementById("filterDepartment");
    var formDepartmentSelect = document.getElementById("formDepartment");

    for (var i = 0; i < departments.length; i++) {
        var opt1 = document.createElement("option");
        opt1.value = departments[i].name;
        opt1.textContent = departments[i].name;
        filterDepartmentSelect.appendChild(opt1);

        var opt2 = document.createElement("option");
        opt2.value = departments[i].name;
        opt2.textContent = departments[i].name;
        formDepartmentSelect.appendChild(opt2);
    }
}

async function renderEmployees() {
    var employees = await getEmployees();
    var searchText = document.getElementById("searchInput").value.toLowerCase();
    var filterDept = document.getElementById("filterDepartment").value;
    var filtered = [];

    for (var i = 0; i < employees.length; i++) {
        var emp = employees[i];
        var matchesSearch = emp.name.toLowerCase().indexOf(searchText) !== -1 || emp.email.toLowerCase().indexOf(searchText) !== -1;
        var matchesDept = filterDept === "" || emp.department === filterDept;
        if (matchesSearch && matchesDept) filtered.push(emp);
    }

    var body = document.getElementById("employeesBody");

    if (filtered.length === 0) {
        body.innerHTML = '<tr><td colspan="5"><div class="empty-state"><i class="bi bi-people"></i>No employees found</div></td></tr>';
        return;
    }

    var rowsHtml = "";
    for (var i = 0; i < filtered.length; i++) {
        var emp = filtered[i];
        var avatar = '<span class="avatar-circle">' + getInitials(emp.name) + '</span>';
        var nameCell = '<div><div class="fw-semibold">' + emp.name + '</div><div class="text-muted" style="font-size:.78rem;">' + emp.email + '</div></div>';

        rowsHtml += "<tr>";
        rowsHtml += '<td class="d-flex align-items-center gap-2 py-2">' + avatar + nameCell + '</td>';
        rowsHtml += "<td>" + emp.department + "</td>";
        rowsHtml += "<td>" + emp.position + "</td>";
        rowsHtml += '<td><span class="badge-status ' + emp.status + '">' + statusText[emp.status] + '</span></td>';
        rowsHtml += '<td class="admin-only">';
        rowsHtml += '<button class="icon-btn" title="View" onclick="viewEmployee(' + emp.id + ')"><i class="bi bi-eye"></i></button> ';
        rowsHtml += '<button class="icon-btn" title="Edit" onclick="openEditPanel(' + emp.id + ')"><i class="bi bi-pencil"></i></button> ';
        rowsHtml += '<button class="icon-btn danger" title="Delete" onclick="removeEmployee(' + emp.id + ')"><i class="bi bi-trash"></i></button>';
        rowsHtml += "</td></tr>";
    }
    body.innerHTML = rowsHtml;

    if (currentUser.role !== "admin") {
        var adminCells = document.querySelectorAll(".admin-only");
        for (var j = 0; j < adminCells.length; j++) adminCells[j].style.display = "none";
    }
}

function viewEmployee(id) {
    window.location.href = "employee-details.html?id=" + id;
}

function openAddPanel() {
    document.getElementById("panelTitle").textContent = "Add Employee";
    document.getElementById("employeeId").value = "";
    document.getElementById("formName").value = "";
    document.getElementById("formEmail").value = "";
    document.getElementById("formPhone").value = "";
    document.getElementById("formDepartment").value = "";
    document.getElementById("formPosition").value = "";
    document.getElementById("formSalary").value = "";
    document.getElementById("formJoinDate").value = "";
    document.getElementById("formStatus").value = "active";
    document.getElementById("employeeOverlay").classList.add("show");
}

async function openEditPanel(id) {
    var emp = await getEmployeeById(id);
    if (!emp) return;

    document.getElementById("panelTitle").textContent = "Edit Employee";
    document.getElementById("employeeId").value = emp.id;
    document.getElementById("formName").value = emp.name;
    document.getElementById("formEmail").value = emp.email;
    document.getElementById("formPhone").value = emp.phone;
    document.getElementById("formDepartment").value = emp.department;
    document.getElementById("formPosition").value = emp.position;
    document.getElementById("formSalary").value = emp.salary;
    document.getElementById("formJoinDate").value = emp.joinDate;
    document.getElementById("formStatus").value = emp.status;
    document.getElementById("employeeOverlay").classList.add("show");
}

function closeEmployeePanel() {
    document.getElementById("employeeOverlay").classList.remove("show");
}

async function saveEmployeeForm(event) {
    event.preventDefault();

    var id = document.getElementById("employeeId").value;
    var employeeData = {
        name: document.getElementById("formName").value,
        email: document.getElementById("formEmail").value,
        phone: document.getElementById("formPhone").value,
        department: document.getElementById("formDepartment").value,
        position: document.getElementById("formPosition").value,
        salary: Number(document.getElementById("formSalary").value),
        joinDate: document.getElementById("formJoinDate").value,
        status: document.getElementById("formStatus").value
    };

    if (id) {
        await updateEmployee(id, employeeData);
    } else {
        await addEmployee(employeeData);
    }

    closeEmployeePanel();
    await renderEmployees();
    return false;
}

async function removeEmployee(id) {
    var sure = confirm("Are you sure you want to delete this employee?");
    if (!sure) return;
    await deleteEmployee(id);
    await renderEmployees();
}

fillDepartmentDropdowns();
renderEmployees();
