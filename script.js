function goToAttendance() {
    window.location.href = "attendance.html";
}

let attendanceList = [];
let present = 0;
let absent = 0;

function addAttendance() {
    let name = document.getElementById("studentName").value;
    let status = document.getElementById("status").value;
    let error = document.getElementById("error");

    if (name === "" || status === "") {
        error.textContent = "Fadlan geli magaca iyo status-ka";
        return;
    }

    error.textContent = "";

    attendanceList.push({
        studentName: name,
        status: status
    });

    if (status === "Present") {
        present++;
    } else {
        absent++;
    }

    displayAttendance();

    document.getElementById("studentName").value = "";
    document.getElementById("status").value = "";
}

function displayAttendance() {
    let list = document.getElementById("list");
    if (!list) return;

    list.innerHTML = "";

    attendanceList.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.studentName + " - " + item.status;
        list.appendChild(li);
    });

    let p = document.getElementById("presentCount");
    let a = document.getElementById("absentCount");

    if (p) p.textContent = present;
    if (a) a.textContent = absent;
}

function signup() {
    let email = document.getElementById("signupEmail").value;
    let password = document.getElementById("signupPassword").value;
    let msg = document.getElementById("signupMsg");

    if (email === "" || password === "") {
        msg.textContent = "Fill all fields";
        return;
    }

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    msg.style.color = "green";
    msg.textContent = "Account created!";
}

function login() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;
    let msg = document.getElementById("loginMsg");

    let savedEmail = localStorage.getItem("userEmail");
    let savedPassword = localStorage.getItem("userPassword");

    if (email === savedEmail && password === savedPassword) {
        msg.style.color = "green";
        msg.textContent = "Login successful!";
    } else {
        msg.textContent = "Invalid email or password";
    }
}
