initPage();

var currentUser = getCurrentUser();
var statusText = {
    present: "Present",
    late: "Late",
    absent: "Absent"
};

var allEmployees = [];

async function fillEmployeeDropdown() {
    allEmployees = await getEmployees();
    var formEmployeeSelect = document.getElementById("formEmployee");

    for (var i = 0; i < allEmployees.length; i++) {
        var opt = document.createElement("option");
        opt.value = allEmployees[i].id;
        opt.textContent = allEmployees[i].name;
        formEmployeeSelect.appendChild(opt);
    }
}

document.getElementById("filterDate").value = "2026-08-10";

async function renderAttendance() {
    var records = await getAttendance();
    var filterDate = document.getElementById("filterDate").value;
    var filterStatus = document.getElementById("filterStatus").value;
    var filtered = [];

    for (var i = 0; i < records.length; i++) {
        var rec = records[i];
        var matchesDate = filterDate === "" || rec.date === filterDate;
        var matchesStatus = filterStatus === "" || rec.status === filterStatus;

        if (matchesDate && matchesStatus) {
            filtered.push(rec);
        }
    }

    var body = document.getElementById("attendanceBody");

    if (filtered.length === 0) {
        body.innerHTML = '<tr><td colspan="6"><div class="empty-state"><i class="bi bi-calendar-x"></i>No attendance records found</div></td></tr>';
    } else {
        var rowsHtml = "";

        for (var i = 0; i < filtered.length; i++) {
            var rec = filtered[i];

            rowsHtml += "<tr>";
            rowsHtml += '<td class="d-flex align-items-center gap-2 py-2"><span class="avatar-circle">' + getInitials(rec.employeeName) + '</span><span class="fw-semibold">' + rec.employeeName + "</span></td>";
            rowsHtml += "<td>" + formatDate(rec.date) + "</td>";
            rowsHtml += "<td>" + rec.checkIn + "</td>";
            rowsHtml += "<td>" + rec.checkOut + "</td>";
            rowsHtml += '<td><span class="badge-status ' + rec.status + '">' + statusText[rec.status] + "</span></td>";
            rowsHtml += '<td class="admin-only"><button class="icon-btn danger" title="Delete" onclick="removeAttendanceRecord(' + rec.id + ')"><i class="bi bi-trash"></i></button></td>';
            rowsHtml += "</tr>";
        }

        body.innerHTML = rowsHtml;
    }

    // employees can view attendance but not delete records
    if (currentUser.role !== "admin") {
        var adminCells = document.querySelectorAll(".admin-only");
        for (var j = 0; j < adminCells.length; j++) {
            adminCells[j].style.display = "none";
        }
    }
}

function openAddPanel() {
    document.getElementById("formEmployee").value = "";
    document.getElementById("formDate").value = "";
    document.getElementById("formCheckIn").value = "";
    document.getElementById("formCheckOut").value = "";
    document.getElementById("formStatus").value = "present";

    document.getElementById("attendanceOverlay").classList.add("show");
}

function closeAttendancePanel() {
    document.getElementById("attendanceOverlay").classList.remove("show");
}

async function saveAttendanceForm(event) {
    event.preventDefault();

    var selectedId = document.getElementById("formEmployee").value;
    var foundName = "";

    for (var i = 0; i < allEmployees.length; i++) {
        if (allEmployees[i].id == selectedId) {
            foundName = allEmployees[i].name;
        }
    }

    var record = {
        employeeId: Number(selectedId),
        employeeName: foundName,
        date: document.getElementById("formDate").value,
        checkIn: document.getElementById("formCheckIn").value,
        checkOut: document.getElementById("formCheckOut").value,
        status: document.getElementById("formStatus").value
    };

    await addAttendance(record);
    closeAttendancePanel();
    await renderAttendance();

    return false;
}

async function removeAttendanceRecord(id) {
    var sure = confirm("Are you sure you want to delete this attendance record?");
    if (!sure) return;

    await deleteAttendance(id);
    await renderAttendance();
}

fillEmployeeDropdown();
renderAttendance();
