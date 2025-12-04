let studentsList;
let receivedAmount = 0;
let pendingAmount = 0;
onLoad();


function onLoad() {
  let studentStr = localStorage.getItem("students");
  studentsList = studentStr ? JSON.parse(studentStr) : [];
  generateHomepageCards();
}

function calculateReceivedFees() {  
  studentsList.forEach(student => {
    receivedAmount += student.amountReceived;
  });
  return receivedAmount;
}

function calculatePendingFees() {
  studentsList.forEach(student => {
    pendingAmount += student.balanceDue;
  });
  return pendingAmount;
}

function generateHomepageCards() {
  let quickStatsElement = document.querySelector(".quick-stats");
  quickStatsElement.innerHTML = `
    <div class="card-section">
      <img src="images/group.png" class="card-img" alt="students Logo" style="width: 50px;">
      <h3 class="card-heading">${studentsList.length}</h3>
      <p class="card-txt">Students</p>
    </div>
    <div class="card-section">
      <img src="images/cash.png" class="card-img" alt="Fees Logo" style="width: 50px;">
      <h3 class="card-heading">Rs. ${calculateReceivedFees()}</h3>
      <p class="card-txt">Paid Fees</p>
    </div>
    <div class="card-section">
      <img src="images/clock.png" class="card-img" alt="Pending Fees Logo" style="width: 50px;">
      <h3 class="card-heading">Rs. ${calculatePendingFees()}</h3>
      <p class="card-txt">Pending Fees</p>
    </div>
    <div class="card-section">
      <img src="images/exam.png" class="card-img" alt="Exam Logo" style="width: 50px;">
      <h3 class="card-heading">10+</h3>
      <p class="card-txt">Tests Conduct</p>
    </div>`;
}
