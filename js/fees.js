let studentsList;
let feePaid;
let feePending;
let noOfPaidFees;
let totalFee;
let noOfOverdueFees;
onLoad();

function onLoad() {
  let studentsStr = localStorage.getItem("students");
  studentsList = studentsStr ? JSON.parse(studentsStr) : [];

  getFeeInfo();
  renderFeesPageStats();
  renderFeeRecords();
}

function getFeeInfo() {
  feePaid = 0;
  feePending = 0;
  noOfPaidFees = 0;
  totalFee = 0;
  noOfOverdueFees = 0;

  studentsList.forEach((student) => {
    totalFee += student.monthlyFee;
    if (student.status == "Paid") {
      feePaid += student.amountReceived;
      noOfPaidFees++;
    } else {
      feePending += student.balanceDue;
      noOfOverdueFees++;
    }
  });
}

function renderFeesPageStats() {
  let quickStatsElement = document.querySelector(".quick-stats-student-page");
  quickStatsElement.innerHTML = `
        <div class="student-page-card">
                    <span class="fa-stack fa-2x">
                        <i class="fa-solid fa-square fa-stack-2x" style="color:#9bfaff;"></i>
                        <i class="fa-solid fa-dollar-sign fa-stack-1x fa-inverse" style="color: #1488f5"></i>
                    </span>
                    <div class="card-body">
                        <h4 class="fw-bold">Rs. ${feePaid}</h4>
                        <p class="text-secondary">Total Collected</p>
                    </div>
                </div>
                <div class="student-page-card">
                    <span class="fa-stack fa-2x">
                        <i class="fa-solid fa-square fa-stack-2x" style="color: #ffd3d3"></i>
                        <i class="fa-solid fa-dollar-sign fa-stack-1x fa-inverse" style="color: #fd0808"></i>
                    </span>
                    <div class="card-body">
                        <h4 class="fw-bold">Rs. ${feePending}</h4>
                        <p class="text-secondary">Pending Amount</p>
                    </div>
                </div>
                <div class="student-page-card">
                    <span class="fa-stack fa-2x">
                        <i class="fa-solid fa-square fa-stack-2x" style="color: #bfeb99"></i>
                        <i class="fa-solid fa-circle-check fa-stack-1x fa-inverse" style="color: #376e44"></i>
                    </span>
                    <div class="card-body">
                        <h4 class="fw-bold">${noOfPaidFees}</h4>
                        <p class="text-secondary">Payments Received</p>
                    </div>
                </div>
                <div class="student-page-card">
                    <span class="fa-stack fa-2x">
                        <i class="fa-solid fa-square fa-stack-2x" style="color: #fcf8a8"></i>
                        <i class="fa-solid fa-triangle-exclamation fa-stack-1x fa-inverse" style="color: #ff914d"></i>
                    </span>
                    <div class="card-body">
                        <h4 class="fw-bold">${noOfOverdueFees}</h4>
                        <p class="text-secondary">Overdue Payments</p>
                    </div>
                </div>
                <div class="student-page-card">
                    <span class="fa-stack fa-2x">
                        <i class="fa-solid fa-square fa-stack-2x" style="color: #fbd7f1"></i>
                        <i class="fa-solid fa-money-bill fa-stack-1x fa-inverse" style="color: #ff3a91"></i>
                    </span>
                    <div class="card-body">
                        <h4 class="fw-bold">Rs. ${totalFee}</h4>
                        <p class="text-secondary">Total Expected</p>
                    </div>
                </div>
                <div class="student-page-card">
                    <span class="fa-stack fa-2x">
                        <i class="fa-solid fa-square fa-stack-2x" style="color: #dfc1ff"></i>
                        <i class="fa-solid fa-gauge fa-stack-1x fa-inverse" style="color: #45298b"></i>
                    </span>
                    <div class="card-body">
                        <h4 class="fw-bold">${(
                          (feePaid / totalFee) *
                          100
                        ).toFixed(0)}%</h4>
                        <p class="text-secondary">Collection Rate</p>
                    </div>
                </div>
    `;
}

function renderFeeRecords(list = studentsList) {
    document.getElementById("student-count").textContent = list.length;
    let studentsContainer = document.querySelector("#students-container");
    studentsContainer.innerHTML = " ";
    let innerHtml = "";
    list.forEach(student => {
        innerHtml += generateFeeRecords(student);
    });
    studentsContainer.innerHTML = innerHtml;
}

function generateFeeRecords(student) {
  return `
    <div class="students-list-section">
        <img src="images/user (2).png" alt="Student Logo" class="student-icon">
        <div class="student-details">
            <h5 class="student-name">${student.name}</h5>
            <p class="student-details">
                <span class="student-fee">Amount: Rs. ${student.monthlyFee}</span> <br>
                <span class="month">${new Date().toLocaleDateString('en-Us', {month: 'long'})}</span>
            </p>
            <p class="student-class fw-bold">Class ${student.class}</p>
        </div>
        <div class="student-action">
            <div class="student-status">
                <button type="button" class="status-btn btn btn-sm disabled btn-${student.status == "Paid" ? "success" : "warning"}">${student.status}</button>
                ${student.status == "Unpaid" ? `<a class="btn btn-outline-primary" onclick="collectFee('${student.name}');">Collect</a>` : ""}  
                <a class="student-action-btn">Receipt</a>
            </div>
            <p class="student-paid-fees-date">
                ${student.status == "Paid" ? `<span>Last Paid: ${student.status == "Paid" ? new Date(student.lastPaid).toLocaleDateString() : ""}</span> ` : ""}<br>
                <span>Due Date: ${new Date(student.dueDate).toLocaleDateString()}</span>
            </p>
        </div>
    </div>`;
}

function recordPayment() {
    let nameElement = document.querySelector("#name");
    let dateElement = document.querySelector("#date");

    let name = nameElement.value.toUpperCase().trim();
    let date = dateElement.value;

    if(!name) {
        alert("Please enter the student's name");
        return;
    }
    
    let student = studentsList.find(s => s.name.toUpperCase() === name);

    if(!student) {
        alert("Student does not exist!");
        nameElement.value = "";
        return;
    } else if(student.status == "Paid") {
        alert(`${student.name}'s fee is already paid!`);
        nameElement.value = "";
        return;
    }

    student.status = "Paid";
    student.amountReceived = student.monthlyFee;
    student.balanceDue = 0;
    student.lastPaid = date 
    ? new Date(date).toISOString().split("T")[0]
    : new Date().toISOString().split("T")[0];

    localStorage.setItem("students", JSON.stringify(studentsList));

    alert(`${student.name}'s payment has been recorded successfully!`);

    nameElement.value = "";
    dateElement.value = "";
    getFeeInfo();
    renderFeesPageStats();
    renderFeeRecords();

    let modal = bootstrap.Modal.getInstance(
        document.querySelector("#record-payment-modal")
    );
    modal.hide();
}

function searchStudent() {
    let input = document.querySelector(".student-search-input");
    let filter = input.value.toUpperCase();

    let container = document.querySelector("#students-container");
    let students = container.querySelectorAll(".students-list-section");

    if(students.length === 0) return 0;
    let visibleCount = 0;

    students.forEach((student) => {
        let nameElement = student.querySelector(".student-name");
        let classElement = student.querySelector(".student-class");

        let textValue = (nameElement?.textContent || "")
         + " " + (classElement?.textContent || " ");

         if(textValue.toUpperCase().includes(filter)) {
            visibleCount++;
            student.style.display = "";
         } else {
            student.style.display = "none";
         }

    });
    document.getElementById("student-count").textContent = visibleCount;

}

window.addEventListener("DOMContentLoaded", () => {
    renderFeeRecords();
    document.querySelector(".student-search-input").addEventListener("keyup", searchStudent);
})

function collectFee(name) {
    let student = studentsList.find(s => s.name === name);
    if(!student) return;

    student.status = "Paid";
    student.amountReceived = student.monthlyFee;
    student.balanceDue = 0;
    student.lastPaid = new Date().toISOString().split("T")[0];

    localStorage.setItem("students", JSON.stringify(studentsList));

    getFeeInfo();
    renderFeesPageStats();
    renderFeeRecords();
}

function exportFeeRecord(list = studentsList) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Learners Academy - Fee Records", 10, 10);
    doc.text(`Month: ${new Date().toLocaleDateString('en-US', {month: 'long'})}`, 10, 20);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 150, 20);

    let y = 30;
    list.forEach((student, index) => {
        doc.setFontSize(12);
        doc.text(`${index + 1}. ${student.name}`, 10, y);
        doc.text(`Amount: ${student.monthlyFee}`, 60, y);
        doc.text(`Fee Status: ${student.status}`, 100, y);
        doc.text(
            student.status == "Paid" 
                ? `Submission Date: ${new Date(student.lastPaid).toLocaleDateString()}`
                : "",
            14, 
            student.status == "Paid" ? (y += 8) : y
        );
        
        y += 15;
        if(y > 270) {
            doc.addPage();
            y = 30;
        }
    });

    let fileName = `Fee_Records_${new Date().toLocaleDateString()}.pdf`;
    doc.save(fileName);
}

