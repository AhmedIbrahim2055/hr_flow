initPage();
var passwordForm = document.getElementById("passwordForm");
var deleteAccountBtn = document.getElementById("deleteAccountBtn");
passwordForm.addEventListener("submit", handleChangePassword);
deleteAccountBtn.addEventListener("click", handleDeleteAccount);

async function handleChangePassword(event) {
    event.preventDefault();
    var currentPassword = document.getElementById("currentPasswordInput").value;
    var newPassword = document.getElementById("newPasswordInput").value;
    var confirmNewPassword = document.getElementById("confirmNewPasswordInput").value;
    var user = getCurrentUser();

    if (newPassword !== confirmNewPassword) {
        alert("New passwords do not match.");
        return;
    }

    // the server checks currentPassword against the real hash and rejects the
    // update if it's wrong, since the password itself never reaches the browser
    var result = await updateUser(user.id, { currentPassword: currentPassword, password: newPassword });

    if (!result.success) {
        alert(result.message || "Could not update password.");
        return;
    }

    document.getElementById("currentPasswordInput").value = "";
    document.getElementById("newPasswordInput").value = "";
    document.getElementById("confirmNewPasswordInput").value = "";

    alert("Password updated successfully!");
}

async function handleDeleteAccount() {
    var sure = confirm("Are you absolutely sure you want to delete your account? This cannot be undone.");
    if (!sure) return;

    await deleteUser(getCurrentUser().id);
    logout();
}
