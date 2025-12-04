let studentsList;
let filtered;
let noOfPaidFees;
let noOfPendingFees;
// localStorage.setItem("students", JSON.stringify(students));
onLoad();

function onLoad() {
  let studentsStr = localStorage.getItem("students");
  studentsList = studentsStr ? JSON.parse(studentsStr) : [];

  monthlyReset();

  noOfPaidAndPendingFees();
  activeClasses();
  renderStudentsPageStats();
  renderStudents();
}

function noOfPaidAndPendingFees() {
  noOfPaidFees = 0;
  noOfPendingFees = 0;
  studentsList.forEach((student) => {
    if (student.status == "Paid") noOfPaidFees++;
    else noOfPendingFees++;
  });
}

function activeClasses() {
  let classes = studentsList.map((student) => student.class);
  let activeClasses = [...new Set(classes)];
  return activeClasses.length;
}

function renderStudentsPageStats() {
  let statsContainerElement = document.querySelector(
    ".quick-stats-student-page"
  );
  statsContainerElement.innerHTML = `
    <div class="student-page-card">
        <img src="images/user (1).png" style="width: 40px;">
        <div class="card-body">
            <h4 class="fw-bold">${studentsList.length}</h4>
            <p class="text-secondary">Total Students</p>
        </div>
    </div>
    <div class="student-page-card">
        <img src="images/class.png" style="width: 40px;">
        <div class="card-body">
            <h4 class="fw-bold">${activeClasses()}</h4>
            <p class="text-secondary">Active Classes</p>
        </div>
        </div>
    <div class="student-page-card">
        <img src="images/secure-payment.png" style="width: 40px;">
        <div class="card-body">
            <h4 class="fw-bold">${noOfPaidFees}</h4>
            <p class="text-secondary">Number of paid fees</p>
        </div>
    </div>
    <div class="student-page-card">
        <img src="images/alert.png" style="width: 40px;">
        <div class="card-body">
            <h4 class="fw-bold">${noOfPendingFees}</h4>
            <p class="text-secondary">No. of unpaid fees</p>
        </div>
    </div>
    `;
}

function renderStudents(list = studentsList) {
  document.getElementById("student-count").textContent = list.length;
  let studentsContainer = document.querySelector("#students-container");
  studentsContainer.innerHTML = "";
  let innerHtml = "";
  list.forEach((student) => {
    innerHtml += generateStudentRecord(student);
  });
  studentsContainer.innerHTML = innerHtml;
}

function generateId() {
  return Date.now();
}

function generateStudentRecord(student) {
  return `
        <div class="students-list-section" data-id="${student.ID}">
                    <img src="images/user (2).png" class="student-icon">
                    <div class="student-details">
                        <h5 class="student-name fw-bold">${student.name}</h5>
                        <p class="student-details">
                            <span class="student-address">
                                <img src="images/location.png" style="width: 18px;">
                                ${student.address}
                            </span>
                            <span class="student-number">
                                <img src="images/telephone.png" style="width: 18px;">
                                ${student.phone}
                            </span> <br>
                            <span class="student-fees"> Monthly Fees:
                                Rs. ${student.monthlyFee}
                            </span>
                        </p>
                        <p class="student-class fw-bold">Class ${
                          student.class
                        }</p>
                    </div>
                    <div class="student-action">
                        <div class="student-status">
                            <button class="status-btn btn btn-${
                              student.status == "Paid" ? "success" : "warning"
                            } btn-sm" disabled>${student.status}</button>
                            <a class="student-action-btn" data-bs-toggle="modal" data-bs-target="#edit-student-modal-${student.ID}">Edit</a>
                            <div class="modal fade" id="edit-student-modal-${student.ID}">
                            <div class="modal-dialog">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h2 class="modal-title">Edit Student</h2>
                                        <button class="btn-close" data-bs-dismiss="modal"></button>
                                    </div>
                                    <div class="modal-body">

                                        <div class="mb-3">
                                            <label for="name-${student.ID}" class="form-label">Name</label>
                                            <input type="text" name="name" id="name-${student.ID}" value="${student.name}" class="form-control">
                                        </div>
                                        <div class="mb-3">
                                            <label for="class-${student.ID}" class="form-label">Class</label>
                                            <input type="number" name="class" id="class-${student.ID}" value="${student.class}" class="form-control" >
                                        </div>
                                        <div class="mb-3">
                                            <label for="number-${student.ID}" class="form-label">Contact Number</label>
                                            <input type="text" name="number" id="number-${student.ID}" value="${student.phone}" class="form-control">
                                        </div>
                                        <div class="mb-3">
                                            <label for="address-${student.ID}" class="form-label">Address</label>
                                            <input type="text" name="address" id="address-${student.ID}" value="${student.address}" class="form-control">
                                        </div>
                                        <div class="mb-3">
                                            <label for="fees-${student.ID}" class="form-label">Fees</label>
                                            <input type="number" name="fees" id="fees-${student.ID}" value="${student.monthlyFee}" class="form-control">
                                        </div>
                                        <div class="mb-3">
                                            <label for="due-date-${student.ID}" class="form-label">Due Date</label>
                                            <input type="date" name="due-date" id="due-date-${student.ID}" value="${student.dueDate}" class="form-control">
                                        </div>
                                        <div class="form-check">
                                            <input type="radio" class="form-check-input" name="feeStatus-${student.ID}" id="unpaid-${student.ID}" value="Unpaid" ${student.status === "Unpaid" ? "checked" : ""}>
                                            <label for="feeStatus-${student.ID}" class="form-check-label">Unpaid</label>
                                        </div>
                                        <div class="form-check mb-3">
                                            <input type="radio" class="form-check-input" name="feeStatus-${student.ID}" id="paid-${student.ID}" value="Paid" ${student.status === "Paid" ? "checked" : ""}>
                                            <label for="feeStatus-${student.ID}" class="form-check-label">Paid</label>
                                        </div>
                                        <button class="btn btn-outline-success w-100" onclick="editStudent(${student.ID});" data-bs-dismiss="modal">Save Changes</button>
                                    </div>
                                    
                                </div>
                            </div>
                        </div>
                            <a class="student-action-btn" onclick="removeStudent(${
                              student.ID
                            });">Delete</a>
                        </div>
                        <p class="student-paid-fees-date">
                          <span>Last Paid: ${student.status === "Paid" ? new Date(student.lastPaid).toLocaleDateString() : "-"} </span> <br>
                          <span>Due Date: ${student.status === "Unpaid" ? new Date(student.dueDate).toLocaleDateString() : "-"}</span>
                        </p>
                        
                    </div>
                </div>
    `;
}

function addStudent() {
  let nameElement = document.querySelector("#name");
  let classElement = document.querySelector("#class");
  let contactElement = document.querySelector("#number");
  let addressElement = document.querySelector("#address");
  let feesElement = document.querySelector("#fees");
  let dueDateElement = document.querySelector("#due-date");
  let feeStatus = document.querySelector(
    'input[name="feeStatus"]:checked'
  ).value;

  let name = nameElement.value.trim();
  let address = addressElement.value.trim();
  let number = contactElement.value;
  let grade = parseInt(classElement.value);
  let fees = parseInt(feesElement.value);
  let dueDate = dueDateElement.value;

  if (!name) {
    alert("Please enter student name.");
    return;
  }
  if (!grade || grade < 1 || grade > 10) {
    alert("Class must be between 1 and 10.");
    return;
  }
  if (!number || !/^\d{11,13}$/.test(number)) {
    alert("Please enter a valid contact number.");
    return;
  }
  if (!address) {
    alert("Please enter address.");
    return;
  }
  if (!fees || fees <= 0) {
    alert("Please enter a valid fee amount.");
    return;
  }
  if (!dueDate) {
    alert("Please enter due date.");
    return;
  }

  let student = {
    ID: generateId().toString(),
    name: name,
    address: address,
    phone: number,
    class: grade,
    monthlyFee: fees,
    status: feeStatus,
    amountReceived: feeStatus === "Paid" ? fees : 0,
    balanceDue: feeStatus === "Unpaid" ? fees : 0,
    dueDate: dueDate,
    lastPaid: feeStatus === "Paid" ? new Date().toISOString().split("T")[0] : "-",
  };

  studentsList.push(student);

  localStorage.setItem("students", JSON.stringify(studentsList));

  nameElement.value = "";
  classElement.value = "";
  addressElement.value = "";
  contactElement.value = "";
  feesElement.value = "";

  noOfPaidAndPendingFees();
  renderStudentsPageStats();
  renderStudents();

  let modal = bootstrap.Modal.getInstance(
    document.querySelector("#add-student-modal")
  );
  modal.hide();
}

function removeStudent(id) {
  studentsList = studentsList.filter((student) => id != student.ID);
  localStorage.setItem("students", JSON.stringify(studentsList));
  noOfPaidAndPendingFees();
  renderStudentsPageStats();
  renderStudents();
}

function editStudent(id) {

  // finding a particular student based on Id
  let student = studentsList.find(stu => id.toString() == stu.ID);
  if(!student) return;

  student.name = document.querySelector(`#name-${id}`).value.trim();
  student.class = parseInt(document.querySelector(`#class-${id}`).value);
  student.phone = document.querySelector(`#number-${id}`).value.trim();
  student.address = document.querySelector(`#address-${id}`).value.trim();
  student.monthlyFee = parseInt(document.querySelector(`#fees-${id}`).value);
  student.dueDate = document.querySelector(`#due-date-${id}`).value;

  student.status = document.querySelector(`input[name="feeStatus-${id}"]:checked`).value;
  student.amountReceived = student.status === "Paid" ? student.monthlyFee : 0;
  student.balanceDue = student.status === "Unpaid" ? student.monthlyFee : 0;
  student.lastPaid = student.status === "Paid" ? new Date().toISOString().split("T")[0] : "-";

  localStorage.setItem("students", JSON.stringify(studentsList));

  noOfPaidAndPendingFees();
  renderStudentsPageStats();
  renderStudents();
}

function searchStudent() {
  let input = document.querySelector(".student-search-input");
  let filter = input.value.toUpperCase();
  let container = document.querySelector("#students-container");
  let students = container.querySelectorAll(".students-list-section");

  if(students.length === 0) return;
  let visibleCount = 0;

  students.forEach(student => { 
    let nameElement = student.querySelector(".student-name");
    let classElement = student.querySelector(".student-class");
    let textValue = 
      (nameElement?.textContent || "") +
      " " + 
      (classElement?.textContent || "");
    
      if(textValue.toUpperCase().includes(filter)) {
        student.style.display = "";
        visibleCount++;
        
      } else {
        student.style.display = "none";
      }
  });
  document.getElementById("student-count").textContent = visibleCount;
}

document.querySelector("#filter-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const feeStatus = document.querySelector("#fee-status-select").value || "";
  const fee = document.querySelector("#monthly-fee-select").value || "";
  const grade = parseInt(document.querySelector("#class-select").value) || "";

  filtered = [...studentsList];
  if(feeStatus) {
    filtered = filtered.filter(s => s.status === feeStatus);
  } 

  if(fee === ">=1500") {
    filtered = filtered.filter(s => s.monthlyFee >= 1500);
  } else if(fee === "<1500") {
    filtered = filtered.filter(s => s.monthlyFee < 1500);
  }

  if(grade) {
    filtered = filtered.filter(s => s.class === grade);
  }

  let modal = bootstrap.Modal.getInstance(document.querySelector("#filter-modal"));
  modal.hide();
  resetFilters();
  

  renderStudents(filtered);
  document.getElementById("student-count").textContent = filtered.length;
})

function resetFilters() {
  let filterModal = document.querySelector("#filter-modal");
  filterModal.querySelector("#filter-form").reset();

  renderStudents();
}

window.addEventListener("DOMContentLoaded", () => {
  renderStudents();
  document.querySelector(".student-search-input").addEventListener("keyup", searchStudent);
})

function exportStudents(list = studentsList) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Learners Academy - Student Records", 10, 10);
  doc.text(`Month : ${new Date().toLocaleDateString('en-Us', {month: 'long'})}`, 10, 20);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 150, 20);

  let y = 30;
  list.forEach((student, index) => {
    doc.setFontSize(12);
    doc.text(
      `${index + 1}.  ${student.name}  |   Class: ${student.class}  |   Fees. Rs.${student.monthlyFee}   |  Fee Status: ${student.status}
       ${student.status === "Paid" ? "Submission Date: " : "Due Fees: "} ${student.status === "Paid" ? new Date(student.lastPaid).toLocaleDateString() : student.balanceDue}`,
      10,
      y
    );

    y += 15;
    if(y > 270) {
      doc.addPage();
      y = 30;
    }
  });

  let fileName = `Student_Record_${new Date().toLocaleDateString()}.pdf`;
  doc.save(fileName);
}

function isLastDayOfMonth() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  return today.getMonth() !== tomorrow.getMonth();
}

function monthlyReset() {
  if(!isLastDayOfMonth()) return;

  let lastReset = localStorage.getItem("lastResetDate") || "";
  let today = new Date().toISOString().split("T")[0];
  if(lastReset === today) return; // return if already reset today

  if(studentsList.length > 0) exportStudents(); // export automatically

  studentsList = studentsList.map(student => {
    let dueDate = new Date(student.dueDate);
    dueDate.setMonth(dueDate.getMonth() + 1);

    return {
      ...student,
      dueDate: dueDate.toISOString().split("T")[0],
      status: "Unpaid",
      amountReceived: 0,
      balanceDue: student.monthlyFee,
      lastPaid: "-"
    };
  });

  localStorage.setItem("students", JSON.stringify(studentsList));
  localStorage.setItem("lastResetDate", today);
}