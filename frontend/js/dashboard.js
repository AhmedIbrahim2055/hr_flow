initPage();

document.getElementById("todayDate").textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
});

async function loadDashboard() {
    var employees = await getEmployees();
    var departments = await getDepartments();
    var leaves = await getLeaves();
    var jobs = await getJobs();
    var attendance = await getAttendance();

    document.getElementById("statEmployees").textContent = employees.length;
    document.getElementById("statDepartments").textContent = departments.length;

    var pendingLeaveCount = 0;
    for (var i = 0; i < leaves.length; i++) {
        if (leaves[i].status === "pending") pendingLeaveCount++;
    }
    document.getElementById("statLeaves").textContent = pendingLeaveCount;

    var openJobCount = 0;
    for (var i = 0; i < jobs.length; i++) {
        if (jobs[i].status === "open") openJobCount++;
    }
    document.getElementById("statJobs").textContent = openJobCount;

    // employees per department, first pass just to find the biggest bar
    var maxCount = 1;
    for (var i = 0; i < departments.length; i++) {
        var count = 0;
        for (var j = 0; j < employees.length; j++) {
            if (employees[j].department === departments[i].name) count++;
        }
        if (count > maxCount) maxCount = count;
    }

    var deptBarsHtml = "";
    for (var i = 0; i < departments.length; i++) {
        var count = 0;
        for (var j = 0; j < employees.length; j++) {
            if (employees[j].department === departments[i].name) count++;
        }

        var widthPercent = Math.round((count / maxCount) * 100);
        deptBarsHtml += '<div class="bar-row">' +
            '<div class="bar-label">' + departments[i].name + '</div>' +
            '<div class="bar-track"><div class="bar-fill" style="width:' + widthPercent + '%"></div></div>' +
            '<div class="bar-value">' + count + '</div>' +
            '</div>';
    }
    document.getElementById("deptBars").innerHTML = deptBarsHtml;

    // today's attendance breakdown (hardcoded "today" since the sample data is fixed)
    var today = "2026-08-10";
    var presentCount = 0;
    var lateCount = 0;
    var absentCount = 0;

    for (var i = 0; i < attendance.length; i++) {
        if (attendance[i].date !== today) continue;
        if (attendance[i].status === "present") presentCount++;
        if (attendance[i].status === "late") lateCount++;
        if (attendance[i].status === "absent") absentCount++;
    }

    document.getElementById("attendanceNumbers").innerHTML =
        '<div class="col-4"><div class="stat-value">' + presentCount + '</div><div class="stat-label">Present</div></div>' +
        '<div class="col-4"><div class="stat-value">' + lateCount + '</div><div class="stat-label">Late</div></div>' +
        '<div class="col-4"><div class="stat-value">' + absentCount + '</div><div class="stat-label">Absent</div></div>';

    var statusText = {
        approved: "Approved",
        pending: "Pending",
        rejected: "Rejected"
    };

    var recentLeavesBody = document.getElementById("recentLeavesBody");
    var recentLeaves = leaves.slice(-5).reverse();

    if (recentLeaves.length === 0) {
        recentLeavesBody.innerHTML = '<tr><td colspan="4"><div class="empty-state"><i class="bi bi-inbox"></i>No leave requests yet</div></td></tr>';
    } else {
        var rowsHtml = "";
        for (var i = 0; i < recentLeaves.length; i++) {
            var leave = recentLeaves[i];
            rowsHtml += "<tr>";
            rowsHtml += '<td class="d-flex align-items-center gap-2 py-2"><span class="avatar-circle">' + getInitials(leave.employeeName) + '</span><span class="fw-semibold">' + leave.employeeName + '</span></td>';
            rowsHtml += "<td>" + leave.type + "</td>";
            rowsHtml += "<td>" + leave.days + " day(s)</td>";
            rowsHtml += '<td><span class="badge-status ' + leave.status + '">' + statusText[leave.status] + '</span></td>';
            rowsHtml += "</tr>";
        }
        recentLeavesBody.innerHTML = rowsHtml;
    }

    var jobsList = document.getElementById("jobsList");
    var openJobs = [];
    for (var i = 0; i < jobs.length; i++) {
        if (jobs[i].status === "open") openJobs.push(jobs[i]);
    }
    openJobs = openJobs.slice(0, 4);

    if (openJobs.length === 0) {
        jobsList.innerHTML = '<div class="empty-state py-3"><i class="bi bi-briefcase"></i>No open positions right now</div>';
    } else {
        var jobsHtml = "";
        for (var i = 0; i < openJobs.length; i++) {
            var job = openJobs[i];
            jobsHtml += '<div class="d-flex align-items-center justify-content-between border rounded-3 p-3">';
            jobsHtml += '<div><div class="fw-bold small">' + job.title + '</div>' +
                '<div class="text-muted" style="font-size:.78rem;">' + job.department + " &middot; " + job.location + '</div></div>';
            jobsHtml += '<span class="badge rounded-pill text-bg-light border">' + job.applicants + " applicants</span>";
            jobsHtml += "</div>";
        }
        jobsList.innerHTML = jobsHtml;
    }
}

loadDashboard();
