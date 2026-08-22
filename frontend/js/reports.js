initPage(true);

async function loadReports() {
    var employees = await getEmployees();
    var departments = await getDepartments();
    var jobs = await getJobs();
    var leaves = await getLeaves();
    var payroll = await getPayroll();
    var attendance = await getAttendance();

    document.getElementById("statEmployees").textContent = employees.length;
    document.getElementById("statDepartments").textContent = departments.length;

    var totalSalary = 0;
    for (var i = 0; i < employees.length; i++) {
        totalSalary += Number(employees[i].salary || 0);
    }
    var averageSalary = 0;
    if (employees.length > 0) {
        averageSalary = Math.round(totalSalary / employees.length);
    }
    document.getElementById("statAvgSalary").textContent = formatMoney(averageSalary);

    var openJobCount = 0;
    for (var i = 0; i < jobs.length; i++) {
        if (jobs[i].status === "open") openJobCount++;
    }
    document.getElementById("statOpenJobs").textContent = openJobCount;

    // --- employees per department bar list ---

    var maxDeptCount = 1;
    for (var i = 0; i < departments.length; i++) {
        var deptCount = 0;
        for (var j = 0; j < employees.length; j++) {
            if (employees[j].department === departments[i].name) deptCount++;
        }
        if (deptCount > maxDeptCount) maxDeptCount = deptCount;
    }

    var deptBarsHtml = "";
    for (var i = 0; i < departments.length; i++) {
        var deptCount = 0;
        for (var j = 0; j < employees.length; j++) {
            if (employees[j].department === departments[i].name) deptCount++;
        }
        var deptWidthPercent = Math.round((deptCount / maxDeptCount) * 100);
        var barHtml = '<div class="bar-row">';
        barHtml += '<div class="bar-label">' + departments[i].name + '</div>';
        barHtml += '<div class="bar-track"><div class="bar-fill" style="width:' + deptWidthPercent + '%"></div></div>';
        barHtml += '<div class="bar-value">' + deptCount + '</div></div>';
        deptBarsHtml += barHtml;
    }
    document.getElementById("deptBarsReport").innerHTML = deptBarsHtml;

    // --- leave requests by status bar list ---

    var approvedCount = 0;
    var pendingCount = 0;
    var rejectedCount = 0;

    for (var i = 0; i < leaves.length; i++) {
        if (leaves[i].status === "approved") approvedCount++;
        if (leaves[i].status === "pending") pendingCount++;
        if (leaves[i].status === "rejected") rejectedCount++;
    }

    var maxLeaveCount = 1;
    if (approvedCount > maxLeaveCount) maxLeaveCount = approvedCount;
    if (pendingCount > maxLeaveCount) maxLeaveCount = pendingCount;
    if (rejectedCount > maxLeaveCount) maxLeaveCount = rejectedCount;

    var approvedWidthPercent = Math.round((approvedCount / maxLeaveCount) * 100);
    var pendingWidthPercent = Math.round((pendingCount / maxLeaveCount) * 100);
    var rejectedWidthPercent = Math.round((rejectedCount / maxLeaveCount) * 100);

    var leaveBarsHtml = "";
    leaveBarsHtml += '<div class="bar-row"><div class="bar-label">Approved</div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + approvedWidthPercent + '%"></div></div>' +
        '<div class="bar-value">' + approvedCount + '</div></div>';
    leaveBarsHtml += '<div class="bar-row"><div class="bar-label">Pending</div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + pendingWidthPercent + '%"></div></div>' +
        '<div class="bar-value">' + pendingCount + '</div></div>';
    leaveBarsHtml += '<div class="bar-row"><div class="bar-label">Rejected</div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + rejectedWidthPercent + '%"></div></div>' +
        '<div class="bar-value">' + rejectedCount + '</div></div>';

    document.getElementById("leaveBars").innerHTML = leaveBarsHtml;

    // --- payroll totals ---

    var totalPaid = 0;
    var totalPending = 0;

    for (var i = 0; i < payroll.length; i++) {
        if (payroll[i].status === "paid") totalPaid += Number(payroll[i].netSalary || 0);
        if (payroll[i].status === "pending") totalPending += Number(payroll[i].netSalary || 0);
    }

    document.getElementById("statPaidTotal").textContent = formatMoney(totalPaid);
    document.getElementById("statPendingTotal").textContent = formatMoney(totalPending);

    // --- attendance breakdown (all records, unlike the dashboard which only looks at today) ---

    var presentCount = 0;
    var lateCount = 0;
    var absentCount = 0;

    for (var i = 0; i < attendance.length; i++) {
        if (attendance[i].status === "present") presentCount++;
        if (attendance[i].status === "late") lateCount++;
        if (attendance[i].status === "absent") absentCount++;
    }

    document.getElementById("attendanceNumbersReport").innerHTML =
        '<div class="col-4"><div class="stat-value">' + presentCount + '</div><div class="stat-label">Present</div></div>' +
        '<div class="col-4"><div class="stat-value">' + lateCount + '</div><div class="stat-label">Late</div></div>' +
        '<div class="col-4"><div class="stat-value">' + absentCount + '</div><div class="stat-label">Absent</div></div>';
}

loadReports();
