// CONFIGURATION: Same cloud instance as the login page
const SUPABASE_URL = "https://rufqpvkhozkjgsbhjzct.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ1ZnFwdmtob3pramdzYmhqemN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE0MTc3NjQsImV4cCI6MjA5Njk5Mzc2NH0.QZvxTiEi91tTVkT8WhbTuDZA9TbX3DISpMikPwfU9gA";

const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const errorAlert = document.getElementById('errorAlert');
const successAlert = document.getElementById('successAlert');

async function handleResetRequest() {
    const email = document.getElementById('email').value.trim();

    errorAlert.style.display = "none";
    successAlert.style.display = "none";

    if (!email) {
        showError("Please enter your email address.");
        return;
    }

    // The redirectTo URL must be added to Supabase's Auth > URL Configuration > Redirect URLs
    const { error } = await _supabase.auth.resetPasswordForEmail(email, {
        redirectTo: "https://prashantshiwakoti.com.np/reset-password.html"
    });

    if (error) {
        showError(error.message);
    } else {
        showSuccess("If an account exists for this email, a reset link has been sent. Please check your inbox.");
        document.getElementById('email').value = "";
    }
}

function showError(msg) { errorAlert.innerText = "❌ " + msg; errorAlert.style.display = "block"; }
function showSuccess(msg) { successAlert.innerText = "🎉 " + msg; successAlert.style.display = "block"; }
