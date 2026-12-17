
const username = sessionStorage.getItem("username");
const role = sessionStorage.getItem("role");

let users = JSON.parse(localStorage.getItem("users")) || [];

const permissions = {
   Admin: [
    "permissionsLink",
    "addLink",
    "viewLink",
    "deleteLink",
    "searchLink",
    "editLink",
    "statusLink",
    "logsLink"
],

    Staff: [
        "View Users",
        "Add User"
    ],

    Student: [
        "View Own Profile"
    ]
};

// CHECK LOGIN

if (!username || !permissions[role]) {
    sessionStorage.clear();
    window.location.href = "index.html";
} else {

    document.getElementById("welcome").innerText =
        "Welcome " + username;

    document.getElementById("userRole").innerText =
        "Your Role: " + role;

    document.getElementById("permissions").innerText =
        permissions[role].join(" | ");

    document.getElementById("profileName").innerText =
        "Username: " + username;

    document.getElementById("profileRole").innerText =
        "Role: " + role;

    // ROLE BASED SECTION VISIBILITY

    function showSection(id, allowed) {
        const element = document.getElementById(id);

        if (element) {
            element.style.display = allowed ? "block" : "none";
        }
    }

    function showButton(id, allowed) {
        const element = document.getElementById(id);

        if (element) {
            element.style.display = allowed ? "inline-block" : "none";
        }
    }
showSection("permissionsSection", role === "Admin");
showSection("profileSection", role === "Student");
showSection("addSection", role === "Admin" || role === "Staff");
showSection("userSection", role === "Admin" || role === "Staff");
showSection("deleteSection", role === "Admin");
showSection("editSection", role === "Admin");
showSection("searchSection", role === "Admin");
showSection("auditSection", role === "Admin");
showSection("statusSection", role === "Admin");
    updateStats();
}

// ROLE BASED SIDEBAR VISIBILITY

function updateSidebar() {

    const menuPermissions = {
        Admin: [
            "permissionsLink",
            "addLink",
            "viewLink",
            "deleteLink",
            "searchLink",
            "editLink",
            "statusLink",
            "logsLink"
        ],

        Staff: [
            "addLink",
            "viewLink"
        ],

        Student: [
            "profileLink"
        ]
    };

    const allMenus = [
        "permissionsLink",
        "profileLink",
        "addLink",
        "viewLink",
        "deleteLink",
        "searchLink",
        "editLink",
        "logsLink"
    ];

    allMenus.forEach(function(id) {
        const menu = document.getElementById(id);

        if (menu) {
            menu.style.display = "none";
        }
    });

    if (!menuPermissions[role]) {
        return;
    }

    menuPermissions[role].forEach(function(id) {
        const menu = document.getElementById(id);

        if (menu) {
            menu.style.display = "block";
        }
    });
}

updateSidebar();

// UPDATE STATISTICS

function updateStats() {

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let logs = JSON.parse(localStorage.getItem("logs")) || [];

    const totalUsersCard = document.getElementById("totalUsersCard");
    const activeRolesCard = document.getElementById("activeRolesCard");
    const totalLogsCard = document.getElementById("totalLogsCard");

    if (role === "Admin") {

        if (totalUsersCard) totalUsersCard.style.display = "block";
        if (activeRolesCard) activeRolesCard.style.display = "block";
        if (totalLogsCard) totalLogsCard.style.display = "block";

    } else if (role === "Staff") {

        if (totalUsersCard) totalUsersCard.style.display = "block";
        if (activeRolesCard) activeRolesCard.style.display = "none";
        if (totalLogsCard) totalLogsCard.style.display = "none";

    } else if (role === "Student") {

        if (totalUsersCard) totalUsersCard.style.display = "none";
        if (activeRolesCard) activeRolesCard.style.display = "none";
        if (totalLogsCard) totalLogsCard.style.display = "none";
    }

    const totalUsers = document.getElementById("totalUsers");
    const totalLogs = document.getElementById("totalLogs");

    if (totalUsers) totalUsers.innerText = users.length;
    if (totalLogs) totalLogs.innerText = logs.length;
}

// ADD USER

function addUser() {

    if (role !== "Admin" && role !== "Staff") {
        alert("Access Denied!");
        return;
    }

    const name = document.getElementById("newName").value.trim();
    const newRole = document.getElementById("newRole").value;

    if (name === "") {
        alert("Please Enter User Name");
        return;
    }

    if (users.some(user => user.name.toLowerCase() === name.toLowerCase())) {
        alert("User Already Exists!");
        return;
    }

    users.push({
        name: name,
        role: newRole,
        status: "Active"
    });

    localStorage.setItem("users", JSON.stringify(users));

    document.getElementById("newName").value = "";

    updateStats();

    alert("User Added Successfully! Status: Active");
}

// VIEW USERS

function viewUsers() {

    if (role !== "Admin" && role !== "Staff") {
        alert("Access Denied!");
        return;
    }

    const list = document.getElementById("userList");

    list.innerHTML = "<h3>All Users</h3>";

    if (users.length === 0) {
        list.innerHTML += "<p>No Users Found</p>";
        return;
    }

    users.forEach(function(user, index) {

        const status = user.status || "Active";

        list.innerHTML +=
            "<p>" + (index + 1) + ". " +
            user.name + " - " +
            user.role + " - " +
            status + "</p>";
    });
}

// DELETE USER

function deleteUserByName() {

    if (role !== "Admin") {
        alert("Access Denied!");
        return;
    }

    const name = document.getElementById("deleteName").value.trim();

    if (name === "") {
        alert("Please Enter User Name");
        return;
    }

    const index = users.findIndex(function(user) {
        return user.name.toLowerCase() === name.toLowerCase();
    });

    if (index === -1) {
        alert("User Not Found!");
        return;
    }

    users.splice(index, 1);

    localStorage.setItem("users", JSON.stringify(users));

    document.getElementById("deleteName").value = "";

    updateStats();
    viewUsers();

    alert("User Deleted Successfully!");
}

// SEARCH USER

function searchUser() {

    if (role !== "Admin") {
        alert("Access Denied!");
        return;
    }

    const name = document.getElementById("searchName").value.trim().toLowerCase();

    const result = document.getElementById("searchResult");

    if (name === "") {
        result.innerHTML = "<p>Please Enter User Name</p>";
        return;
    }

    const foundUsers = users.filter(function(user) {
        return user.name.toLowerCase().includes(name);
    });

    result.innerHTML = "<h3>Search Results</h3>";

    if (foundUsers.length === 0) {
        result.innerHTML += "<p>User Not Found</p>";
    } else {

        foundUsers.forEach(function(user) {
            result.innerHTML +=
                "<p>" + user.name + " - " + user.role + "</p>";
        });
    }
}

function updateUserStatus() {

    if (role !== "Admin") {
        alert("Access Denied!");
        return;
    }

    const name = document.getElementById("statusName").value.trim();
    const status = document.getElementById("newStatus").value;

    const user = users.find(function(user) {
        return user.name.toLowerCase() === name.toLowerCase();
    });

    if (!user) {
        alert("User Not Found!");
        return;
    }

    user.status = status;

    localStorage.setItem("users", JSON.stringify(users));

    document.getElementById("statusName").value = "";

    viewUsers();

    alert("User Status Updated Successfully!");
}

// EDIT USER

function editUser() {

    if (role !== "Admin") {
        alert("Access Denied!");
        return;
    }

    const oldName = document.getElementById("oldName").value.trim();
    const updatedName = document.getElementById("updatedName").value.trim();
    const updatedRole = document.getElementById("updatedRole").value;

    if (oldName === "" || updatedName === "") {
        alert("Please Fill All Fields!");
        return;
    }

    const index = users.findIndex(function(user) {
        return user.name.toLowerCase() === oldName.toLowerCase();
    });

    if (index === -1) {
        alert("User Not Found!");
        return;
    }

    const duplicate = users.some(function(user, i) {
        return i !== index &&
            user.name.toLowerCase() === updatedName.toLowerCase();
    });

    if (duplicate) {
        alert("This User Name Already Exists!");
        return;
    }

    users[index].name = updatedName;
    users[index].role = updatedRole;

    localStorage.setItem("users", JSON.stringify(users));

    updateStats();
    viewUsers();

    alert("User Updated Successfully!");
}

// VIEW LOGIN LOGS

function viewLogs() {

    if (role !== "Admin") {
        alert("Access Denied!");
        return;
    }

    const logs = JSON.parse(localStorage.getItem("logs")) || [];

    const list = document.getElementById("logList");

    list.innerHTML = "<h3>Login History</h3>";

    if (logs.length === 0) {
        list.innerHTML += "<p>No Login Records</p>";
        return;
    }

    logs.forEach(function(log) {

        list.innerHTML +=
            "<p>" + log.username +
            " - " + log.role +
            " - " + log.time + "</p>";
    });
}

// AUTOMATIC SESSION TIMEOUT

let inactivityTime = 5 * 60 * 1000;
let timeout;

function resetTimer() {

    clearTimeout(timeout);

    timeout = setTimeout(function() {

        alert("Session Expired! Please Login Again.");

        logout();

    }, inactivityTime);
}

document.addEventListener("mousemove", resetTimer);
document.addEventListener("keypress", resetTimer);
document.addEventListener("click", resetTimer);
document.addEventListener("scroll", resetTimer);

// LOGOUT

function logout() {

    clearTimeout(timeout);

    sessionStorage.clear();

    window.location.href = "index.html";
}

resetTimer();
