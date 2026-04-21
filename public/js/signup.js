const form = document.getElementById("signupForm");
const errorText = document.getElementById("error");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const terms = document.getElementById("terms").checked;

  // Validation
  if (!name || !email || !phone || !password || !confirmPassword) {
    errorText.innerText = "All fields are required";
    return;
  }

  if (password.length < 6) {
    errorText.innerText = "Password must be at least 6 characters";
    return;
  }

  if (password !== confirmPassword) {
    errorText.innerText = "Passwords do not match";
    return;
  }

  if (!terms) {
    errorText.innerText = "You must agree to Terms & Conditions";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/user/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, phone, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      errorText.innerText = data.message || "Signup failed";
      return;
    }

    // Success → redirect to login
    window.location.href = "login.html";
  } catch (err) {
    errorText.innerText = "Something went wrong";
  }
});
