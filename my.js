class Student {
#name;
#grades;
#attendance;

constructor(name, grades, attendance) {
    if (!name.trim()) {
        throw new Error("يجب إدخال اسم الطالب");
    }

    this.#name = name;
    this.grades = grades;
    this.attendance = attendance;
}

set grades(value) {
    if (!Array.isArray(value) || value.length !== 3) {
        throw new Error("يجب إدخال درجات المواد الثلاث");
    }

    for (let grade of value) {
        if (grade === "" || grade === null ||
            grade === undefined || !Number.isFinite(grade)) {
            throw new Error("يجب إدخال جميع الدرجات");
        }

        if (grade < 0 || grade > 100) {
            throw new Error("الدرجة يجب أن تكون بين 0 و100");
        }
    }

    this.#grades = value;
}

get grades() {
    return this.#grades;
}

set attendance(value) {
    if (value === undefined || !Number.isFinite(value)) {
        throw new Error("يجب إدخال نسبة الحضور");
    }

    if (value < 0 || value > 100) {
        throw new Error("نسبة الحضور يجب أن تكون بين 0 و100");
    }

    this.#attendance = value;
}

get attendance() {
    return this.#attendance;
}

get name() {
    return this.#name;
}

get average() {
    return this.#grades.reduce((sum, grade) => sum + grade, 0) / 3;
}
}
const studentName = document.getElementById("studentName");

const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");

const attendance = document.getElementById("attendance");

const addStudent = document.getElementById("addStudent");
const graceBtn = document.getElementById("graceBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

let studentsList = [];
addStudent.onclick = function () {
try {
const name = studentName.value;

    const grades = [
        grade1.value === "" ? "" : Number(grade1.value),
        grade2.value === "" ? "" : Number(grade2.value),
        grade3.value === "" ? "" : Number(grade3.value)
    ];

    const attend = attendance.value === ""
        ? ""
        : Number(attendance.value);

    const student = new Student(name, grades, attend);

    studentsList.push(student);

    studentsBox.innerHTML += `
        <div class="student-item">
            <strong>${student.name}</strong>
            <br>
            متوسط الدرجات: ${student.average.toFixed(2)}
            <br>
            الحضور: ${student.attendance}%
        </div>
    `;

    errorBox.textContent = "";
    errorBox.classList.add("d-none");

    studentName.value = "";
    grade1.value = "";
    grade2.value = "";
    grade3.value = "";
    attendance.value = "";

} catch (error) {
    errorBox.textContent = error.message;
    errorBox.classList.remove("d-none");
}
};
graceBtn.onclick = function () {

const strugglingStudents = studentsList.filter(student =>
    student.average >= 40 && student.average <= 49
);

const studentsAfterGrace = strugglingStudents.map(student => ({
    name: student.name,
    newAverage: student.average + 5
}));

const total = studentsAfterGrace.reduce((sum, student) =>
    sum + student.newAverage, 0
);

const generalAverage = studentsAfterGrace.length > 0
    ? total / studentsAfterGrace.length
    : 0;

if (studentsAfterGrace.length === 0) {
    reportBox.innerHTML = `
        <div class="alert alert-info">
            لا يوجد طلاب متعثرون يستحقون الرأفة.
        </div>
    `;
    return;
}

reportBox.innerHTML = `
    <div class="alert alert-success">
        <h4>تقرير لجنة الرأفة</h4>

        <p>
            عدد الطلاب المتعثرين:
            ${studentsAfterGrace.length}
        </p>

        <h5>أسماء الطلاب بعد الرأفة:</h5>

        <ul>
            ${studentsAfterGrace.map(student => `
                <li>
                    ${student.name} -
                    المتوسط بعد الرأفة:
                    ${student.newAverage.toFixed(2)}
                </li>
            `).join("")}
        </ul>

        <hr>

        <h5>
            المتوسط العام بعد الرأفة:
            ${generalAverage.toFixed(2)}
        </h5>
    </div>
`;
};