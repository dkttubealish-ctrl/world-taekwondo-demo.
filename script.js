
"use strict";

/* =========================================
   ITF TAEKWONDO MANAGEMENT SYSTEM
   Main JavaScript File
   Version 1.0
========================================= */


/* =========================================
   1. APPLICATION CONFIGURATION
========================================= */

const ITF_APP = {
    name: "ITF Taekwondo Management System",
    version: "1.0",
    storageKeys: {
        students: "itf_students",
        payments: "itf_payments",
        attendance: "itf_attendance"
    }
};


/* =========================================
   2. DATABASE - LOCAL STORAGE
========================================= */

function loadData(key) {
    try {
        const data = localStorage.getItem(key);
        const parsed = data ? JSON.parse(data) : [];

        return Array.isArray(parsed) ? parsed : [];

    } catch (error) {
        console.error("Data loading error:", error);
        return [];
    }
}


function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;

    } catch (error) {
        console.error("Data saving error:", error);
        showMessage("Unable to save data. Check browser storage.");
        return false;
    }
}


/* APPLICATION DATA */

let students = loadData(ITF_APP.storageKeys.students);

let payments = loadData(ITF_APP.storageKeys.payments);

let attendance = loadData(ITF_APP.storageKeys.attendance);


/* =========================================
   3. HELPER FUNCTIONS
========================================= */

function getElement(id) {
    return document.getElementById(id);
}


function formatMoney(amount) {
    return Number(amount).toLocaleString("en-US") + " ETB";
}


function getToday() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function showMessage(message, type = "success") {

    let toast = getElement("itfToast");

    if (!toast) {
        toast = document.createElement("div");

        toast.id = "itfToast";

        toast.style.position = "fixed";
        toast.style.bottom = "25px";
        toast.style.right = "20px";
        toast.style.zIndex = "2000";
        toast.style.padding = "14px 20px";
        toast.style.borderRadius = "8px";
        toast.style.color = "#ffffff";
        toast.style.fontSize = "14px";
        toast.style.maxWidth = "90%";
        toast.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";

        document.body.appendChild(toast);
    }

    toast.style.background =
        type === "error" ? "#c62828" : "#16864b";

    toast.textContent = message;

    clearTimeout(showMessage.timer);

    showMessage.timer = setTimeout(() => {
        toast.remove();
    }, 3500);
}


/* =========================================
   4. SIDEBAR NAVIGATION
========================================= */

function initializeNavigation() {

    const sidebar = getElement("sidebar");
    const menuToggle = getElement("menuToggle");

    const navLinks = document.querySelectorAll(".nav-link");

    const sections = document.querySelectorAll(".page-section");


    function openSection(sectionId) {

        const target = getElement(sectionId);

        if (!target || !target.classList.contains("page-section")) {
            return;
        }

        sections.forEach(section => {
            section.hidden = section.id !== sectionId;
        });

        navLinks.forEach(link => {

            const active =
                link.getAttribute("href") === "#" + sectionId;

            link.classList.toggle("active", active);

        });

        if (sidebar) {
            sidebar.classList.remove("open");
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    navLinks.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            const sectionId =
                link.getAttribute("href").substring(1);

            openSection(sectionId);

            history.replaceState(null, "", "#" + sectionId);

        });

    });


    if (menuToggle && sidebar) {

        menuToggle.addEventListener("click", () => {

            sidebar.classList.toggle("open");

        });

    }


    document.addEventListener("click", event => {

        if (
            sidebar &&
            menuToggle &&
            window.innerWidth <= 768 &&
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }

    });


    const initialSection =
        window.location.hash.substring(1);

    if (initialSection && getElement(initialSection)) {

        openSection(initialSection);

    } else {

        openSection("dashboard");

    }

}


/* =========================================
   5. AUTOMATIC STUDENT ID
========================================= */

function generateStudentID() {

    const year = new Date().getFullYear();

    let highestNumber = 0;

    students.forEach(student => {

        const match = student.id.match(/^ITF-\d{4}-(\d+)$/);

        if (match) {

            highestNumber = Math.max(
                highestNumber,
                Number(match[1])
            );

        }

    });

    const nextNumber =
        String(highestNumber + 1).padStart(4, "0");

    return `ITF-${year}-${nextNumber}`;

}


/* =========================================
   6. STUDENT REGISTRATION
========================================= */

function initializeRegistration() {

    const form = getElement("registrationForm");

    if (!form) return;


    form.addEventListener("submit", event => {

        event.preventDefault();


        const name = getElement("studentName").value.trim();

        const phone = getElement("studentPhone").value.trim();

        const email = getElement("studentEmail").value.trim();

        const age = Number(getElement("studentAge").value);

        const gender = getElement("studentGender").value;

        const belt = getElement("studentBelt").value;


        if (!name || !phone || !age || !gender || !belt) {

            showMessage("Please complete all required fields.", "error");

            return;

        }


        if (age < 4 || age > 100) {

            showMessage("Please enter a valid student age.", "error");

            return;

        }


        const duplicatePhone = students.some(student => {

            return student.phone === phone;

        });


        if (duplicatePhone) {

            showMessage(
                "This phone number is already registered.",
                "error"
            );

            return;

        }


        const student = {

            id: generateStudentID(),

            name: name,

            phone: phone,

            email: email,

            age: age,

            gender: gender,

            belt: belt,

            status: "Active",

            registrationDate: getToday()

        };


        students.push(student);


        if (!saveData(ITF_APP.storageKeys.students, students)) {

            students.pop();

            return;

        }


        form.reset();

        updateApplication();

        showMessage(
            `Student registered successfully! ID: ${student.id}`
        );

        console.log("New student:", student);

    });

}


/* =========================================
   7. DISPLAY STUDENTS
========================================= */

function displayStudents() {

    const tableBody = getElement("studentTableBody");

    if (!tableBody) return;


    tableBody.replaceChildren();


    if (students.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 5;

        cell.textContent = "No students registered yet.";

        row.appendChild(cell);

        tableBody.appendChild(row);

        return;

    }


    students.forEach(student => {

        const row = document.createElement("tr");


        const values = [

            student.id,

            student.name,

            student.phone,

            student.belt,

            student.status

        ];


        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });


        tableBody.appendChild(row);

    });

}


/* =========================================
   8. PAYMENT MANAGEMENT
========================================= */

function initializePayments() {

    const form = getElement("paymentForm");

    if (!form) return;


    form.addEventListener("submit", event => {

        event.preventDefault();


        const studentID =
            getElement("paymentStudent").value.trim();

        const type =
            getElement("paymentType").value;

        const amount =
            Number(getElement("paymentAmount").value);


        const student = students.find(item => {

            return item.id.toLowerCase() === studentID.toLowerCase();

        });


        if (!student) {

            showMessage("Student ID does not exist.", "error");

            return;

        }


        if (!Number.isFinite(amount) || amount <= 0) {

            showMessage("Enter a valid payment amount.", "error");

            return;

        }


        const payment = {

            id: "PAY-" + Date.now(),

            studentID: student.id,

            studentName: student.name,

            type: type,

            amount: amount,

            date: getToday(),

            status: "Paid"

        };


        payments.push(payment);


        if (!saveData(ITF_APP.storageKeys.payments, payments)) {

            payments.pop();

            return;

        }


        form.reset();

        updateApplication();

        showMessage("Payment recorded successfully.");

        console.log("Payment:", payment);

    });

}


/* =========================================
   9. PAYMENT HISTORY
========================================= */

function displayPayments() {

    const section = getElement("payments");

    if (!section) return;


    let container = getElement("paymentHistory");

    if (!container) {

        container = document.createElement("div");

        container.id = "paymentHistory";

        container.className = "content-card";

        section.appendChild(container);

    }


    container.replaceChildren();


    const heading = document.createElement("h2");

    heading.textContent = "Payment History";

    container.appendChild(heading);


    const table = document.createElement("table");

    const headers = [
        "Payment ID",
        "Student",
        "Payment Type",
        "Amount",
        "Date"
    ];


    const thead = document.createElement("thead");

    const headerRow = document.createElement("tr");


    headers.forEach(header => {

        const th = document.createElement("th");

        th.textContent = header;

        headerRow.appendChild(th);

    });


    thead.appendChild(headerRow);

    table.appendChild(thead);


    const tbody = document.createElement("tbody");


    if (payments.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 5;

        cell.textContent = "No payment records available.";

        row.appendChild(cell);

        tbody.appendChild(row);

    } else {

        [...payments].reverse().forEach(payment => {

            const row = document.createElement("tr");

            const values = [
                payment.id,
                payment.studentName,
                payment.type,
                formatMoney(payment.amount),
                payment.date
            ];

            values.forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

            tbody.appendChild(row);

        });

    }


    table.appendChild(tbody);

    const tableContainer = document.createElement("div");

    tableContainer.className = "table-container";

    tableContainer.appendChild(table);

    container.appendChild(tableContainer);

}


/* =========================================
   10. ATTENDANCE MANAGEMENT
========================================= */

function initializeAttendance() {

    const form = getElement("attendanceForm");

    if (!form) return;


    const dateInput = getElement("attendanceDate");

    if (dateInput && !dateInput.value) {

        dateInput.value = getToday();

    }


    form.addEventListener("submit", event => {

        event.preventDefault();


        const studentID =
            getElement("attendanceStudent").value.trim();

        const date =
            getElement("attendanceDate").value;

        const status =
            getElement("attendanceStatus").value;


        const student = students.find(item => {

            return item.id.toLowerCase() === studentID.toLowerCase();

        });


        if (!student) {

            showMessage("Student ID does not exist.", "error");

            return;

        }


        if (!date) {

            showMessage("Please select a training date.", "error");

            return;

        }


        if (date > getToday()) {

            showMessage(
                "Attendance date cannot be in the future.",
                "error"
            );

            return;

        }


        const existingRecord = attendance.find(record => {

            return (
                record.studentID === student.id &&
                record.date === date
            );

        });


        if (existingRecord) {

            existingRecord.status = status;

            existingRecord.updatedAt = new Date().toISOString();

        } else {

            attendance.push({

                id: "ATT-" + Date.now(),

                studentID: student.id,

                studentName: student.name,

                date: date,

                status: status

            });

        }


        if (!saveData(ITF_APP.storageKeys.attendance, attendance)) {

            return;

        }


        form.reset();

        if (dateInput) dateInput.value = getToday();

        updateApplication();

        showMessage("Attendance saved successfully.");

    });

}


/* =========================================
   11. ATTENDANCE HISTORY
========================================= */

function displayAttendance() {

    const section = getElement("attendance");

    if (!section) return;


    let container = getElement("attendanceHistory");

    if (!container) {

        container = document.createElement("div");

        container.id = "attendanceHistory";

        container.className = "content-card";

        section.appendChild(container);

    }


    container.replaceChildren();


    const heading = document.createElement("h2");

    heading.textContent = "Attendance History";

    container.appendChild(heading);


    const table = document.createElement("table");

    const headers = [
        "Student ID",
        "Student Name",
        "Date",
        "Status"
    ];


    const thead = document.createElement("thead");

    const headerRow = document.createElement("tr");


    headers.forEach(header => {

        const th = document.createElement("th");

        th.textContent = header;

        headerRow.appendChild(th);

    });


    thead.appendChild(headerRow);

    table.appendChild(thead);


    const tbody = document.createElement("tbody");


    if (attendance.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 4;

        cell.textContent = "No attendance records available.";

        row.appendChild(cell);

        tbody.appendChild(row);

    } else {

        [...attendance].reverse().forEach(record => {

            const row = document.createElement("tr");

            const values = [
                record.studentID,
                record.studentName,
                record.date,
                record.status
            ];


            values.forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });


            tbody.appendChild(row);

        });

    }


    table.appendChild(tbody);


    const tableContainer = document.createElement("div");

    tableContainer.className = "table-container";

    tableContainer.appendChild(table);

    container.appendChild(tableContainer);

}


/* =========================================
   12. DASHBOARD STATISTICS
========================================= */

function updateDashboard() {

    const totalStudents = getElement("totalStudents");

    const presentStudents = getElement("presentStudents");

    const totalPayments = getElement("totalPayments");

    const blackBelts = getElement("blackBelts");


    if (totalStudents) {

        totalStudents.textContent = students.length;

    }


    const today = getToday();


    const presentToday = attendance.filter(record => {

        return record.date === today &&
               record.status === "Present";

    });


    if (presentStudents) {

        presentStudents.textContent = presentToday.length;

    }


    const totalAmount = payments.reduce((total, payment) => {

        return total + Number(payment.amount);

    }, 0);


    if (totalPayments) {

        totalPayments.textContent = formatMoney(totalAmount);

    }


    const blackBeltCount = students.filter(student => {

        return student.belt === "Black Belt";

    }).length;


    if (blackBelts) {

        blackBelts.textContent = blackBeltCount;

    }

}


/* =========================================
   13. UPDATE APPLICATION
========================================= */

function updateApplication() {

    displayStudents();

    displayPayments();

    displayAttendance();

    updateDashboard();

}


/* =========================================
   14. APPLICATION INITIALIZATION
========================================= */

function initializeApplication() {

    console.log(
        ITF_APP.name + " - Version " + ITF_APP.version
    );


    initializeNavigation();

    initializeRegistration();

    initializePayments();

    initializeAttendance();


    updateApplication();


    console.log("ITF application initialized successfully.");

}


/* =========================================
   15. START APPLICATION
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    initializeApplication
);
