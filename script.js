// Sample demo data
const students = [
    { name: 'John Doe' },
    { name: 'Jane Smith' },
    { name: 'Alice Johnson' },
    { name: 'Bob Brown' }
];

const courses = [
    { name: 'Mathematics 101' },
    { name: 'Introduction to Programming' },
    { name: 'History of Art' }
];

const forumPosts = [
    { question: 'What is the best way to study for exams?' },
    { question: 'Can anyone recommend good resources for learning JavaScript?' }
];

// Open modal function
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

// Close modal function
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Show specific section
function showSection(sectionId) {
    const sections = ['dashboard', 'searchStudents', 'courseManagement', 'assignmentSubmission', 'discussionForum', 'subscriptionPlans'];
    sections.forEach(section => {
        document.getElementById(section).style.display = section === sectionId ? 'block' : 'none';
    });
}

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    // Logic for login (not implemented)
    alert('Login functionality not implemented.');
    closeModal('loginModal');
}

// Handle registration form submission
function handleRegister(event) {
    event.preventDefault();
    // Logic for registration (not implemented)
    alert('Registration functionality not implemented.');
    closeModal('registerModal');
}

// Search students function
function searchStudents(name) {
    const tableBody = document.getElementById('studentTable').getElementsByTagName('tbody')[0];
    tableBody.innerHTML = ''; // Clear previous results

    const filteredStudents = students.filter(student => student.name.toLowerCase().includes(name.toLowerCase()));

    filteredStudents.forEach(student => {
        const row = tableBody.insertRow();
        const cell1 = row.insertCell(0);
        const cell2 = row.insertCell(1);
        cell1.innerHTML = student.name;
        cell2.innerHTML = `<button class="btn btn-primary" onclick="addStudent('${student.name}')">Add</button>`;
    });
}

// Add student function
function addStudent(name) {
    alert(`${name} has been added.`);
}

// Create course function
function createCourse() {
    const courseName = document.getElementById('courseName').value;
    if (courseName) {
        courses.push({ name: courseName });
        populateCourses();
        alert(`Course "${courseName}" created.`);
        closeModal('createCourseModal');
    } else {
        alert('Please enter a course name.');
    }
}

// Populate courses in the course management section
function populateCourses() {
    const courseTableBody = document.getElementById('courseTable').getElementsByTagName('tbody')[0];
    courseTableBody.innerHTML = ''; // Clear previous courses

    courses.forEach(course => {
        const row = courseTableBody.insertRow();
        const cell1 = row.insertCell(0);
        const cell2 = row.insertCell(1);
        cell1.innerHTML = course.name;
        cell2.innerHTML = `<button class="btn btn-primary" onclick="deleteCourse('${course.name}')">Delete</button>`;
    });
}

// Delete course function
function deleteCourse(courseName) {
    const index = courses.findIndex(course => course.name === courseName);
    if (index > -1) {
        courses.splice(index, 1);
        populateCourses();
        alert(`Course "${courseName}" deleted.`);
    }
}

// Submit assignment function
function submitAssignment() {
    // Logic to submit an assignment (not implemented)
    alert('Assignment submitted.');
}

// Filter forum posts function
function filterForum(query) {
    const filteredPosts = forumPosts.filter(post => post.question.toLowerCase().includes(query.toLowerCase()));
    populateForumPosts(filteredPosts);
}

// Populate forum posts
function populateForumPosts(filteredPosts) {
    const forumContainer = document.getElementById('forumPosts');
    forumContainer.innerHTML = ''; // Clear previous posts
    filteredPosts.forEach(post => {
        const postDiv = document.createElement('div');
        postDiv.textContent = post.question;
        forumContainer.appendChild(postDiv);
    });
}

// Subscribe function
function subscribe(planName) {
    alert(`You have subscribed to the ${planName}. Thank you!`);
}

// Call populateCourses and populateForumPosts on page load
window.onload = function() {
    populateCourses();
    populateForumPosts(forumPosts);
};
