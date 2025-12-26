let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents(data = students) {
    const tableBody = document.querySelector("#studentTable tbody");
    tableBody.innerHTML = "";

    data.forEach((student, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.regno}</td>
                <td>${student.dept}</td>
                <td>${student.year}</td>
                <td>${student.marks}</td>
                <td>
                    <button class="btn-edit" onclick="editStudent(${index})">Edit</button>
                    <button class="btn-delete" onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function addStudent() {
    const name = document.getElementById("name").value;
    const regno = document.getElementById("regno").value;
    const dept = document.getElementById("dept").value;
    const year = document.getElementById("year").value;
    const marks = document.getElementById("marks").value;

    const editIndex = document.getElementById("editIndex").value;

    if (!name || !regno || !dept || !year || !marks) {
        alert("Please fill all fields!");
        return;
    }

    const student = { name, regno, dept, year, marks };

    if (editIndex === "") {
        students.push(student);
    } else {
        students[editIndex] = student;
        document.getElementById("editIndex").value = "";
    }

    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
    clearForm();
}

function editStudent(index) {
    const student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("regno").value = student.regno;
    document.getElementById("dept").value = student.dept;
    document.getElementById("year").value = student.year;
    document.getElementById("marks").value = student.marks;

    document.getElementById("editIndex").value = index;
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this record?")) {
        students.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(students));
        displayStudents();
    }
}

function searchStudent() {
    const keyword = document.getElementById("search").value.toLowerCase();

    const filtered = students.filter(s =>
        s.name.toLowerCase().includes(keyword) ||
        s.regno.toLowerCase().includes(keyword)
    );

    displayStudents(filtered);
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("regno").value = "";
    document.getElementById("dept").value = "";
    document.getElementById("year").value = "";
    document.getElementById("marks").value = "";
}

displayStudents();
