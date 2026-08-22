initPage();

var statusText = {
    approved: "Approved",
    pending: "Pending",
    rejected: "Rejected"
};

var currentUser = getCurrentUser();

async function renderLeaves() {
    var leaves = await getLeaves();
    var body = document.getElementById("leavesBody");

    if (leaves.length === 0) {
        body.innerHTML = '<tr><td colspan="6"><div class="empty-state"><i class="bi bi-inbox"></i>No leave requests found</div></td></tr>';
        return;
    }

    var rowsHtml = "";

    for (var i = 0; i < leaves.length; i++) {
        var leave = leaves[i];

        rowsHtml += "<tr>";
        rowsHtml += '<td class="d-flex align-items-center gap-2 py-2"><span class="avatar-circle">' + getInitials(leave.employeeName) + '</span><span class="fw-semibold">' + leave.employeeName + "</span></td>";
        rowsHtml += "<td>" + leave.type + "</td>";
        rowsHtml += "<td>" + formatDate(leave.from) + " &rarr; " + formatDate(leave.to) + "</td>";
        rowsHtml += "<td>" + leave.days + "</td>";
        rowsHtml += '<td><span class="badge-status ' + leave.status + '">' + statusText[leave.status] + "</span></td>";

        rowsHtml += '<td class="admin-only">';
        if (leave.status === "pending") {
            // only pending requests get approve/reject buttons
            rowsHtml += '<button class="icon-btn" title="Approve" onclick="approveLeave(' + leave.id + ')"><i class="bi bi-check-lg"></i></button> ';
            rowsHtml += '<button class="icon-btn danger" title="Reject" onclick="rejectLeave(' + leave.id + ')"><i class="bi bi-x-lg"></i></button>';
        } else {
            rowsHtml += "-";
        }
        rowsHtml += "</td>";

        rowsHtml += "</tr>";
    }

    body.innerHTML = rowsHtml;

    if (currentUser.role !== "admin") {
        var adminCells = document.querySelectorAll(".admin-only");
        for (var j = 0; j < adminCells.length; j++) {
            adminCells[j].style.display = "none";
        }
    }
}

function openAddPanel() {
    document.getElementById("formType").value = "Annual";
    document.getElementById("formFrom").value = "";
    document.getElementById("formTo").value = "";
    document.getElementById("formReason").value = "";
    document.getElementById("leaveOverlay").classList.add("show");
}

function closeLeavePanel() {
    document.getElementById("leaveOverlay").classList.remove("show");
}

async function saveLeaveForm(event) {
    event.preventDefault();

    var fromDate = new Date(document.getElementById("formFrom").value);
    var toDate = new Date(document.getElementById("formTo").value);

    // +1 so a single day off still counts as 1 day, not 0
    var days = Math.round((toDate - fromDate) / (1000 * 60 * 60 * 24)) + 1;
    if (days < 1) days = 1;

    var user = getCurrentUser();

    var leaveData = {
        employeeId: user.employeeId,
        employeeName: user.name,
        type: document.getElementById("formType").value,
        from: document.getElementById("formFrom").value,
        to: document.getElementById("formTo").value,
        days: days,
        status: "pending",
        reason: document.getElementById("formReason").value
    };

    await addLeave(leaveData);
    closeLeavePanel();
    await renderLeaves();

    alert("Leave request submitted!");

    return false;
}

async function approveLeave(id) {
    await updateLeave(id, { status: "approved" });
    await renderLeaves();
}

async function rejectLeave(id) {
    var sure = confirm("Reject this leave request?");
    if (!sure) return;

    await updateLeave(id, { status: "rejected" });
    await renderLeaves();
}

renderLeaves();
