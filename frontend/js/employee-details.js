initPage();

var employeeStatusText = { active: "Active", on_leave: "On Leave", inactive: "Inactive" };
var leaveStatusText = { approved: "Approved", pending: "Pending", rejected: "Rejected" };
var payrollStatusText = { paid: "Paid", pending: "Pending" };
var attendanceStatusText = { present: "Present", late: "Late", absent: "Absent" };

var params = new URLSearchParams(window.location.search);
var employeeId = params.get("id");

async function loadEmployeeDetails() {
    var employee = await getEmployeeById(employeeId);

    if (!employee) {
        document.getElementById("notFoundBox").style.display = "block";
        document.getElementById("detailsBox").style.display = "none";
        return;
    }

    document.getElementById("notFoundBox").style.display = "none";
    document.getElementById("detailsBox").style.display = "block";

    var currentUser = getCurrentUser();
    if (currentUser.role !== "admin") {
        document.getElementById("editLink").style.display = "none";
    }

    document.getElementById("profileAvatar").textContent = getInitials(employee.name);
    document.getElementById("profileName").textContent = employee.name;
    document.getElementById("profilePositionDept").innerHTML = employee.position + " &middot; " + employee.department;

    var profileStatusEl = document.getElementById("profileStatus");
    profileStatusEl.className = "badge-status " + employee.status;
    profileStatusEl.textContent = employeeStatusText[employee.status];

    document.getElementById("profileEmail").textContent = employee.email;
    document.getElementById("profilePhone").textContent = employee.phone;
    document.getElementById("profileJoinDate").textContent = formatDate(employee.joinDate);

    document.getElementById("ovDepartment").textContent = employee.department;
    document.getElementById("ovPosition").textContent = employee.position;
    document.getElementById("ovSalary").textContent = formatMoney(employee.salary);
    document.getElementById("ovJoinDate").textContent = formatDate(employee.joinDate);
    document.getElementById("ovStatus").textContent = employeeStatusText[employee.status];

    // --- attendance tab ---
    var attendance = await getAttendance();
    var employeeAttendance = [];
    for (var i = 0; i < attendance.length; i++) {
        if (attendance[i].employeeId == employeeId) employeeAttendance.push(attendance[i]);
    }

    var attendanceBody = document.getElementById("attendanceBody");
    if (employeeAttendance.length === 0) {
        attendanceBody.innerHTML = '<tr><td colspan="4"><div class="empty-state"><i class="bi bi-calendar-x"></i>No attendance records yet</div></td></tr>';
    } else {
        var attendanceHtml = "";
        for (var i = 0; i < employeeAttendance.length; i++) {
            var record = employeeAttendance[i];
            attendanceHtml += "<tr>";
            attendanceHtml += "<td>" + formatDate(record.date) + "</td>";
            attendanceHtml += "<td>" + record.checkIn + "</td>";
            attendanceHtml += "<td>" + record.checkOut + "</td>";
            attendanceHtml += '<td><span class="badge-status ' + record.status + '">' + attendanceStatusText[record.status] + "</span></td>";
            attendanceHtml += "</tr>";
        }
        attendanceBody.innerHTML = attendanceHtml;
    }

    // --- leave tab ---
    var leaves = await getLeaves();
    var employeeLeaves = [];
    for (var i = 0; i < leaves.length; i++) {
        if (leaves[i].employeeId == employeeId) employeeLeaves.push(leaves[i]);
    }

    var leaveBody = document.getElementById("leaveBody");
    if (employeeLeaves.length === 0) {
        leaveBody.innerHTML = '<tr><td colspan="5"><div class="empty-state"><i class="bi bi-calendar2-week"></i>No leave requests yet</div></td></tr>';
    } else {
        var leaveHtml = "";
        for (var i = 0; i < employeeLeaves.length; i++) {
            var leave = employeeLeaves[i];
            leaveHtml += "<tr>";
            leaveHtml += "<td>" + leave.type + "</td>";
            leaveHtml += "<td>" + formatDate(leave.from) + "</td>";
            leaveHtml += "<td>" + formatDate(leave.to) + "</td>";
            leaveHtml += "<td>" + leave.days + "</td>";
            leaveHtml += '<td><span class="badge-status ' + leave.status + '">' + leaveStatusText[leave.status] + "</span></td>";
            leaveHtml += "</tr>";
        }
        leaveBody.innerHTML = leaveHtml;
    }

    // --- payroll tab ---
    var payroll = await getPayroll();
    var employeePayroll = [];
    for (var i = 0; i < payroll.length; i++) {
        if (payroll[i].employeeId == employeeId) employeePayroll.push(payroll[i]);
    }

    var payrollBody = document.getElementById("payrollBody");
    if (employeePayroll.length === 0) {
        payrollBody.innerHTML = '<tr><td colspan="6"><div class="empty-state"><i class="bi bi-cash-stack"></i>No payroll records yet</div></td></tr>';
    } else {
        var payrollHtml = "";
        for (var i = 0; i < employeePayroll.length; i++) {
            var pay = employeePayroll[i];
            payrollHtml += "<tr>";
            payrollHtml += "<td>" + pay.month + "</td>";
            payrollHtml += "<td>" + formatMoney(pay.basicSalary) + "</td>";
            payrollHtml += "<td>" + formatMoney(pay.bonus) + "</td>";
            payrollHtml += "<td>" + formatMoney(pay.deductions) + "</td>";
            payrollHtml += "<td>" + formatMoney(pay.netSalary) + "</td>";
            payrollHtml += '<td><span class="badge-status ' + pay.status + '">' + payrollStatusText[pay.status] + "</span></td>";
            payrollHtml += "</tr>";
        }
        payrollBody.innerHTML = payrollHtml;
    }
}

// tab switching - buttons in the HTML call this directly via onclick="showTab('...')"
var tabNames = ["overview", "attendance", "leave", "payroll"];

function showTab(tabName) {
    for (var i = 0; i < tabNames.length; i++) {
        var panel = document.getElementById("tab-" + tabNames[i]);
        if (tabNames[i] === tabName) {
            panel.style.display = "block";
        } else {
            panel.style.display = "none";
        }
    }

    var tabButtons = document.querySelectorAll(".tab-btn");
    for (var i = 0; i < tabButtons.length; i++) {
        tabButtons[i].classList.remove("active");
    }

    var clickedIndex = -1;
    for (var j = 0; j < tabNames.length; j++) {
        if (tabNames[j] === tabName) clickedIndex = j;
    }

    if (clickedIndex !== -1) {
        tabButtons[clickedIndex].classList.add("active");
    }
}

loadEmployeeDetails();
