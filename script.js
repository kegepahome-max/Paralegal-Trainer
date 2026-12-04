
<script type="module">
    import { createClient }
    from "https://esm.sh/@supabase/supabase-js@2";

    const SUPABASE_URL = "https://wzqjdyuudnpztmwpdwvm.supabase.co";
    const SUPABASE_ANON_KEY = "sb_publishable__-nx5zgwk2EYR1cqhW4WEA_06z2p3vd";

    const supabase = createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
    );

    const form = document.getElementById("loginForm");
    const message = document.getElementById("message");

    function showMessage(text, color) {
        message.textContent = text;
        message.style.color = color;
    }

    // LOG IN
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        showMessage("Logging in...", "#173b62");

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            showMessage(error.message, "red");
            return;
        }

        showMessage("Login successful!", "green");

        window.location.href = "index.html";
    });

    // FORGOT PASSWORD
    document.getElementById("forgotPassword")
        .addEventListener("click", async (event) => {
            event.preventDefault();

            const email = document.getElementById("email").value.trim();

            if (!email) {
                showMessage(
                    "Please enter your email address first.",
                    "red"
                );
                return;
            }

            showMessage(
                "Sending password reset email...",
                "#173b62"
            );

            const resetUrl = new URL(
                "reset-password.html",
                window.location.href
            ).href;

            const { error } =
                await supabase.auth.resetPasswordForEmail(email, {
                    redirectTo: resetUrl
                });

            if (error) {
                showMessage(error.message, "red");
            } else {
                showMessage(
                    "Check your email for your password reset link.",
                    "green"
                );
            }
        });
</script>
