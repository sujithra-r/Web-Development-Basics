/* ===========================================================
   Student Grade Calculator
   Demonstrates: Variables & Data Types, Literals, Operators,
   Selection & Iteration Statements, User-defined Functions
   =========================================================== */

// Number of subjects — a numeric literal used as a constant
const NUM_SUBJECTS = 5;
const PASS_MARK = 35; // literal: minimum passing mark per subject

// --- Build the 5 subject input fields dynamically using a loop ---
function buildSubjectFields() {
  const grid = document.getElementById('subjectGrid');
  let html = ''; // string variable to accumulate markup

  // iteration statement: for loop
  for (let i = 1; i <= NUM_SUBJECTS; i++) {
    html += `
      <div class="field">
        <label for="subject${i}">Subject ${i} Marks</label>
        <input type="number" id="subject${i}" min="0" max="100" placeholder="0-100">
      </div>`;
  }
  grid.innerHTML = html;
}
buildSubjectFields();

// --- User-defined function: determines grade from average ---
function getGrade(average) {
  // selection statement: if / else if / else
  if (average >= 90) {
    return "A+";
  } else if (average >= 75) {
    return "A";
  } else if (average >= 60) {
    return "B";
  } else if (average >= 45) {
    return "C";
  } else if (average >= 35) {
    return "D";
  } else {
    return "F";
  }
}

// --- User-defined function: main calculation ---
function calculateGrade() {
  const marks = [];        // array variable to hold 5 subject marks
  let total = 0;            // numeric variable, initialised with literal 0
  let allValid = true;      // boolean variable / literal

  // iteration statement: loop through each subject field
  for (let i = 1; i <= NUM_SUBJECTS; i++) {
    const inputEl = document.getElementById('subject' + i);
    const value = Number(inputEl.value); // operator: unary conversion to Number

    // selection statement: validate range
    if (inputEl.value === "" || isNaN(value) || value < 0 || value > 100) {
      allValid = false;
      break; // exits the loop early
    }

    marks.push(value);
    total += value; // arithmetic operator: +=
  }

  const resultBox = document.getElementById('result');

  if (!allValid) {
    resultBox.innerHTML = `<p class="error-msg">Please enter valid marks (0–100) for all 5 subjects.</p>`;
    return;
  }

  const average = total / NUM_SUBJECTS;          // arithmetic operator: division
  const grade = getGrade(average);               // calling the user-defined function
  const passed = marks.every(m => m >= PASS_MARK); // comparison operator inside every()
  const status = passed ? "Pass" : "Fail";        // ternary (conditional) operator

  resultBox.innerHTML = `
    <div class="result-grid">
      <div class="stat"><div class="label">Total</div><div class="value">${total} / 500</div></div>
      <div class="stat"><div class="label">Average</div><div class="value">${average.toFixed(2)}%</div></div>
      <div class="stat"><div class="label">Grade</div><div class="value">${grade}</div></div>
      <div class="stat status">
        <div class="label">Status</div>
        <div class="value ${passed ? 'pass' : 'fail'}">${status}</div>
      </div>
    </div>`;
}

// --- Clears the result panel when the form is reset ---
function clearResult() {
  document.getElementById('result').innerHTML = '';
}