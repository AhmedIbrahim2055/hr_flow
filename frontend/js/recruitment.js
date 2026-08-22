initPage(true);
var statusText = { open: "Open", closed: "Closed" };

async function renderJobs() {
    var jobs = await getJobs();
    var body = document.getElementById("jobsBody");
    if (jobs.length === 0) {
        body.innerHTML = '<tr><td colspan="8"><div class="empty-state"><i class="bi bi-briefcase"></i>No job postings found</div></td></tr>';
        return;
    }
    var rowsHtml = "";
    for (var i = 0; i < jobs.length; i++) {
        var job = jobs[i];
        rowsHtml += "<tr>";
        rowsHtml += "<td>" + job.title + "</td>";
        rowsHtml += "<td>" + job.department + "</td>";
        rowsHtml += "<td>" + job.type + "</td>";
        rowsHtml += "<td>" + job.location + "</td>";
        rowsHtml += "<td>" + job.applicants + "</td>";
        rowsHtml += '<td><span class="badge-status ' + job.status + '">' + statusText[job.status] + "</span></td>";
        rowsHtml += "<td>" + formatDate(job.postedDate) + "</td>";
        rowsHtml += "<td>";
        rowsHtml += '<button class="icon-btn" title="Edit" onclick="openEditPanel(' + job.id + ')"><i class="bi bi-pencil"></i></button> <button class="icon-btn danger" title="Delete" onclick="removeJob(' + job.id + ')"><i class="bi bi-trash"></i></button>';
        rowsHtml += "</td>";
        rowsHtml += "</tr>";
    }
    body.innerHTML = rowsHtml;
}
function openAddPanel() {
    document.getElementById("panelTitle").textContent = "Add Job Posting";
    document.getElementById("jobId").value = "";
    document.getElementById("formTitle").value = "";
    document.getElementById("formDepartment").value = "";
    document.getElementById("formType").value = "Full-time";
    document.getElementById("formLocation").value = "";
    document.getElementById("formStatus").value = "open";
    document.getElementById("formApplicants").value = "0";
    document.getElementById("jobOverlay").classList.add("show");
}
async function openEditPanel(id) {
    var jobs = await getJobs();
    var job = null;
    for (var i = 0; i < jobs.length; i++) {
        if (jobs[i].id == id) { job = jobs[i]; }
    }
    if (!job) return;
    document.getElementById("panelTitle").textContent = "Edit Job Posting";
    document.getElementById("jobId").value = job.id;
    document.getElementById("formTitle").value = job.title;
    document.getElementById("formDepartment").value = job.department;
    document.getElementById("formType").value = job.type;
    document.getElementById("formLocation").value = job.location;
    document.getElementById("formStatus").value = job.status;
    document.getElementById("formApplicants").value = job.applicants;
    document.getElementById("jobOverlay").classList.add("show");
}
function closeJobPanel() {
    document.getElementById("jobOverlay").classList.remove("show");
}
async function saveJobForm(event) {
    event.preventDefault();
    var id = document.getElementById("jobId").value;
    var jobData = {
        title: document.getElementById("formTitle").value,
        department: document.getElementById("formDepartment").value,
        type: document.getElementById("formType").value,
        location: document.getElementById("formLocation").value,
        status: document.getElementById("formStatus").value,
        applicants: Number(document.getElementById("formApplicants").value)
    };
    if (id) {
        await updateJob(id, jobData);
    } else {
        jobData.postedDate = new Date().toISOString().slice(0, 10);
        await addJob(jobData);
    }
    closeJobPanel();
    await renderJobs();
    return false;
}
async function removeJob(id) {
    var sure = confirm("Are you sure you want to delete this job posting?");
    if (!sure) return;
    await deleteJob(id);
    await renderJobs();
}
renderJobs();
