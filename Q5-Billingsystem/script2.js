/* ===========================================================
   Supermarket Billing System
   Demonstrates: Variables & Data Types, Literals, Operators,
   Statements, User-defined Functions
   =========================================================== */

const NUM_PRODUCTS = 3;
const DISCOUNT_THRESHOLD = 2000; // literal: discount trigger amount
const DISCOUNT_RATE = 0.10;      // literal: 10% discount

const productNames = ["Product A", "Product B", "Product C"]; // array of string literals

// --- Build the 3 product input rows dynamically using a loop ---
function buildProductFields() {
  const grid = document.getElementById('productGrid');
  let html = '';

  // iteration statement: for loop
  for (let i = 1; i <= NUM_PRODUCTS; i++) {
    html += `
      <div class="product-row">
        <span class="tag">${productNames[i - 1]}</span>
        <div class="field">
          <label for="qty${i}">Quantity</label>
          <input type="number" id="qty${i}" min="0" placeholder="e.g., 2">
        </div>
        <div class="field">
          <label for="price${i}">Unit Price (₹)</label>
          <input type="number" id="price${i}" min="0" step="0.01" placeholder="e.g., 450.00">
        </div>
      </div>`;
  }
  grid.innerHTML = html;
}
buildProductFields();

// --- User-defined function: calculates line total for one product ---
function getLineTotal(qty, price) {
  return qty * price; // arithmetic operator: multiplication
}

// --- User-defined function: main billing calculation ---
function calculateBill() {
  let subtotal = 0;      // numeric variable initialised with literal 0
  let allValid = true;   // boolean variable
  const lineItems = [];  // array to hold each product's details for the receipt

  // iteration statement: loop through each product row
  for (let i = 1; i <= NUM_PRODUCTS; i++) {
    const qty = Number(document.getElementById('qty' + i).value);
    const price = Number(document.getElementById('price' + i).value);

    // selection statement: validate input
    if (isNaN(qty) || isNaN(price) || qty < 0 || price < 0) {
      allValid = false;
      break;
    }

    const lineTotal = getLineTotal(qty, price); // calling user-defined function
    subtotal += lineTotal;                       // operator: +=
    lineItems.push({ name: productNames[i - 1], qty, price, lineTotal });
  }

  const billBox = document.getElementById('bill');

  if (!allValid) {
    billBox.innerHTML = `<p class="error-msg">Please enter valid quantity and price for all 3 products.</p>`;
    return;
  }

  // selection statement: apply discount only if subtotal crosses the threshold
  let discount = 0;
  if (subtotal > DISCOUNT_THRESHOLD) {
    discount = subtotal * DISCOUNT_RATE; // arithmetic operator
  }

  const payable = subtotal - discount; // arithmetic operator: subtraction

  // build the receipt rows using array.map (iteration)
  const rowsHtml = lineItems.map(item => `
    <tr>
      <td>${item.name} (Qty ${item.qty} × ₹${item.price.toFixed(2)})</td>
      <td>₹${item.lineTotal.toFixed(2)}</td>
    </tr>`).join('');

  billBox.innerHTML = `
    <div class="receipt">
      <h3>Bill Summary</h3>
      <table>${rowsHtml}</table>
      <hr>
      <div class="summary-row"><span>Subtotal</span><span>₹${subtotal.toFixed(2)}</span></div>
      <div class="summary-row discount"><span>Discount ${subtotal > DISCOUNT_THRESHOLD ? '(10%)' : '(not applicable)'}</span><span>−₹${discount.toFixed(2)}</span></div>
      <div class="summary-row total"><span>Payable Amount</span><span>₹${payable.toFixed(2)}</span></div>
    </div>`;
}

// --- Clears the bill panel when the form is reset ---
function clearBill() {
  document.getElementById('bill').innerHTML = '';
}