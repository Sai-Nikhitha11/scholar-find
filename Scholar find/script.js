let scholarships = [
    {
        id: 1,
        title: "National Merit Scholarship",
        amount: "₹50,000",
        marks: 85,
        income: 500000,
        category: "Merit",
        course: "Any",
        deadline: "2027-03-31",
        description: "Financial support for academically excellent students."
    },
    {
        id: 2,
        title: "Post Matric Scholarship",
        amount: "₹25,000",
        marks: 50,
        income: 250000,
        category: "Government",
        course: "Any",
        deadline: "2027-02-28",
        description: "Financial assistance for eligible students pursuing higher education."
    },
    {
        id: 3,
        title: "Pragati Scholarship",
        amount: "₹50,000",
        marks: 60,
        income: 800000,
        category: "Government",
        course: "B.Tech",
        deadline: "2027-01-31",
        description: "Scholarship support for eligible girl students pursuing technical education."
    },
    {
        id: 4,
        title: "Need Based Scholarship",
        amount: "₹30,000",
        marks: 50,
        income: 300000,
        category: "Need",
        course: "Any",
        deadline: "2027-04-15",
        description: "Financial assistance for students from low-income families."
    },
    {
        id: 5,
        title: "Engineering Excellence Award",
        amount: "₹40,000",
        marks: 90,
        income: 1000000,
        category: "Merit",
        course: "B.Tech",
        deadline: "2027-05-30",
        description: "Reward for excellent academic performance in engineering."
    },
    {
        id: 6,
        title: "Science Education Scholarship",
        amount: "₹20,000",
        marks: 70,
        income: 500000,
        category: "Merit",
        course: "B.Sc",
        deadline: "2027-06-30",
        description: "Support for students pursuing science education."
    }
];

let currentUser = JSON.parse(localStorage.getItem("scholarUser")) || null;

let applications = JSON.parse(localStorage.getItem("scholarApplications")) || [];

let selectedScholarship = null;

function saveData() {
    localStorage.setItem("scholarApplications", JSON.stringify(applications));
}

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    if (pageId === "scholarships") displayScholarships();
    if (pageId === "dashboard") loadDashboard();
    if (pageId === "applications") displayApplications();
    if (pageId === "profile") displayProfile();

    window.scrollTo(0, 0);
}

// REGISTER
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let user = {
        name: document.getElementById("regName").value,
        email: document.getElementById("regEmail").value,
        password: document.getElementById("regPassword").value,
        college: document.getElementById("regCollege").value,
        course: document.getElementById("regCourse").value,
        marks: Number(document.getElementById("regMarks").value),
        income: Number(document.getElementById("regIncome").value)
    };

    localStorage.setItem("scholarUser", JSON.stringify(user));
    currentUser = user;

    alert("Registration Successful!");

    this.reset();
    showPage("dashboard");
});

// LOGIN
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let user = JSON.parse(localStorage.getItem("scholarUser"));

    if (user && user.email === email && user.password === password) {
        currentUser = user;
        alert("Login Successful!");
        this.reset();
        showPage("dashboard");
    } else {
        alert("Invalid email or password. Please register first.");
    }
});

// LOGOUT
function logout() {
    currentUser = null;
    showPage("home");
    alert("You have logged out.");
}

// DISPLAY SCHOLARSHIPS
function displayScholarships() {
    let search = document.getElementById("searchInput").value.toLowerCase();
    let category = document.getElementById("categoryFilter").value;
    let course = document.getElementById("courseFilter").value;

    let filtered = scholarships.filter(s => {
        return s.title.toLowerCase().includes(search) &&
        (category === "all" || s.category === category) &&
        (course === "all" || s.course === course || s.course === "Any");
    });

    let container = document.getElementById("scholarshipList");

    container.innerHTML = "";

    if (filtered.length === 0) {
        container.innerHTML = "<p>No matching scholarships found.</p>";
        return;
    }

    filtered.forEach(s => {
        container.innerHTML += scholarshipCard(s);
    });
}

function scholarshipCard(s) {
    return `
        <div class="scholarship-card">
            <h3>${s.title}</h3>
            <p>💰 Amount: ${s.amount}</p>
            <p>📚 Course: ${s.course}</p>
            <p>📊 Minimum Marks: ${s.marks}%</p>
            <p>📅 Deadline: ${s.deadline}</p>
            <button onclick="viewDetails(${s.id})">View Details</button>
        </div>
    `;
}

// SCHOLARSHIP DETAILS
function viewDetails(id) {
    selectedScholarship = scholarships.find(s => s.id === id);

    document.getElementById("detailTitle").innerText = selectedScholarship.title;
    document.getElementById("detailAmount").innerText = "Award: " + selectedScholarship.amount;
    document.getElementById("detailDescription").innerText = selectedScholarship.description;
    document.getElementById("detailEligibility").innerText =
        "Minimum Marks: " + selectedScholarship.marks + "% | Maximum Family Income: ₹" + selectedScholarship.income;
    document.getElementById("detailDeadline").innerText = "Last Date: " + selectedScholarship.deadline;

    document.getElementById("applyButton").onclick = applyScholarship;

    showPage("details");
}

// APPLY
function applyScholarship() {
    if (!currentUser) {
        alert("Please login before applying.");
        showPage("login");
        return;
    }

    let exists = applications.some(a =>
        a.email === currentUser.email &&
        a.scholarshipId === selectedScholarship.id
    );

    if (exists) {
        alert("You have already applied for this scholarship.");
        return;
    }

    applications.push({
        email: currentUser.email,
        scholarshipId: selectedScholarship.id,
        title: selectedScholarship.title,
        amount: selectedScholarship.amount,
        status: "Submitted"
    });

    saveData();

    alert("Application submitted successfully!");
    showPage("applications");
}

// ELIGIBILITY CHECK
function checkEligibility() {
    let marks = Number(document.getElementById("checkMarks").value);
    let income = Number(document.getElementById("checkIncome").value);
    let course = document.getElementById("checkCourse").value;

    let result = document.getElementById("eligibilityResult");

    if (marks < 0 || marks > 100 || income < 0 || !course) {
        result.innerHTML = "<p>Please enter valid details.</p>";
        return;
    }

    let eligible = scholarships.filter(s =>
        marks >= s.marks &&
        income <= s.income &&
        (s.course === "Any" || s.course === course)
    );

    if (eligible.length > 0) {
        result.innerHTML = "<h3>🎉 Matching Scholarships Found!</h3>" +
            eligible.map(s => `
                <div class="application-item">
                    <h3>${s.title}</h3>
                    <p>Amount: ${s.amount}</p>
                    <p>Minimum Marks: ${s.marks}%</p>
                    <button onclick="viewDetails(${s.id})">View Details</button>
                </div>
            `).join("");
    } else {
        result.innerHTML = "<h3>No matching scholarships found.</h3><p>Try checking other scholarship opportunities.</p>";
    }
}

// DASHBOARD
function loadDashboard() {
    if (!currentUser) {
        showPage("login");
        return;
    }

    document.getElementById("welcomeText").innerText =
        "Welcome, " + currentUser.name + "!";

    document.getElementById("totalScholarships").innerText = scholarships.length;

    let userApps = applications.filter(a => a.email === currentUser.email);

    document.getElementById("appliedCount").innerText = userApps.length;

    let eligible = scholarships.filter(s =>
        currentUser.marks >= s.marks &&
        currentUser.income <= s.income &&
        (s.course === "Any" || s.course === currentUser.course)
    );

    document.getElementById("eligibleCount").innerText = eligible.length;

    document.getElementById("recommendedList").innerHTML =
        eligible.slice(0, 3).map(s => scholarshipCard(s)).join("");
}

// APPLICATION TRACKER
function displayApplications() {
    let container = document.getElementById("applicationList");

    if (!currentUser) {
        showPage("login");
        return;
    }

    let userApps = applications.filter(a => a.email === currentUser.email);

    if (userApps.length === 0) {
        container.innerHTML = "<p>You have not applied for any scholarships yet.</p>";
        return;
    }

    container.innerHTML = userApps.map(a => `
        <div class="application-item">
            <h3>${a.title}</h3>
            <p>Amount: ${a.amount}</p>
            <p>Application Status: <span class="status">${a.status}</span></p>
        </div>
    `).join("");
}

// PROFILE
function displayProfile() {
    if (!currentUser) {
        showPage("login");
        return;
    }

    document.getElementById("profileDetails").innerHTML = `
        <p><b>Name:</b> ${currentUser.name}</p>
        <p><b>Email:</b> ${currentUser.email}</p>
        <p><b>College:</b> ${currentUser.college}</p>
        <p><b>Course:</b> ${currentUser.course}</p>
        <p><b>Marks:</b> ${currentUser.marks}%</p>
        <p><b>Annual Income:</b> ₹${currentUser.income}</p>
    `;
}

// ADMIN ADD SCHOLARSHIP
document.getElementById("adminForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let newScholarship = {
        id: Date.now(),
        title: document.getElementById("adminTitle").value,
        amount: document.getElementById("adminAmount").value,
        marks: Number(document.getElementById("adminMarks").value),
        income: Number(document.getElementById("adminIncome").value),
        deadline: document.getElementById("adminDeadline").value,
        category: document.getElementById("adminCategory").value,
        course: document.getElementById("adminCourse").value,
        description: document.getElementById("adminDescription").value
    };

    scholarships.push(newScholarship);

    alert("New scholarship added successfully!");

    this.reset();
    showPage("scholarships");
});

document.getElementById("totalScholarships").innerText = scholarships.length;