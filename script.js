"use strict";

// Demo faculty credentials
const TEACHER_USERNAME = "teacher";
const TEACHER_PASSWORD = "teacher123";

// 46 Registered Student Records with Roll Numbers 1 to 46 in order
const defaultStudents = [
  { roll: "1", name: "Ch. SHIVA RAJ", joiningDate: "2026-10-05" },
  { roll: "2", name: "B. MANOJ KUMAR", joiningDate: "2026-10-05" },
  { roll: "3", name: "K. H. JANARDAN PADAL", joiningDate: "2026-10-06" },
  { roll: "4", name: "V. PUNDARIKAKSHA", joiningDate: "2026-10-05" },
  { roll: "5", name: "M. RAMU", joiningDate: "2026-10-05" },
  { roll: "6", name: "A. VENKATA RAMANA", joiningDate: "2026-10-05" },
  { roll: "7", name: "K. LOKESH KUMAR", joiningDate: "2026-10-06" },
  { roll: "8", name: "M. JOHAN", joiningDate: "2026-10-06" },
  { roll: "9", name: "J. DILIP KUMAR", joiningDate: "2026-10-05" },
  { roll: "10", name: "Ch. NAGENDRA", joiningDate: "2026-10-06" },
  { roll: "11", name: "M. GIRI PRASAD", joiningDate: "2026-10-06" },
  { roll: "12", name: "V. BUCHI RAJU", joiningDate: "2026-10-06" },
  { roll: "13", name: "M. H. PRASAD", joiningDate: "2026-10-06" },
  { roll: "14", name: "K. SHIVAJI", joiningDate: "2026-10-05" },
  { roll: "15", name: "T. SIVA KUMAR", joiningDate: "2026-10-05" },
  { roll: "16", name: "P. V. RAMESH", joiningDate: "2026-10-05" },
  { roll: "17", name: "S. DEVI CHARAN", joiningDate: "2026-10-06" },
  { roll: "18", name: "P. RAM BABU", joiningDate: "2026-10-05" },
  { roll: "19", name: "V. SIMHADRI BABU", joiningDate: "2026-10-05" },
  { roll: "20", name: "M. S. MADHU KUMAR", joiningDate: "2026-10-05" },
  { roll: "21", name: "G. SOMESH KUMAR", joiningDate: "2026-10-05" },
  { roll: "22", name: "T. TIRUPATI KUMAR", joiningDate: "2026-10-05" },
  { roll: "23", name: "P. SRAVAN", joiningDate: "2026-10-05" },
  { roll: "24", name: "V. SANTOSH KUMAR", joiningDate: "2026-10-05" },
  { roll: "25", name: "P. GANESH", joiningDate: "2026-10-05" },
  { roll: "26", name: "G. JAMAN DORA", joiningDate: "2026-10-06" },
  { roll: "27", name: "K. BALASUBRAMANYAM", joiningDate: "2026-10-05" },
  { roll: "28", name: "M. VARAPRASAD", joiningDate: "2026-10-06" },
  { roll: "29", name: "K. KRISHNA BABU", joiningDate: "2026-10-07" },
  { roll: "30", name: "V. Santosh kumar", joiningDate: "2026-10-08" },
  { roll: "31", name: "K. Bhanu prasad", joiningDate: "2026-10-08" },
  { roll: "32", name: "P. Deva Prathap", joiningDate: "2026-10-08" },
  { roll: "33", name: "S. Ganesh", joiningDate: "2026-10-09" },
  { roll: "34", name: "K. Harshan kumar", joiningDate: "2026-10-13" },
  { roll: "35", name: "K. Srinu", joiningDate: "2026-10-13" },
  { roll: "36", name: "M. Sankara Rao", joiningDate: "2026-10-16" },
  { roll: "37", name: "Ch. Gowri prasad Babu", joiningDate: "2026-10-21" },
  { roll: "38", name: "K. Muddu krishna", joiningDate: "2026-10-22" },
  { roll: "39", name: "G. Arunachalam", joiningDate: "2026-10-22" },
  { roll: "40", name: "S. Suri Babu", joiningDate: "2026-10-23" },
  { roll: "41", name: "V. Mahesh babu", joiningDate: "2026-10-23" },
  { roll: "42", name: "P. Adivasu", joiningDate: "2026-10-24" },
  { roll: "43", name: "K. Satya Sagar", joiningDate: "2026-10-26" },
  { roll: "44", name: "T. Dhamesh", joiningDate: "2026-10-26" },
  { roll: "45", name: "B. Balaraju", joiningDate: "2026-10-26" },
  { roll: "46", name: "P. Jayaram", joiningDate: "2026-10-26" }
];

const STUDENTS_STORAGE_KEY = "attendEaseStudents_order_1_46";

let students = [];

function loadStudents() {
  try {
    const savedStudents = localStorage.getItem(STUDENTS_STORAGE_KEY);
    if (savedStudents) {
      const parsed = JSON.parse(savedStudents);
      if (Array.isArray(parsed) && parsed.length > 0) {
        students = parsed;
        return;
      }
    }
  } catch (error) {
    console.warn("Could not read student list from localStorage:", error);
  }

  students = [...defaultStudents];
  saveStudents();
}

function saveStudents() {
  try {
    localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(students));
  } catch (error) {
    console.warn("Student list could not be saved to localStorage:", error);
  }
}

loadStudents();

// DOM elements
const loginPage = document.getElementById("loginPage");
const dashboard = document.getElementById("dashboard");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const attendanceDate = document.getElementById("attendanceDate");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
const studentListCount = document.getElementById("studentListCount");
const markAllPresentBtn = document.getElementById("markAllPresentBtn");
const exportCsvBtn = document.getElementById("exportCsvBtn");
const printBtn = document.getElementById("printBtn");
const rateProgressFill = document.getElementById("rateProgressFill");
const systemDateDisplay = document.getElementById("systemDateDisplay");

// Date navigator buttons
const prevDayBtn = document.getElementById("prevDayBtn");
const nextDayBtn = document.getElementById("nextDayBtn");
const todayBtn = document.getElementById("todayBtn");

// Filter Ribbon counts
const filterAllCount = document.getElementById("filterAllCount");
const filterPresentCount = document.getElementById("filterPresentCount");
const filterAbsentCount = document.getElementById("filterAbsentCount");
const filterUnmarkedCount = document.getElementById("filterUnmarkedCount");
const filterTabs = document.querySelectorAll(".filter-tab");

let currentFilter = "all";

// Modal elements
const addStudentModal = document.getElementById("addStudentModal");
const openAddStudentBtn = document.getElementById("openAddStudentBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelStudentBtn = document.getElementById("cancelStudentBtn");
const modalBackdrop = document.getElementById("modalBackdrop");
const addStudentForm = document.getElementById("addStudentForm");
const newRoll = document.getElementById("newRoll");
const newName = document.getElementById("newName");
const newJoiningDate = document.getElementById("newJoiningDate");
const studentFormError = document.getElementById("studentFormError");

// Get today's date in YYYY-MM-DD
function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Format date as DD/MM/YYYY
function formatDisplayDate(dateStr) {
  if (!dateStr) return "-";
  if (dateStr.includes("/")) return dateStr;
  const parts = dateStr.split("-");
  if (parts.length === 3) {
    const [year, month, day] = parts;
    return `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;
  }
  return dateStr;
}

// Next suggested roll number
function getNextRoll() {
  const numericRolls = students
    .map(s => parseInt(s.roll, 10))
    .filter(n => !isNaN(n));
  if (numericRolls.length > 0) {
    return String(Math.max(...numericRolls) + 1);
  }
  return String(students.length + 1);
}

// Attendance storage
let attendanceData = {};

try {
  const saved = localStorage.getItem("attendEaseRecords");
  if (saved) {
    const parsed = JSON.parse(saved);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      attendanceData = parsed;
    }
  }
} catch (error) {
  console.warn("Saved attendance could not be loaded.");
}

function saveAttendance() {
  try {
    localStorage.setItem("attendEaseRecords", JSON.stringify(attendanceData));
  } catch (error) {
    alert("Attendance could not be saved in this browser.");
  }
}

function getDailyRecords(date) {
  if (
    !attendanceData[date] ||
    typeof attendanceData[date] !== "object" ||
    Array.isArray(attendanceData[date])
  ) {
    attendanceData[date] = {};
  }
  return attendanceData[date];
}

// Shift date by offset days
function shiftDate(offset) {
  const cur = attendanceDate.value || getToday();
  const [y, m, d] = cur.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + offset);

  const newYear = dt.getFullYear();
  const newMonth = String(dt.getMonth() + 1).padStart(2, "0");
  const newDay = String(dt.getDate()).padStart(2, "0");

  attendanceDate.value = `${newYear}-${newMonth}-${newDay}`;
  renderStudents();
  updateDashboard();
}

if (prevDayBtn) prevDayBtn.addEventListener("click", () => shiftDate(-1));
if (nextDayBtn) nextDayBtn.addEventListener("click", () => shiftDate(1));
if (todayBtn) {
  todayBtn.addEventListener("click", () => {
    attendanceDate.value = getToday();
    renderStudents();
    updateDashboard();
  });
}

// Print Handler (Includes presents & absents summary)
if (printBtn) {
  printBtn.addEventListener("click", () => {
    // Temporarily reset filters to print the full directory
    const prevFilter = currentFilter;
    const prevQuery = searchInput.value;
    searchInput.value = "";
    currentFilter = "all";
    filterTabs.forEach(t => t.classList.toggle("active", t.getAttribute("data-filter") === "all"));
    renderStudents();
    updateDashboard();

    window.print();

    // Restore user filter if they were filtering
    if (prevFilter !== "all" || prevQuery) {
      currentFilter = prevFilter;
      searchInput.value = prevQuery;
      filterTabs.forEach(t => t.classList.toggle("active", t.getAttribute("data-filter") === prevFilter));
      renderStudents();
      updateDashboard();
    }
  });
}

// Export CSV Handler
if (exportCsvBtn) {
  exportCsvBtn.addEventListener("click", () => {
    const records = getDailyRecords(attendanceDate.value);
    const dateFormatted = formatDisplayDate(attendanceDate.value);

    let csv = "Roll Number,Student Name,Joining Date,Attendance Status,Attendance Date\r\n";

    students.forEach(student => {
      const status = records[student.roll] ?? "Not marked";
      const cleanName = `"${student.name.replace(/"/g, '""')}"`;
      const cleanDate = formatDisplayDate(student.joiningDate);
      csv += `${student.roll},${cleanName},${cleanDate},${status},${dateFormatted}\r\n`;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `YTC_Attendance_${attendanceDate.value}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  });
}

// Login
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (username === TEACHER_USERNAME && password === TEACHER_PASSWORD) {
    loginError.textContent = "";
    loginPage.classList.add("hidden");
    dashboard.classList.remove("hidden");

    attendanceDate.value = getToday();
    renderStudents();
    updateDashboard();
  } else {
    loginError.textContent = "Invalid faculty credentials. Please check your username and password.";
  }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  dashboard.classList.add("hidden");
  loginPage.classList.remove("hidden");
  loginForm.reset();
  loginError.textContent = "";
});

// Update readable date display
function updateSelectedDate() {
  const date = attendanceDate.value;

  if (!date) {
    document.getElementById("selectedDateText").textContent = "Daily Attendance Register";
    return;
  }

  const [year, month, day] = date.split("-").map(Number);
  const selected = new Date(year, month - 1, day);

  const formattedStr = selected.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  document.getElementById("selectedDateText").textContent = `Attendance Register for ${formattedStr}`;

  if (systemDateDisplay) {
    systemDateDisplay.innerHTML = `<strong>Date:</strong> ${selected.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`;
  }
}

// Render data-dense academic table
function renderStudents() {
  const records = getDailyRecords(attendanceDate.value);
  const query = searchInput.value.trim().toLowerCase();

  const filteredStudents = students.filter(student => {
    const matchesSearch =
      student.roll.toLowerCase().includes(query) ||
      student.name.toLowerCase().includes(query);

    if (!matchesSearch) return false;

    const status = records[student.roll] ?? "unmarked";

    if (currentFilter === "present") return status === "present";
    if (currentFilter === "absent") return status === "absent";
    if (currentFilter === "unmarked") return status !== "present" && status !== "absent";
    return true;
  });

  studentTable.innerHTML = "";

  filteredStudents.forEach(student => {
    const status = records[student.roll] ?? null;

    const statusClass =
      status === "present" ? "present" :
      status === "absent" ? "absent" : "unmarked";

    const statusText =
      status === "present" ? "PRESENT" :
      status === "absent" ? "ABSENT" : "UNMARKED";

    const row = document.createElement("tr");

    // 1. Roll Number
    const rollCell = document.createElement("td");
    rollCell.className = "col-roll";
    const rollCode = document.createElement("span");
    rollCode.className = "roll-cell-code";
    rollCode.textContent = student.roll.padStart(2, "0");
    rollCell.appendChild(rollCode);

    // 2. Student Full Legal Name
    const nameCell = document.createElement("td");
    nameCell.className = "col-name";
    const nameText = document.createElement("span");
    nameText.className = "student-formal-name";
    nameText.textContent = student.name;
    nameCell.appendChild(nameText);

    // 3. Date of Joining
    const dateCell = document.createElement("td");
    dateCell.className = "col-date";
    const dateSpan = document.createElement("span");
    dateSpan.className = "student-date-text";
    dateSpan.textContent = formatDisplayDate(student.joiningDate);
    dateCell.appendChild(dateSpan);

    // 4. Attendance Status (Formal Badge)
    const statusCell = document.createElement("td");
    statusCell.className = "col-status";
    const badge = document.createElement("span");
    badge.className = `badge-status ${statusClass}`;
    badge.textContent = statusText;
    statusCell.appendChild(badge);

    // 5. Verification Action Buttons
    const actionCell = document.createElement("td");
    actionCell.className = "col-actions";
    const actionsGroup = document.createElement("div");
    actionsGroup.className = "verification-btn-group";

    const presentBtn = document.createElement("button");
    presentBtn.type = "button";
    presentBtn.className = `btn-verify btn-present ${status === "present" ? "active" : ""}`;
    presentBtn.textContent = "P (Present)";
    presentBtn.addEventListener("click", () => {
      markAttendance(student.roll, "present");
    });

    const absentBtn = document.createElement("button");
    absentBtn.type = "button";
    absentBtn.className = `btn-verify btn-absent ${status === "absent" ? "active" : ""}`;
    absentBtn.textContent = "A (Absent)";
    absentBtn.addEventListener("click", () => {
      markAttendance(student.roll, "absent");
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-row-del";
    delBtn.title = "Remove student record";
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      deleteStudent(student.roll, student.name);
    });

    actionsGroup.append(presentBtn, absentBtn, delBtn);
    actionCell.appendChild(actionsGroup);

    row.append(rollCell, nameCell, dateCell, statusCell, actionCell);
    studentTable.appendChild(row);
  });

  emptyMessage.classList.toggle("hidden", filteredStudents.length !== 0);

  if (studentListCount) {
    studentListCount.textContent = students.length;
  }
}

// Mark student attendance
function markAttendance(roll, status) {
  if (!attendanceDate.value) {
    alert("Please select a date first.");
    return;
  }

  const records = getDailyRecords(attendanceDate.value);
  records[roll] = status;

  saveAttendance();
  renderStudents();
  updateDashboard();
}

// Mark all students present
if (markAllPresentBtn) {
  markAllPresentBtn.addEventListener("click", () => {
    if (!attendanceDate.value) {
      alert("Please select a date first.");
      return;
    }

    const records = getDailyRecords(attendanceDate.value);
    students.forEach(student => {
      records[student.roll] = "present";
    });

    saveAttendance();
    renderStudents();
    updateDashboard();
  });
}

// Delete student
function deleteStudent(roll, name) {
  const confirmed = confirm(`Are you sure you want to remove record for student "${name}" (Roll #${roll})?`);
  if (!confirmed) return;

  students = students.filter(s => s.roll !== roll);

  Object.keys(attendanceData).forEach(date => {
    delete attendanceData[date][roll];
  });

  saveStudents();
  saveAttendance();
  renderStudents();
  updateDashboard();
}

// Update dashboard metrics, print summary & filter tab numbers
function updateDashboard() {
  const records = getDailyRecords(attendanceDate.value);

  const total = students.length;
  const present = students.filter(student => records[student.roll] === "present").length;
  const absent = students.filter(student => records[student.roll] === "absent").length;
  const unmarked = total - (present + absent);
  const marked = present + absent;

  const percentage = total ? Math.round((present / total) * 100) : 0;

  // On-screen metric cards
  document.getElementById("totalCount").textContent = total;
  document.getElementById("presentCount").textContent = present;
  document.getElementById("absentCount").textContent = absent;
  document.getElementById("attendanceRate").textContent = `${percentage}%`;

  if (rateProgressFill) {
    rateProgressFill.style.width = `${percentage}%`;
  }

  document.getElementById("markedCount").textContent = `${marked} of ${total} records verified`;

  // Print Sheet Summary Elements
  const printTotalCount = document.getElementById("printTotalCount");
  const printPresentsCount = document.getElementById("printPresentsCount");
  const printAbsentsCount = document.getElementById("printAbsentsCount");
  const printPercentage = document.getElementById("printPercentage");
  const printDateDisplay = document.getElementById("printDateDisplay");
  const printSignDate = document.getElementById("printSignDate");
  const printAbsenteesList = document.getElementById("printAbsenteesList");

  if (printTotalCount) printTotalCount.textContent = total;
  if (printPresentsCount) printPresentsCount.textContent = present;
  if (printAbsentsCount) printAbsentsCount.textContent = absent;
  if (printPercentage) printPercentage.textContent = `${percentage}%`;

  const dateFormatted = formatDisplayDate(attendanceDate.value);
  if (printSignDate) printSignDate.textContent = dateFormatted;

  if (attendanceDate.value) {
    const [year, month, day] = attendanceDate.value.split("-").map(Number);
    const d = new Date(year, month - 1, day);
    if (printDateDisplay) {
      printDateDisplay.textContent = d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    }
  }

  // Generate absent students list for print sheet
  if (printAbsenteesList) {
    const absentStudents = students.filter(student => records[student.roll] === "absent");
    if (absentStudents.length === 0) {
      if (unmarked > 0 && present === 0) {
        printAbsenteesList.textContent = "Attendance not yet marked for this date.";
      } else {
        printAbsenteesList.textContent = `None (All ${present} verified students are present / 100% Attendance)`;
      }
    } else {
      printAbsenteesList.textContent = absentStudents
        .map(s => `Roll #${s.roll.padStart(2, "0")} (${s.name})`)
        .join("; ");
    }
  }

  // Update filter ribbon counts
  if (filterAllCount) filterAllCount.textContent = total;
  if (filterPresentCount) filterPresentCount.textContent = present;
  if (filterAbsentCount) filterAbsentCount.textContent = absent;
  if (filterUnmarkedCount) filterUnmarkedCount.textContent = unmarked;

  updateSelectedDate();
}

// Filter tab click handlers
filterTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    filterTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentFilter = tab.getAttribute("data-filter") || "all";
    renderStudents();
  });
});

// Modal open/close handlers
function openModal() {
  addStudentModal.classList.remove("hidden");
  newRoll.value = getNextRoll();
  newName.value = "";
  newJoiningDate.value = getToday();
  studentFormError.textContent = "";
  newName.focus();
}

function closeModal() {
  addStudentModal.classList.add("hidden");
  addStudentForm.reset();
  studentFormError.textContent = "";
}

if (openAddStudentBtn) openAddStudentBtn.addEventListener("click", openModal);
if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
if (cancelStudentBtn) cancelStudentBtn.addEventListener("click", closeModal);
if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);

// Add student form submit
if (addStudentForm) {
  addStudentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const rollVal = newRoll.value.trim();
    const nameVal = newName.value.trim().toUpperCase();
    const dateVal = newJoiningDate.value;

    if (!rollVal || !nameVal || !dateVal) {
      studentFormError.textContent = "Please provide all required fields.";
      return;
    }

    const exists = students.some(
      s => s.roll.toLowerCase() === rollVal.toLowerCase()
    );

    if (exists) {
      studentFormError.textContent = `A student with Roll #${rollVal} is already enrolled.`;
      return;
    }

    students.push({
      roll: rollVal,
      name: nameVal,
      joiningDate: dateVal
    });

    // Sort numerically by roll
    students.sort((a, b) => {
      const numA = parseInt(a.roll, 10);
      const numB = parseInt(b.roll, 10);
      if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
      return a.roll.localeCompare(b.roll, undefined, { numeric: true });
    });

    saveStudents();
    closeModal();
    renderStudents();
    updateDashboard();
  });
}

// Changing date re-renders
attendanceDate.addEventListener("change", () => {
  renderStudents();
  updateDashboard();
});

// Search input
searchInput.addEventListener("input", renderStudents);

// Reset attendance for current day
document.getElementById("resetBtn").addEventListener("click", () => {
  if (!attendanceDate.value) return;

  const confirmed = confirm("Are you sure you want to clear all attendance marks for this date?");
  if (!confirmed) return;

  delete attendanceData[attendanceDate.value];
  saveAttendance();
  renderStudents();
  updateDashboard();
});
