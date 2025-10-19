// Simulated API JSON Data (In real system, this would come from backend server)
var courseData = [
    { courseName: "Web Development", role: "Instructor" },
    { courseName: "Data Structures", role: "Observer" }, // Observer/Auditor concept implemented here
    { courseName: "Software Engineering", role: "Intern Assistant" }
];

// Function to display courses dynamically
function loadCourses() {
    var container = document.getElementById("courseList");
    courseData.forEach(function(course) {
        var div = document.createElement("div");
        div.innerHTML = `<strong>${course.courseName}</strong> - <em>${course.role}</em>`;
        div.style.padding = "8px";
        div.style.borderBottom = "1px solid #ddd";
        container.appendChild(div);
    });
}

// Trigger on page load
window.onload = loadCourses;