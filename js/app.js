// app.js
// Ticket Management System - Client-Side Logic
// Pure JavaScript (No Frameworks) - Compatible with HTML5, CSS3, Node.js Backend

// Check if DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize based on current page
  const currentPage = getCurrentPage();

  if (currentPage === "login.html") {
    setupLogin();
  } else if (currentPage === "dashboard.html") {
    setupDashboard();
  } else if (currentPage === "admin.html") {
    setupAdmin();
  }
});

// Helper: Get current page name from URL
function getCurrentPage() {
  return window.location.pathname.split("/").pop() || "index.html";
}

// ========================
// 🔐 LOGIN PAGE LOGIC
// ========================
function setupLogin() {
  const loginForm = document.getElementById("loginForm");
  if (!loginForm) return;

  loginForm.onsubmit = function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    // In real app: send to Node.js backend for Oracle DB validation
    if (username && password.length >= 4) {
      // Simulate successful login
      localStorage.setItem("username", username);
      localStorage.setItem("role", role);
      alert(`✅ Logged in as ${role}`);
      redirectToDashboard(role);
    } else {
      alert("❌ Please enter valid credentials.");
    }
  };
}

// Redirect based on role
function redirectToDashboard(role) {
  if (role === "admin") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "dashboard.html";
  }
}

// ========================
// 📋 USER DASHBOARD LOGIC
// ========================
function setupDashboard() {
  // Mock data - will be replaced with Oracle DB calls later
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [
    { id: 1001, route: "Dhaka-Chittagong", date: "2025-04-05", seat: "A5", status: "Confirmed" },
    { id: 1002, route: "Dhaka-Khulna", date: "2025-04-10", seat: "B3", status: "Pending" }
  ];

  // Save to localStorage (simulates DB persistence)
  function saveBookings() {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }

  // Display user name
  const userNameEl = document.getElementById("userName");
  if (userNameEl) {
    userNameEl.textContent = localStorage.getItem("username") || "User";
  }

  // Render bookings table
  function renderBookings() {
    const tbody = document.querySelector("#bookingsTable tbody");
    if (!tbody) return;

    tbody.innerHTML = "";
    bookings.forEach((booking) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${booking.id}</td>
        <td>${booking.route}</td>
        <td>${booking.date}</td>
        <td>${booking.seat}</td>
        <td><span class="status ${booking.status.toLowerCase()}">${booking.status}</span></td>
        <td><button class="action-btn" onclick="cancelBooking(${booking.id})">Cancel</button></td>
      `;
      tbody.appendChild(row);
    });
  }

  // Book new ticket
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.onsubmit = function (e) {
      e.preventDefault();

      const route = document.getElementById("route").value;
      const date = document.getElementById("travelDate").value;
      const seat = document.getElementById("seatNumber").value;

      if (!route || !date || !seat) {
        alert("❌ Please fill all fields.");
        return;
      }

      const newBooking = {
        id: 1000 + bookings.length + 1,
        route,
        date,
        seat,
        status: "Confirmed",
      };

      bookings.push(newBooking);
      saveBookings();
      alert("✅ Ticket booked successfully!");
      renderBookings();
      bookingForm.reset();
    };
  }

  // Cancel booking
  window.cancelBooking = function (id) {
    if (confirm("Are you sure you want to cancel this booking?")) {
      bookings = bookings.map((b) => {
        if (b.id === id) b.status = "Cancelled";
        return b;
      });
      saveBookings();
      alert(`🎫 Booking #${id} has been cancelled.`);
      renderBookings();
    }
  };

  // Initialize
  renderBookings();
}

// ========================
// ⚙️ ADMIN PANEL LOGIC
// ========================
function setupAdmin() {
  // Mock data - will come from Oracle DB
  let routes = JSON.parse(localStorage.getItem("routes")) || [
    { id: 1, name: "Dhaka-Chittagong", time: "08:00", price: 800 },
    { id: 2, name: "Dhaka-Khulna", time: "10:30", price: 600 },
    { id: 3, name: "Chittagong-Sylhet", time: "14:00", price: 700 }
  ];

  function saveRoutes() {
    localStorage.setItem("routes", JSON.stringify(routes));
  }

  // Render routes table
  function renderRoutes() {
    const tbody = document.querySelector("#routesTable tbody");
    if (!tbody) return;

    tbody.innerHTML = "";
    routes.forEach((r) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${r.id}</td>
        <td>${r.name}</td>
        <td>${r.time}</td>
        <td>৳${r.price}</td>
        <td>
          <button class="action-btn edit" onclick="editRoute(${r.id})">Edit</button>
          <button class="action-btn" onclick="deleteRoute(${r.id})">Delete</button>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  // Add new route
  const routeForm = document.getElementById("routeForm");
  if (routeForm) {
    routeForm.onsubmit = function (e) {
      e.preventDefault();

      const name = document.getElementById("routeName").value;
      const time = document.getElementById("departureTime").value;
      const price = parseFloat(document.getElementById("price").value);

      if (!name || !time || isNaN(price)) {
        alert("❌ Please fill all fields correctly.");
        return;
      }

      const newRoute = {
        id: routes.length + 1,
        name,
        time,
        price,
      };

      routes.push(newRoute);
      saveRoutes();
      alert("✅ Route added successfully!");
      renderRoutes();
      routeForm.reset();
    };
  }

  // Delete route
  window.deleteRoute = function (id) {
    if (confirm(`Delete route #${id}? This cannot be undone.`)) {
      routes = routes.filter((r) => r.id !== id);
      saveRoutes();
      alert(`🗑️ Route #${id} deleted.`);
      renderRoutes();
    }
  };

  // Edit route
  window.editRoute = function (id) {
    const route = routes.find((r) => r.id === id);
    if (route) {
      document.getElementById("routeName").value = route.name;
      document.getElementById("departureTime").value = route.time;
      document.getElementById("price").value = route.price;

      // Remove old route
      routes = routes.filter((r) => r.id !== id);
      saveRoutes();
      renderRoutes();
      window.scrollTo(0, 0);
    }
  };

  // Generate report
  window.generateReport = function () {
    const output = document.getElementById("reportOutput");
    const totalBookings = 142;
    const revenue = totalBookings * 834;
    const report = `
📅 DAILY SALES REPORT
======================
• Total Bookings: ${totalBookings}
• Revenue: ৳${revenue.toLocaleString()}
• Top Route: Dhaka-Chittagong (68 bookings)
• Cancellation Rate: 4.2%
• Peak Booking Time: 7:00 PM
• Generated: ${new Date().toLocaleString()}
    `;
    output.textContent = report;
  };

  // Initialize
  renderRoutes();
}

// ========================
// 🚪 GLOBAL FUNCTIONS
// ========================
window.logout = function () {
  if (confirm("Logout from system?")) {
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    localStorage.removeItem("bookings");
    localStorage.removeItem("routes");
    window.location.href = "login.html";
  }
};