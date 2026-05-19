// ==================== API CONFIGURATION ====================
const API_BASE_URL = "https://localhost/API";
const API_ENDPOINTS = {
  register: `${API_BASE_URL}/register.php`,
  login: `${API_BASE_URL}/login.php`,
  logout: `${API_BASE_URL}/logout.php`,
  addTask: `${API_BASE_URL}/add_task.php`,
  getTasks: `${API_BASE_URL}/get_task.php`,
};

// ==================== STATE MANAGEMENT ====================
const appState = {
  isAuthenticated: false,
  token: null,
  username: null,
  tasks: [],
  isLoading: false,
};

// ==================== DOM ELEMENTS ====================
const authContainer = document.getElementById("authContainer");
const dashboardContainer = document.getElementById("dashboardContainer");
const loadingSpinner = document.getElementById("loadingSpinner");

// Auth form elements
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginUsername = document.getElementById("loginUsername");
const loginPassword = document.getElementById("loginPassword");
const regUsername = document.getElementById("regUsername");
const regPassword = document.getElementById("regPassword");
const regConfirmPassword = document.getElementById("regConfirmPassword");
const toggleRegisterBtn = document.getElementById("toggleRegister");
const toggleLoginBtn = document.getElementById("toggleLogin");

// Dashboard elements
const currentUserSpan = document.getElementById("currentUser");
const logoutBtn = document.getElementById("logoutBtn");
const addTaskForm = document.getElementById("addTaskForm");
const taskInput = document.getElementById("taskInput");
const tasksContainer = document.getElementById("tasksContainer");
const taskCount = document.getElementById("taskCount");

// Message elements
const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");
const addTaskMessage = document.getElementById("addTaskMessage");

// ==================== INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
  initializeApp();
  attachEventListeners();
});

function initializeApp() {
  // Check if user is already logged in (from localStorage)
  const storedToken = localStorage.getItem("authToken");
  const storedUsername = localStorage.getItem("username");

  if (storedToken && storedUsername) {
    appState.token = storedToken;
    appState.username = storedUsername;
    appState.isAuthenticated = true;
    switchToDashboard();
    loadTasks();
  }
}

function attachEventListeners() {
  // Auth form toggle
  toggleRegisterBtn.addEventListener("click", (e) => {
    e.preventDefault();
    switchAuthForm("register");
  });

  toggleLoginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    switchAuthForm("login");
  });

  // Login form
  loginForm.addEventListener("submit", handleLogin);

  // Register form
  registerForm.addEventListener("submit", handleRegister);

  // Dashboard
  logoutBtn.addEventListener("click", handleLogout);
  addTaskForm.addEventListener("submit", handleAddTask);

  // Form validation on input
  [loginUsername, loginPassword].forEach((input) => {
    input.addEventListener("blur", validateField);
  });

  [regUsername, regPassword, regConfirmPassword].forEach((input) => {
    input.addEventListener("blur", validateField);
  });
}

// ==================== AUTHENTICATION HANDLERS ====================

async function handleLogin(e) {
  e.preventDefault();
  clearMessages();

  // Validate form
  if (!validateLoginForm()) {
    return;
  }

  showLoading(true);

  try {
    const response = await fetch(API_ENDPOINTS.login, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: loginUsername.value.trim(),
        password: loginPassword.value,
      }),
    });

    const data = await response.json();

    if (data.status === "success" && data.token) {
      // Store auth data
      appState.token = data.token;
      appState.username = loginUsername.value.trim();
      appState.isAuthenticated = true;

      localStorage.setItem("authToken", appState.token);
      localStorage.setItem("username", appState.username);

      // Show success message
      showMessage(loginMessage, "Login successful! Redirecting...", "success");

      // Clear form
      loginForm.reset();

      // Switch to dashboard
      setTimeout(() => {
        switchToDashboard();
        loadTasks();
      }, 800);
    } else {
      showMessage(
        loginMessage,
        "Invalid username or password. Please try again.",
        "error",
      );
    }
  } catch (error) {
    console.error("Login error:", error);
    showMessage(
      loginMessage,
      "Login failed. Please check your connection and try again.",
      "error",
    );
  } finally {
    showLoading(false);
  }
}

async function handleRegister(e) {
  e.preventDefault();
  clearMessages();

  // Validate form
  if (!validateRegisterForm()) {
    return;
  }

  // Check password match
  if (regPassword.value !== regConfirmPassword.value) {
    showFieldError(regConfirmPassword, "Passwords do not match");
    showMessage(
      registerMessage,
      "Passwords do not match. Please try again.",
      "error",
    );
    return;
  }

  showLoading(true);

  try {
    const response = await fetch(API_ENDPOINTS.register, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: regUsername.value.trim(),
        password: regPassword.value,
      }),
    });

    const data = await response.json();

    if (data.status === "success") {
      showMessage(
        registerMessage,
        "Account created successfully! Redirecting to login...",
        "success",
      );

      // Clear form
      registerForm.reset();

      // Switch back to login after 1 second
      setTimeout(() => {
        switchAuthForm("login");
      }, 1500);
    } else {
      showMessage(
        registerMessage,
        "Registration failed. The username might already exist. Please try another.",
        "error",
      );
    }
  } catch (error) {
    console.error("Register error:", error);
    showMessage(
      registerMessage,
      "Registration failed. Please check your connection and try again.",
      "error",
    );
  } finally {
    showLoading(false);
  }
}

async function handleLogout() {
  showLoading(true);

  try {
    const response = await fetch(API_ENDPOINTS.logout, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: appState.token,
      },
    });

    const data = await response.json();

    if (data.status === "success") {
      // Clear auth data
      appState.token = null;
      appState.username = null;
      appState.isAuthenticated = false;
      appState.tasks = [];

      localStorage.removeItem("authToken");
      localStorage.removeItem("username");

      // Switch to auth
      switchToAuth();
      loginForm.reset();
      switchAuthForm("login");
    }
  } catch (error) {
    console.error("Logout error:", error);
    alert("Logout failed. Please try again.");
  } finally {
    showLoading(false);
  }
}

// ==================== TASK HANDLERS ====================

async function handleAddTask(e) {
  e.preventDefault();
  clearMessages();

  const taskText = taskInput.value.trim();

  if (!taskText) {
    showFieldError(taskInput, "Task description cannot be empty");
    return;
  }

  showLoading(true);

  try {
    const response = await fetch(API_ENDPOINTS.addTask, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: appState.token,
      },
      body: JSON.stringify({
        task: taskText,
      }),
    });

    const data = await response.json();

    if (data.status === "task added" || data.status === "success") {
      showMessage(addTaskMessage, "Task added successfully!", "success");
      taskInput.value = "";
      taskInput.focus();

      // Reload tasks
      setTimeout(() => {
        loadTasks();
      }, 500);
    } else {
      showMessage(
        addTaskMessage,
        "Failed to add task. Please try again.",
        "error",
      );
    }
  } catch (error) {
    console.error("Add task error:", error);
    showMessage(
      addTaskMessage,
      "Failed to add task. Please check your connection and try again.",
      "error",
    );
  } finally {
    showLoading(false);
  }
}

async function loadTasks() {
  showLoading(true);

  try {
    const response = await fetch(API_ENDPOINTS.getTasks, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: appState.token,
      },
    });

    const data = await response.json();

    // Handle both array response and error response
    if (Array.isArray(data)) {
      appState.tasks = data;
      renderTasks();
    } else if (data.status === "unauthorized") {
      // Token expired
      handleLogout();
    }
  } catch (error) {
    console.error("Load tasks error:", error);
  } finally {
    showLoading(false);
  }
}

function renderTasks() {
  if (appState.tasks.length === 0) {
    tasksContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📭</div>
                <p>No tasks yet. Create one to get started!</p>
            </div>
        `;
    taskCount.textContent = "0 tasks";
    return;
  }

  taskCount.textContent = `${appState.tasks.length} ${appState.tasks.length === 1 ? "task" : "tasks"}`;

  tasksContainer.innerHTML = appState.tasks
    .map(
      (task, index) => `
        <div class="task-item" data-task-id="${index}">
            <div class="task-content">
                <div class="task-text">${escapeHtml(task.task)}</div>
                <div class="task-meta">
                    📅 Added on ${new Date().toLocaleDateString()}
                </div>
            </div>
            <div class="task-actions">
                <button class="btn btn-danger" onclick="deleteTask(${index})">🗑️ Delete</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function deleteTask(index) {
  if (confirm("Are you sure you want to delete this task?")) {
    appState.tasks.splice(index, 1);
    renderTasks();
    // Note: This only removes from UI. For persistent deletion, you'd need a delete endpoint
  }
}

// ==================== VALIDATION FUNCTIONS ====================

function validateLoginForm() {
  clearFieldErrors();
  let isValid = true;

  if (!loginUsername.value.trim()) {
    showFieldError(loginUsername, "Username is required");
    isValid = false;
  }

  if (!loginPassword.value) {
    showFieldError(loginPassword, "Password is required");
    isValid = false;
  } else if (loginPassword.value.length < 3) {
    showFieldError(loginPassword, "Password must be at least 3 characters");
    isValid = false;
  }

  return isValid;
}

function validateRegisterForm() {
  clearFieldErrors();
  let isValid = true;

  if (!regUsername.value.trim()) {
    showFieldError(regUsername, "Username is required");
    isValid = false;
  } else if (regUsername.value.length < 3) {
    showFieldError(regUsername, "Username must be at least 3 characters");
    isValid = false;
  }

  if (!regPassword.value) {
    showFieldError(regPassword, "Password is required");
    isValid = false;
  } else if (regPassword.value.length < 3) {
    showFieldError(regPassword, "Password must be at least 3 characters");
    isValid = false;
  }

  if (!regConfirmPassword.value) {
    showFieldError(regConfirmPassword, "Please confirm your password");
    isValid = false;
  }

  return isValid;
}

function validateField(e) {
  const field = e.target;
  const errorElement = document.getElementById(field.id + "Error");

  if (!field.value.trim()) {
    showFieldError(field, "This field is required");
  } else if (field.type === "password" && field.value.length < 3) {
    showFieldError(field, "Password must be at least 3 characters");
  } else {
    clearFieldError(field);
  }
}

function showFieldError(field, message) {
  field.classList.add("error");
  const errorElement = document.getElementById(field.id + "Error");
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.classList.add("show");
  }
}

function clearFieldError(field) {
  field.classList.remove("error");
  const errorElement = document.getElementById(field.id + "Error");
  if (errorElement) {
    errorElement.textContent = "";
    errorElement.classList.remove("show");
  }
}

function clearFieldErrors() {
  document.querySelectorAll("input.error, textarea.error").forEach((field) => {
    clearFieldError(field);
  });
}

// ==================== UI HELPER FUNCTIONS ====================

function switchAuthForm(formType) {
  if (formType === "login") {
    loginForm.classList.add("active");
    registerForm.classList.remove("active");
  } else {
    registerForm.classList.add("active");
    loginForm.classList.remove("active");
  }
  clearMessages();
  clearFieldErrors();
}

function switchToDashboard() {
  authContainer.classList.remove("active");
  dashboardContainer.classList.add("active");
  currentUserSpan.textContent = `Welcome, ${appState.username}!`;
}

function switchToAuth() {
  dashboardContainer.classList.remove("active");
  authContainer.classList.add("active");
}

function showMessage(element, message, type) {
  element.textContent = message;
  element.classList.add("show", type);

  // Remove the opposite type class
  if (type === "success") {
    element.classList.remove("error");
  } else {
    element.classList.remove("success");
  }

  // Auto-clear after 5 seconds for errors, 3 seconds for success
  const duration = type === "success" ? 3000 : 5000;
  setTimeout(() => {
    element.classList.remove("show");
  }, duration);
}

function clearMessages() {
  [loginMessage, registerMessage, addTaskMessage].forEach((msg) => {
    msg.classList.remove("show", "success", "error");
    msg.textContent = "";
  });
}

function showLoading(isLoading) {
  appState.isLoading = isLoading;
  if (isLoading) {
    loadingSpinner.classList.add("active");
  } else {
    loadingSpinner.classList.remove("active");
  }
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ==================== KEYBOARD SHORTCUTS ====================

document.addEventListener("keydown", (e) => {
  // Ctrl+K to focus task input
  if (e.ctrlKey && e.key === "k") {
    e.preventDefault();
    if (appState.isAuthenticated) {
      taskInput.focus();
    }
  }

  // Escape to clear task input
  if (e.key === "Escape" && document.activeElement === taskInput) {
    taskInput.value = "";
  }
});
