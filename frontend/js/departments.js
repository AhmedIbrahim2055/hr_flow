initPage(true);

async function renderDepartments() {
    var departments = await getDepartments();
    var employees = await getEmployees();
    var body = document.getElementById("departmentsBody");

    if (departments.length === 0) {
        body.innerHTML = '<tr><td colspan="5"><div class="empty-state"><i class="bi bi-diagram-3"></i>No departments found</div></td></tr>';
        return;
    }

    var rowsHtml = "";

    for (var i = 0; i < departments.length; i++) {
        var dept = departments[i];
        var empCount = 0;

        for (var j = 0; j < employees.length; j++) {
            if (employees[j].department === dept.name) empCount++;
        }

        rowsHtml += "<tr>";
        rowsHtml += "<td class='fw-semibold'>" + dept.name + "</td>";
        rowsHtml += "<td>" + dept.manager + "</td>";
        rowsHtml += "<td>" + formatMoney(dept.budget) + "</td>";
        rowsHtml += "<td>" + empCount + "</td>";
        rowsHtml += "<td>";

        rowsHtml += '<button class="icon-btn" title="Edit" onclick="openEditPanel(' + dept.id + ')"><i class="bi bi-pencil"></i></button> ';
        rowsHtml += '<button class="icon-btn danger" title="Delete" onclick="removeDepartment(' + dept.id + ')"><i class="bi bi-trash"></i></button>';

        rowsHtml += "</td>";
        rowsHtml += "</tr>";
    }

    body.innerHTML = rowsHtml;
}

function openAddPanel() {
    document.getElementById("panelTitle").textContent = "Add Department";
    document.getElementById("departmentId").value = "";
    document.getElementById("formName").value = "";
    document.getElementById("formManager").value = "";
    document.getElementById("formBudget").value = "";
    document.getElementById("formDescription").value = "";
    document.getElementById("departmentOverlay").classList.add("show");
}

async function openEditPanel(id) {
    var departments = await getDepartments();
    var dept = null;

    for (var i = 0; i < departments.length; i++) {
        if (departments[i].id == id) {
            dept = departments[i];
            break;
        }
    }

    if (!dept) return;

    document.getElementById("panelTitle").textContent = "Edit Department";
    document.getElementById("departmentId").value = dept.id;
    document.getElementById("formName").value = dept.name;
    document.getElementById("formManager").value = dept.manager;
    document.getElementById("formBudget").value = dept.budget;
    document.getElementById("formDescription").value = dept.description;
    document.getElementById("departmentOverlay").classList.add("show");
}

function closeDepartmentPanel() {
    document.getElementById("departmentOverlay").classList.remove("show");
}

async function saveDepartmentForm(event) {
    event.preventDefault();

    var id = document.getElementById("departmentId").value;

    var departmentData = {
        name: document.getElementById("formName").value,
        manager: document.getElementById("formManager").value,
        budget: Number(document.getElementById("formBudget").value),
        description: document.getElementById("formDescription").value
    };

    if (id) {
        await updateDepartment(id, departmentData);
    } else {
        await addDepartment(departmentData);
    }

    closeDepartmentPanel();
    await renderDepartments();

    return false;
}

async function removeDepartment(id) {
    var sure = confirm("Are you sure you want to delete this department?");
    if (!sure) return;

    await deleteDepartment(id);
    await renderDepartments();
}

renderDepartments();
