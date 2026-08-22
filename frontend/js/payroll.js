initPage();
var currentUser = getCurrentUser();

async function fillPayrollDropdowns() {
  var employees = await getEmployees();
  var formEmployeeSelect = document.getElementById("formEmployee");

  for (var i = 0; i < employees.length; i++) {
    var opt = document.createElement("option");
    opt.value = employees[i].id;
    opt.textContent = employees[i].name;
    formEmployeeSelect.appendChild(opt);
  }

  // build the month filter dropdown from whatever months already exist in payroll
  var payrollForMonths = await getPayroll();
  var monthList = [];

  for (var i = 0; i < payrollForMonths.length; i++) {
    var thisMonth = payrollForMonths[i].month;
    if (monthList.indexOf(thisMonth) === -1) {
      monthList.push(thisMonth);
    }
  }

  var filterMonthSelect = document.getElementById("filterMonth");

  for (var i = 0; i < monthList.length; i++) {
    var monthOpt = document.createElement("option");
    monthOpt.value = monthList[i];
    monthOpt.textContent = monthList[i];
    filterMonthSelect.appendChild(monthOpt);
  }
}

var statusText = {
  paid: "Paid",
  pending: "Pending"
};

async function renderPayroll() {
  var records = await getPayroll();
  var filterMonth = document.getElementById("filterMonth").value;
  var filtered = [];

  for (var i = 0; i < records.length; i++) {
    var record = records[i];
    var matchesMonth = filterMonth === "" || record.month === filterMonth;
    if (matchesMonth) filtered.push(record);
  }

  var body = document.getElementById("payrollBody");

  if (filtered.length === 0) {
    body.innerHTML = '<tr><td colspan="8"><div class="empty-state"><i class="bi bi-cash-stack"></i>No payroll records found</div></td></tr>';
    return;
  }

  var rowsHtml = "";

  for (var i = 0; i < filtered.length; i++) {
    var record = filtered[i];

    rowsHtml += "<tr>";
    rowsHtml += '<td class="employee-cell"><span class="avatar-circle">' + getInitials(record.employeeName) + '</span><span class="fw-semibold">' + record.employeeName + "</span></td>";
    rowsHtml += "<td>" + record.month + "</td>";
    rowsHtml += "<td>" + formatMoney(record.basicSalary) + "</td>";
    rowsHtml += "<td>" + formatMoney(record.bonus) + "</td>";
    rowsHtml += "<td>" + formatMoney(record.deductions) + "</td>";
    rowsHtml += '<td class="fw-bold">' + formatMoney(record.netSalary) + "</td>";
    rowsHtml += '<td><span class="badge-status ' + record.status + '">' + statusText[record.status] + "</span></td>";

    rowsHtml += '<td class="admin-only">';
    if (record.status === "pending") {
      rowsHtml += '<button class="icon-btn" title="Mark Paid" onclick="markAsPaid(' + record.id + ')"><i class="bi bi-check-lg"></i></button> ';
    }
    rowsHtml += '<button class="icon-btn danger" title="Delete" onclick="removePayrollRecord(' + record.id + ')"><i class="bi bi-trash"></i></button>';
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
  document.getElementById("formEmployee").value = "";
  document.getElementById("formMonth").value = "";
  document.getElementById("formBasicSalary").value = "";
  document.getElementById("formBonus").value = "0";
  document.getElementById("formDeductions").value = "0";
  document.getElementById("payrollOverlay").classList.add("show");
}

function closePayrollPanel() {
  document.getElementById("payrollOverlay").classList.remove("show");
}

async function savePayrollForm(event) {
  event.preventDefault();

  var employeeId = document.getElementById("formEmployee").value;
  var month = document.getElementById("formMonth").value;
  var basicSalary = Number(document.getElementById("formBasicSalary").value);
  var bonus = Number(document.getElementById("formBonus").value);
  var deductions = Number(document.getElementById("formDeductions").value);
  var employeeName = "";
  var allEmployees = await getEmployees();

  for (var i = 0; i < allEmployees.length; i++) {
    if (allEmployees[i].id == employeeId) {
      employeeName = allEmployees[i].name;
    }
  }

  var netSalary = basicSalary + bonus - deductions;

  var record = {
    employeeId: Number(employeeId),
    employeeName: employeeName,
    month: month,
    basicSalary: basicSalary,
    bonus: bonus,
    deductions: deductions,
    netSalary: netSalary,
    status: "pending"
  };

  await addPayroll(record);
  closePayrollPanel();
  await renderPayroll();

  return false;
}

async function markAsPaid(id) {
  await updatePayroll(id, { status: "paid" });
  await renderPayroll();
}

async function removePayrollRecord(id) {
  var sure = confirm("Are you sure you want to delete this payroll record?");
  if (!sure) return;

  await deletePayroll(id);
  await renderPayroll();
}

fillPayrollDropdowns();
renderPayroll();
