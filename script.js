document.getElementById("forgotPassword")
    .addEventListener("click", async (event) => {
        event.preventDefault();

        if (!isConfigured()) {
            message.textContent = "Supabase setup is required first.";
            message.style.color = "red";
            return;
        }

        const email = document.getElementById("email").value.trim();

        if (!email) {
            message.textContent = "Please enter your email address first.";
            message.style.color = "red";
            return;
        }

        message.textContent = "Sending password reset email...";
        message.style.color = "#173b62";

        const resetUrl = new URL("reset-password.html", window.location.href).href;

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: resetUrl
        });

        if (error) {
            message.textContent = error.message;
            message.style.color = "red";
        } else {
            message.textContent =
                "Check your email for your password reset link.";
            message.style.color = "green";
        }
    });
