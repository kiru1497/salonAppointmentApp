const form = document.getElementById("loginForm");
const errorText = document.getElementById("error");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const identifier = document.getElementById("identifier").value.trim();
  const password = document.getElementById("password").value;

  if (!identifier || !password) {
    errorText.innerText = "All fields are required";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/user/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ identifier, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      errorText.innerText = data.message || "Login failed";
      return;
    }

    // Store JWT
    localStorage.setItem("token", data.token);

    // Redirect (we'll build this next)
    window.location.href = "dashboard.html";
  } catch (err) {
    errorText.innerText = "Something went wrong";
  }
});
