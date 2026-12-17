
const form = document.getElementById("loginForm");

const DEMO_PASSWORD = "1234";
const MAX_ATTEMPTS = 3;
const LOCK_TIME = 30 * 1000;

let attempts = Number(localStorage.getItem("loginAttempts")) || 0;
let lockUntil = Number(localStorage.getItem("lockUntil")) || 0;

const lockTimer = document.getElementById("lockTimer");

// COUNTDOWN TIMER

function updateLockTimer() {

    let remaining = lockUntil - Date.now();

    if (remaining > 0) {

        let seconds = Math.ceil(remaining / 1000);

        lockTimer.innerText =
            "Account Locked! Try again in " + seconds + " seconds";

        setTimeout(updateLockTimer, 250);

    } else {

        lockTimer.innerText = "";
        localStorage.removeItem("lockUntil");
        lockUntil = 0;
    }
}

updateLockTimer();

// LOGIN VALIDATION

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;

    const role =
        document.getElementById("role").value;

    if (!username || !password || !role) {
        alert("Please fill all fields!");
        return;
    }

    if (Date.now() < lockUntil) {

        let remaining = Math.ceil((lockUntil - Date.now()) / 1000);

        alert("Account Locked! Try again after " + remaining + " seconds.");
        return;
    }

    if (password !== DEMO_PASSWORD) {

        attempts++;

        localStorage.setItem("loginAttempts", attempts);

        if (attempts >= MAX_ATTEMPTS) {

            lockUntil = Date.now() + LOCK_TIME;

            localStorage.setItem("lockUntil", lockUntil);

            alert("3 Wrong Attempts! Login locked for 30 seconds.");

            updateLockTimer();

        } else {

            alert("Wrong Password! Attempts left: " + (MAX_ATTEMPTS - attempts));
        }

        return;
    }

    localStorage.removeItem("loginAttempts");
    localStorage.removeItem("lockUntil");

    attempts = 0;
    lockUntil = 0;

    sessionStorage.setItem("username", username);
    sessionStorage.setItem("role", role);

    let logs =
        JSON.parse(localStorage.getItem("logs")) || [];

    logs.push({
        username: username,
        role: role,
        time: new Date().toLocaleString()
    });

    localStorage.setItem("logs", JSON.stringify(logs));

    window.location.href = "dashboard.html";

});
// PASSWORD VISIBILITY

function togglePasswordVisibility() {

    const password =
        document.getElementById("password");

    const button =
        document.getElementById("togglePassword");

    if (password.type === "password") {

        password.type = "text";
        button.innerText = "🙈";

    } else {

        password.type = "password";
        button.innerText = "👁️";
    }
}