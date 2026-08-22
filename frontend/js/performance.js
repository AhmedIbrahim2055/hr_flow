initPage();

var currentUser = getCurrentUser();
var statusText = {
  scheduled: "Scheduled",
  completed: "Completed"
};

var allEmployees = [];

async function fillPerformanceDropdown() {
  allEmployees = await getEmployees();
  var formEmployeeSelect = document.getElementById("formEmployee");

  for (var i = 0; i < allEmployees.length; i++) {
    var opt = document.createElement("option");
    opt.value = allEmployees[i].id;
    opt.textContent = allEmployees[i].name;
    formEmployeeSelect.appendChild(opt);
  }
}

async function renderPerformance() {
  var reviews = await getPerformance();
  var body = document.getElementById("performanceBody");

  if (reviews.length === 0) {
    body.innerHTML = '<tr><td colspan="6"><div class="empty-state"><i class="bi bi-graph-up"></i>No performance reviews found</div></td></tr>';
    return;
  }

  var rowsHtml = "";

  for (var i = 0; i < reviews.length; i++) {
    var review = reviews[i];
    var scoreText;

    if (review.score > 0) {
      scoreText = review.score + " / 5";
    } else {
      scoreText = '<span class="text-muted">Not scored yet</span>';
    }

    rowsHtml += "<tr>";
    rowsHtml += '<td class="d-flex align-items-center gap-2 py-2">';
    rowsHtml += '<span class="avatar-circle">' + getInitials(review.employeeName) + '</span>';
    rowsHtml += '<span class="fw-semibold">' + review.employeeName + "</span>";
    rowsHtml += "</td>";
    rowsHtml += "<td>" + review.period + "</td>";
    rowsHtml += "<td>" + scoreText + "</td>";
    rowsHtml += "<td>" + review.reviewer + "</td>";
    rowsHtml += '<td><span class="badge-status ' + review.status + '">' + statusText[review.status] + "</span></td>";
    rowsHtml += '<td class="admin-only">';
    rowsHtml += '<button class="icon-btn" title="Edit" onclick="openEditPanel(' + review.id + ')"><i class="bi bi-pencil"></i></button> <button class="icon-btn danger" title="Delete" onclick="removePerformanceReview(' + review.id + ')"><i class="bi bi-trash"></i></button>';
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
  document.getElementById("panelTitle").textContent = "Add Review";
  document.getElementById("performanceId").value = "";
  document.getElementById("formEmployee").value = "";
  document.getElementById("formPeriod").value = "";
  document.getElementById("formScore").value = "0";
  document.getElementById("formReviewer").value = "";
  document.getElementById("formComments").value = "";
  document.getElementById("formStatus").value = "scheduled";
  document.getElementById("performanceOverlay").classList.add("show");
}

async function openEditPanel(id) {
  var reviews = await getPerformance();
  var review = null;

  for (var i = 0; i < reviews.length; i++) {
    if (reviews[i].id == id) {
      review = reviews[i];
    }
  }

  if (!review) {
    return;
  }

  document.getElementById("panelTitle").textContent = "Edit Review";
  document.getElementById("performanceId").value = review.id;
  document.getElementById("formEmployee").value = review.employeeId;
  document.getElementById("formPeriod").value = review.period;
  document.getElementById("formScore").value = review.score;
  document.getElementById("formReviewer").value = review.reviewer;
  document.getElementById("formComments").value = review.comments;
  document.getElementById("formStatus").value = review.status;
  document.getElementById("performanceOverlay").classList.add("show");
}

function closePerformancePanel() {
  document.getElementById("performanceOverlay").classList.remove("show");
}

async function savePerformanceForm(event) {
  event.preventDefault();

  var id = document.getElementById("performanceId").value;
  var employeeId = document.getElementById("formEmployee").value;
  var employeeName = "";

  for (var i = 0; i < allEmployees.length; i++) {
    if (allEmployees[i].id == employeeId) {
      employeeName = allEmployees[i].name;
    }
  }

  var reviewData = {
    employeeId: Number(employeeId),
    employeeName: employeeName,
    period: document.getElementById("formPeriod").value,
    score: Number(document.getElementById("formScore").value),
    reviewer: document.getElementById("formReviewer").value,
    comments: document.getElementById("formComments").value,
    status: document.getElementById("formStatus").value
  };

  if (id) {
    await updatePerformance(id, reviewData);
  } else {
    await addPerformance(reviewData);
  }

  closePerformancePanel();
  await renderPerformance();

  return false;
}

async function removePerformanceReview(id) {
  var sure = confirm("Are you sure you want to delete this performance review?");

  if (!sure) {
    return;
  }

  await deletePerformance(id);
  await renderPerformance();
}

fillPerformanceDropdown();
renderPerformance();
