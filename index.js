// ==========================
// DATA
// ==========================
let account = {
  balance: 2000,
  dailyWithdrawn: 0,
};

let atmCash = {
  100: 10,
  50: 10,
  20: 20,
  10: 30,
};

const denominations = [100, 50, 20, 10];

/**
 * Updates the UI with the current state of the ATM
 */
function updateUIAtm() {
  // Get references to the UI elements
  const balanceElement = document.querySelector("#balance");
  const atmInventoryElement = document.querySelector("#inventory");

  // Update the UI elements
  if (balanceElement) {
    balanceElement.innerText = account.balance;
  }

  if (atmInventoryElement) {
    atmInventoryElement.innerText = JSON.stringify(atmCash, null, 2);
  }
}

function deposit() {
  const inputD100 = +document.getElementById("d100")?.value;
  const inputD50 = +document.getElementById("d50")?.value;
  const inputD20 = +document.getElementById("d20")?.value;
  const inputD10 = +document.getElementById("d10")?.value;

  const depositNote = {
    100: inputD100,
    50: inputD50,
    20: inputD20,
    10: inputD10,
  };

  let total = 0;

  for (const note in depositNote) {
    if (!Object.hasOwn(depositNote, note)) continue;

    const quantity = depositNote[note];

    if (quantity < 0) {
      return alert("Quantity cannot be negative");
    }

    // Add into ATM inventory
    atmCash[note] += depositNote[note];

    total += quantity * note;
  }

  account.balance += total;

  document.getElementById("output").innerText = `Deposited $${total}`;

  updateUIAtm();
}

function withdraw() {
  const inputWithdrawAmount = +document.getElementById("withdrawAmount")?.value;

  if (inputWithdrawAmount < 0) return alert("Amount cannot be negative");

  if (inputWithdrawAmount > account.balance)
    return alert("Insufficient balance");

  let remain = inputWithdrawAmount;

  const withdrawNote = {};

  for (const element of denominations) {
    const available = atmCash[element];

    // VD: 100/100 = 1
    const needed = Math.floor(remain / element);

    // VD: 100/100 = 1
    const use = Math.min(needed, available);

    if (use) {
      remain -= use * element;
      withdrawNote[element] = use;
    }
  }

  // loop denominations

  // check available cash = DONE

  // needed remain / available cash -> DONE

  // Math use min(remain, available cash)

  if (remain !== 0) {
    return alert("Cannot dispense exact amount with available notes");
  }

  // Update cash atm
  for (const key in withdrawNote) {
    if (!Object.hasOwn(withdrawNote, key)) continue;

    atmCash[key] -= withdrawNote[key];
  }

  // Update account
  account.balance -= inputWithdrawAmount;

  document.getElementById("output").innerText =
    "Withdraw successful:\n" + JSON.stringify(withdrawNote, null, 2);

  updateUIAtm();
}

updateUIAtm();
