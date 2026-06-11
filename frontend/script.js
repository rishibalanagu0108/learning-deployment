const API = "http://localhost:3000";

// Save a new user by sending a POST request to the backend
async function saveUser() {
  const name  = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const msg   = document.getElementById("message");

  // Basic frontend validation
  if (!name || !email || !phone) {
    msg.style.color = "red";
    msg.textContent = "Please fill in all fields.";
    return;
  }

  try {
    const response = await fetch(`${API}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone }),
    });

    const data = await response.json();

    if (response.ok) {
      msg.style.color = "green";
      msg.textContent = "User saved successfully!";
      // Clear the form fields
      document.getElementById("name").value  = "";
      document.getElementById("email").value = "";
      document.getElementById("phone").value = "";
      loadUsers(); // Refresh the user list
    } else {
      msg.style.color = "red";
      msg.textContent = data.error || "Failed to save user.";
    }
  } catch (err) {
    msg.style.color = "red";
    msg.textContent = "Cannot connect to server.";
  }
}

// Load all users by sending a GET request to the backend
async function loadUsers() {
  const container = document.getElementById("users");

  try {
    const response = await fetch(`${API}/users`);
    const users = await response.json();

    // If no users exist yet, show a message
    if (users.length === 0) {
      container.innerHTML = "<p>No users found.</p>";
      return;
    }

    // Render each user as a card
    container.innerHTML = users
      .map(
        (u) => `
        <div class="user-card">
          <p><span>Name:</span>  ${u.name}</p>
          <p><span>Email:</span> ${u.email}</p>
          <p><span>Phone:</span> ${u.phone}</p>
        </div>`
      )
      .join("");
  } catch (err) {
    container.innerHTML = "<p style='color:red'>Failed to load users.</p>";
  }
}

// Load users when the page first opens
loadUsers();
