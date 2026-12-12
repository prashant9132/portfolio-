 // CONFIGURATION: Connect directly to your cloud instance
    const SUPABASE_URL = "https://rufqpvkhozkjgsbhjzct.supabase.co";
    const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ1ZnFwdmtob3pramdzYmhqemN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE0MTc3NjQsImV4cCI6MjA5Njk5Mzc2NH0.QZvxTiEi91tTVkT8WhbTuDZA9TbX3DISpMikPwfU9gA";
    
    // Initialize Supabase Client
    const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    let isRegisterMode = false;
    const errorAlert = document.getElementById('errorAlert');
    const successAlert = document.getElementById('successAlert');

    function switchMode(toRegister) {
        isRegisterMode = toRegister;
        errorAlert.style.display = "none";
        successAlert.style.display = "none";
        document.getElementById('email').value = "";
        document.getElementById('password').value = "";

        if (isRegisterMode) {
            document.getElementById('formTitle').innerText = "Create Cloud Account";
            document.getElementById('formSubtitle').innerText = "Register your profile into the relational SQL cluster.";
            document.getElementById('submitBtn').innerText = "Register Account";
            document.getElementById('toggleContext').innerHTML = 'Already registered? <span onclick="switchMode(false)">Sign In instead</span>';
        } else {
            document.getElementById('formTitle').innerText = "Cloud Secure Login";
            document.getElementById('formSubtitle').innerText = "Enter your credentials to query the live Supabase cluster database.";
            document.getElementById('submitBtn').innerText = "Sign In";
            document.getElementById('toggleContext').innerHTML = 'Don\'t have an account? <span onclick="switchMode(true)">Sign Up Now</span>';
        }
    }

    async function handleAuth() {
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        errorAlert.style.display = "none";
        successAlert.style.display = "none";

        if (!email || !password) {
            showError("Fields cannot be left blank.");
            return;
        }

        if (isRegisterMode) {
            // LIVE CLOUD SIGN UP
            const { data, error } = await _supabase.auth.signUp({ email, password });

            if (error) {
                showError(error.message);
            } else {
                // With "Confirm email" enabled in Supabase, no session is created yet.
                showSuccess("Account created! Please check your email and click the verification link before signing in.");
                setTimeout(() => { switchMode(false); }, 2500);
            }
        } else {
            // LIVE CLOUD LOGIN
            const { data, error } = await _supabase.auth.signInWithPassword({ email, password });

            if (error) {
                showError(error.message);
            } else if (data.user && !data.user.email_confirmed_at) {
                // Extra safety net: block unverified accounts even if a session slipped through
                await _supabase.auth.signOut();
                showError("Please verify your email before logging in. Check your inbox for the confirmation link.");
            } else if (data.session) {
                showSuccess("Identity verified! Entering private dashboard view...");
                setTimeout(() => { window.location.href = "dashboard.html"; }, 1000);
            }
        }
    }

    function showError(msg) { errorAlert.innerText = "❌ " + msg; errorAlert.style.display = "block"; }
    function showSuccess(msg) { successAlert.innerText = "🎉 " + msg; successAlert.style.display = "block"; }
    function togglePassword() {
    const passwordInput = document.getElementById("password");
    const toggleText = event.target;

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleText.innerText = "Hide";
    } else {
        passwordInput.type = "password";
        toggleText.innerText = "Show";
    }
}