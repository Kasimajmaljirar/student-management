document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "login.html"; // Redirect to login if no token
    }

    // ------register form functionality-------//

    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", async function (event) {
            event.preventDefault();
            const username = document.getElementById("username").value;
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;
            const repeatPassword = document.getElementById("repeatPassword").value;
            const errorElement = document.getElementById("registerError");

            if (password !== repeatPassword) {
                return errorElement.textContent = "Passwords do not match";
            }

            try {
                const response = await fetch("http://localhost:5000/sms/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, email, password })
                });
                console.log("respone:", response);
                const data = await response.json();
                console.log("data:", data);
                if (response.ok) {
                    errorElement.textContent = "Please login!";
                }
                else {
                    errorElement.textContent = data.message;
                }
            } catch (err) {
                errorElement.textContent = "Error connecting to server";
            }

        })
    }

    // --------login form functionality-------//

    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", async function (event) {
            event.preventDefault();
            const email = document.getElementById("loginEmail").value;
            const password = document.getElementById("loginPassword").value;
            const errorElement = document.getElementById("loginError");

            try {
                const response = await fetch("http://localhost:5000/sms/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password })
                });
                console.log("login response", response);

                const data = await response.json();
                console.log("login data:", data);
                if (response.ok) {

                    localStorage.setItem("token", data.token);
                    window.location.href = "dashboard.html"
                }
                else {
                    errorElement.textContent = data.message;
                }

            } catch (err) {
                errorElement.textContent = "An error occurred. Please try again.";
            }
        });
    }
    // ----logout functionality----//
    
    const logoutLink = document.getElementById("registerLink");
    if (logoutLink) {
        logoutLink.addEventListener("click", function () {
            localStorage.removeItem("token"); // Remove token
            window.location.href = "login.html"; // Redirect to login
        });
    }

    // Protect routes

    const token = localStorage.getItem("token");
    const protectedPages = ["dashboard.html", "attendance.html", "result.html"]; // Add all protected pages here

    // Get the current page name (e.g., "result.html")
    const currentPage = window.location.pathname.split("/").pop();

    // Check if the current page is a protected page
    if (protectedPages.includes(currentPage)) {
        if (!token) {
            // Redirect to login if no token is found
            window.location.href = "login.html";
        } else {
            // Optionally, validate the token with the backend
            validateToken(token).then(isValid => {
                if (!isValid) {
                    localStorage.removeItem("token"); // Remove invalid token
                    window.location.href = "login.html";
                }
            });
        }
    }
        async function validateToken(token) {
            try {
                const response = await fetch("http://localhost:5000/sms/dashboard", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ token }),
                });
                const data = await response.json();
                return data.isValid;
            } catch (err) {
                console.error("Error validating token:", err);
                return false;
            }
        }


    async function checkStudentData() {
        const response = await fetch("http://localhost:5000/sms/students");
        const students = await response.json();

        const dashboardSection = document.getElementById("dashboard");
        const attendanceSection = document.getElementById("attendence");
        const resultSection = document.getElementById("result");


        if (students.length > 0) {
            dashboardSection.style.display = "block";
            attendanceSection.style.display = "block";
            resultSection.style.display = "block";
        } else {
            dashboardSection.style.display = "none";
            attendanceSection.style.display = "none";
            resultSection.style.display = "none";
        }
    }
    document.addEventListener("DOMContentLoaded", checkStudentData);


    // --------dashboard add,edit,delete functionality----//

    const addBtn = document.getElementById("add-btn");
    const popupOverlay = document.querySelector(".popup-overlay");
    const cancelPopup = document.getElementById("cancel-popup");
    const studentForm = document.getElementById("student-form");
    const dashboardTable = document.getElementById("student-table-body");
    let isEdit = false;
    let studentID = null;
    if (addBtn && popupOverlay && cancelPopup) {

        addBtn.addEventListener("click", function () {
            popupOverlay.style.display = "flex";
        });

        cancelPopup.addEventListener("click", function () {
            popupOverlay.style.display = "none";
        });
    }

    if (studentForm) {
        studentForm.addEventListener("submit", async function (event) {
            event.preventDefault();
            const studentData = {
                regno: document.getElementById("regno").value,
                name: document.getElementById("studentName").value,
                email: document.getElementById("emailid").value,
                phone: document.getElementById("phonenumber").value,
                department: document.getElementById("department").value,
                batch: document.getElementById("batch").value,

            };

            try {
                let response;
                if (isEdit) {
                    response = await fetch(`http://localhost:5000/sms/students/${studentID}`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(studentData),
                    });
                } else {
                    response = await fetch("http://localhost:5000/sms/students", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(studentData),
                    });
                }
                console.log("respone:", response);
                const data = await response.json();
                console.log(data);

                if (response.ok) {
                    popupOverlay.style.display = "none";
                    fetchStudents();
                    studentForm.reset();
                }
                else {
                    alert(data.message);
                }
            }

            catch (err) {
                console.error("Error:", err);

            }
        });
    }
    async function fetchStudents() {
        const dashboardSection = document.getElementById("dashboard");
        const dashboardTableBody = document.getElementById("student-table-body");
        try {
            const respone = await fetch("http://localhost:5000/sms/students");
            const students = await respone.json();
            dashboardTableBody.innerHTML = "";
            students.forEach((student) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                   <td>${student.regno}</td>
                   <td>${student.name}</td>
                   <td>${student.email}</td>
                   <td>${student.phone}</td>
                   <td>${student.department}</td>
                   <td>${student.batch}</td>
                   <td>
                     <button class="edit-btn" onclick="editStudent('${student._id}')">Edit</button>
                     <button class="delete-btn" onclick="deleteStudent('${student._id}')">Delete</button>  
                   </td>
               `;
                dashboardTableBody.appendChild(row);
                dashboardSection.style.display = "block";
            });
        } catch (err) {
            console.error("Error fetching students:", err);
        }

    }

    window.editStudent = async function (id) {
        try {
            const respone = await fetch(`http://localhost:5000/sms/students/${id}`);
            const student = await respone.json();

            document.getElementById("regno").value = student.regno;
            document.getElementById("studentName").value = student.name;
            document.getElementById("emailid").value = student.email;
            document.getElementById("phonenumber").value = student.phone;
            document.getElementById("department").value = student.department;
            document.getElementById("batch").value = student.batch;
            isEdit = true;
            studentID = id;
            popupOverlay.style.display = "flex";
        } catch (err) {
            console.error("Error fetching student:", err);
        }
    }
    window.deleteStudent = async function (id) {
        try {
            const response = await fetch(`http://localhost:5000/sms/students/${id}`, {
                method: "DELETE",
            });
            const data = await response.json();
            if (response.ok) {
                fetchStudents();
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error("Error deleting student:", err);
        }
    };
    if (dashboardTable) {
        fetchStudents();

    }

    // --------attendence page functionality----//

    const attendenceTableBody = document.querySelector(".attendence-table tbody");
    const attendenceTable = document.querySelector(".attendence-table");
    const attendanceSection = document.getElementById("attendence");
    if (attendenceTableBody) {
        fetchAttendenceData();
    }

    async function fetchAttendenceData() {
        try {
            const respone = await fetch("http://localhost:5000/sms/attendance");
            const students = await respone.json();
            console.log(students);

            attendenceTableBody.innerHTML = "";

            students.forEach((student) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                <td>${student.regno}</td>
                <td>${student.name}</td>
                <td>${student.department}</td>
                <td>${student.batch}</td>
                <td><input type="radio" name="status-${student.regno}" value="Present"></td>
                <td><input type="radio" name="status-${student.regno}" value="Absent"></td>
                    `;
                attendenceTableBody.appendChild(row);
            })
            attendenceTable.style.display = "block";
        } catch (err) {
            console.error("Error fetching attendance students:", err);
        }
    }
    // --------attendence detail sent to db-----//
    const saveBtn = document.getElementById("save-btn");
    if (saveBtn) {
        saveBtn.addEventListener("click", async function (event) {
            event.preventDefault();
            const rows = document.querySelectorAll(".attendence-table tbody tr");
            console.log(rows);

            let attendanceData = [];
            rows.forEach((row) => {
                const regno = row.children[0].textContent;
                const name = row.children[1].textContent;
                const department = row.children[2].textContent;
                const batch = row.children[3].textContent;
                const presentRadio = row.querySelector('input[value="Present"]');
                const absentRadio = row.querySelector('input[value="Absent"]');
                let status = "Absent";
                if (presentRadio.checked) {
                    status = "Present"
                }
                attendanceData.push({ regno, name, department, batch, status });
            })
            console.log(attendanceData);

            try {
                const response = await fetch("http://localhost:5000/sms/save-attendance", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(attendanceData),
                });

                const data = await response.json();
                if (response.ok) {
                    alert("Attendance saved successfully!");
                    displayAttendanceRecords();
                } else {
                    alert(data.message);
                }
            } catch (err) {
                console.error("Error:", err);
                alert("An error occurred. Please try again.");
            }
        })
    }
    // -----fetch and display attendance detail----//
    async function displayAttendanceRecords() {
        try {
            const response = await fetch("http://localhost:5000/sms/attendance-records");
            const records = await response.json();
            const tableBody = document.querySelector(".attendence-display tbody");
            tableBody.innerHTML = "";

            records.forEach((record) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                <td>${record.regno}</td>
                <td>${record.name}</td>
                <td>${record.department}</td>
                <td>${record.batch}</td>
                <td>${record.status}</td>
                `;
                tableBody.appendChild(row);
            })
            document.querySelector(".attendence-display").style.display = "block";
            document.querySelector('.attendence-table').style.display = "none"
        } catch (err) {
            console.error("Error fetching records:", err);
        }
    }

    // result page functionality//

    const addResult = document.getElementById("add-result");
    const resultForm = document.getElementById("result-form");
    const resultBody = document.querySelector("tbody");
    const errorElement = document.getElementById("formError");
    const studentSelect = document.getElementById("student-select");
    let isEditing = false;
    let resultID = null;

    async function fetchStudent() {
        try {
            const response = await fetch("http://localhost:5000/sms/students");
            const students = await response.json();
            console.log(students);

            studentSelect.innerHTML = '<option value="">Select a student</option>';
            students.forEach((student) => {
                const option = document.createElement("option");
                option.value = JSON.stringify({ regno: student.regno, name: student.name });
                option.textContent = `${student.name} (${student.regno})`;
                studentSelect.appendChild(option);
            });
        } catch (err) {
            console.error("Error fetching students:", err);
        }
    }
    studentSelect.addEventListener("change", function () {
        const selectedData = studentSelect.value;
        if (selectedData) {
            const { regno, name } = JSON.parse(selectedData);
            document.getElementById("regno").value = regno;
            document.getElementById("studentName").value = name;
            popupOverlay.style.display = "flex";
            isEditing = false;
            resultID = null;
        }
    });
    cancelPopup.addEventListener("click", function () {
        popupOverlay.style.display = "none";
    });
    fetchStudent();

    if (resultForm) {
        resultForm.addEventListener("submit", async function (event) {
            event.preventDefault();
            const regno = document.getElementById("regno").value.trim();
            const name = document.getElementById("studentName").value.trim();
            const tamil = parseInt(document.getElementById("tamil").value.trim());
            const english = parseInt(document.getElementById("english").value.trim());
            const maths = parseInt(document.getElementById("maths").value.trim());
            const science = parseInt(document.getElementById("science").value.trim());
            const social = parseInt(document.getElementById("social").value.trim());

            try {
                const response = await fetch(`http://localhost:5000/sms/check-student?regno=${regno}&name=${name}`);
                const data = await response.json();
                if (!response.ok) {
                    errorElement.textContent = "Student name and Register number not found in database!";
                    return;
                }
                const resultData = {
                    regno,
                    name,
                    tamil,
                    english,
                    maths,
                    science,
                    social,
                };
                let saveResponse;
                if (isEditing) {
                    saveResponse = await fetch(`http://localhost:5000/sms/results/${resultID}`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(resultData),
                    });
                }
                else {
                    saveResponse = await fetch("http://localhost:5000/sms/results", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(resultData),
                    });
                }
                const saveData = await saveResponse.json();
                if (saveResponse.ok) {
                    popupOverlay.style.display = "none";
                    fetchResult();
                    document.querySelector(".result-table").style.display = "block";
                    resultForm.reset();
                }
                else {
                    errorElement.textContent = saveData.message;
                }
            } catch (err) {
                console.error("Error:", err);
                errorElement.textContent = "Server error! Please try again.";
            }
        })
    }
    async function fetchResult() {
        try {
            const response = await fetch("http://localhost:5000/sms/results");
            const results = await response.json();
            resultBody.innerHTML = "";
            results.forEach((result) => {
                const total = result.tamil + result.english + result.maths + result.science + result.social;
                const isFail = [result.tamil, result.english, result.maths, result.science, result.social].some(mark => mark < 35);
                let grade = "-";
                if (!isFail) {
                    if (total > 450) grade = "A";
                    else if (total >= 400 && total <= 450) grade = "B";
                    else if (total >= 350 && total <= 400) grade = "C";
                }
                const row = document.createElement("tr");
                row.innerHTML = `
                <td>${result.regno}</td>
                <td>${result.name}</td>
                <td class="${result.tamil < 35 ? 'text-danger' : ''}">${result.tamil}</td>
                <td class="${result.english < 35 ? 'text-danger' : ''}">${result.english}</td>
                <td class="${result.maths < 35 ? 'text-danger' : ''}">${result.maths}</td>
                <td class="${result.science < 35 ? 'text-danger' : ''}">${result.science}</td>
                <td class="${result.social < 35 ? 'text-danger' : ''}">${result.social}</td>
                <td class="${isFail ? 'text-danger' : 'text-success'}">${isFail ? "Fail" : total}</td>
                <td class="${isFail ? 'text-danger' : 'text-success'}">${grade}</td>
                <td>
                    <button class="edit-btn" onclick="editResult('${result._id}')">Edit</button>
                    <button class="delete-btn" onclick="deleteResult('${result._id}')">Delete</button>
                </td>
                `;
                resultBody.appendChild(row);
            })
            document.querySelector(".result-table").style.display = "block";
        } catch (err) {
            console.error("Error fetching results:", err);
        }
    }

    window.editResult = async function (id) {
        console.log(id);

        try {
            const response = await fetch(`http://localhost:5000/sms/results/${id}`);
            const result = await response.json();
            document.getElementById("regno").value = result.regno;
            document.getElementById("studentName").value = result.name;
            document.getElementById("tamil").value = result.tamil;
            document.getElementById("english").value = result.english;
            document.getElementById("maths").value = result.maths;
            document.getElementById("science").value = result.science;
            document.getElementById("social").value = result.social;
            isEditing = true;
            resultID = id;
            popupOverlay.style.display = "flex";
        } catch (err) {
            console.error("Error fetching result:", err);
        }
    }
    window.deleteResult = async function (id) {
        try {
            const response = await fetch(`http://localhost:5000/sms/results/${id}`, {
                method: "DELETE",
            });
            if (response.ok) {
                fetchResult();
            } else {
                alert("Error deleting result");
            }
        } catch (err) {
            console.error("Error deleting result:", err);
        }

    };
    // if(resultBody && resultTable){
    fetchResult();
    // }


});


