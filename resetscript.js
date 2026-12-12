// CONFIGURATION: Same cloud instance as the login page
const SUPABASE_URL = "https://rufqpvkhozkjgsbhjzct.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ1ZnFwdmtob3pramdzYmhqemN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE0MTc3NjQsImV4cCI6MjA5Njk5Mzc2NH0.QZvxTiEi91tTVkT8WhbTuDZA9TbX3DISpMikPwfU9gA";

const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const errorAlert = document.getElementById('errorAlert');
const successAlert = document.getElementById('successAlert');
const submitBtn = document.getElementById('submitBtn');
const formSubtitle = document.getElementById('formSubtitle');

let recoverySessionReady = false;

// Supabase automatically reads the recovery token from the URL (sent via the
// reset email) and fires this event once the temporary session is set up.
_supabase.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
        recoverySessionReady = true;
    }
});

// Fallback: if the recovery session is already established by the time this
// script runs, treat it as ready too.
_supabase.auth.getSession().then(({ data }) => {
    if (data.session) {
        recoverySessionReady = true;
    }
});

async function handlePasswordUpdate() {
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    errorAlert.style.display = "none";
    successAlert.style.display = "none";

    if (!newPassword || !confirmPassword) {
        showError("Please fill in both password fields.");
        return;
    }

    if (newPassword.length < 6) {
        showError("Password must be at least 6 characters long.");
        return;
    }

    if (newPassword !== confirmPassword) {
        showError("Passwords do not match.");
        return;
    }

    if (!recoverySessionReady) {
        showError("This reset link is invalid or has expired. Please request a new one.");
        return;
    }

    submitBtn.disabled = true;
    submitBtn.innerText = "Updating...";

    const { error } = await _supabase.auth.updateUser({ password: newPassword });

    if (error) {
        showError(error.message);
        submitBtn.disabled = false;
        submitBtn.innerText = "Update Password";
    } else {
        formSubtitle.innerText = "Your password has been updated successfully.";
        showSuccess("Password updated! Redirecting you to login...");
        submitBtn.innerText = "Done";
        setTimeout(() => { window.location.href = "login.html"; }, 2000);
    }
}

function showError(msg) { errorAlert.innerText = "❌ " + msg; errorAlert.style.display = "block"; }
function showSuccess(msg) { successAlert.innerText = "🎉 " + msg; successAlert.style.display = "block"; }
