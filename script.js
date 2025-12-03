// capacities
const cap1 = 4;
const cap2 = 3;
document.getElementById('cap1').textContent = cap1;
document.getElementById('cap2').textContent = cap2;

// current amounts
let amt1 = 0;
let amt2 = 0;

function updateDisplay() {
  const w1 = document.getElementById('water1');
  const w2 = document.getElementById('water2');
  const label1 = document.querySelector('#jug1 .label');
  const label2 = document.querySelector('#jug2 .label');
  
  // set height percent = (amount / capacity) * 100
  w1.style.height = (amt1 / cap1 * 100) + '%';
  w2.style.height = (amt2 / cap2 * 100) + '%';
  
  label1.textContent = `${amt1} / ${cap1} L`;
  label2.textContent = `${amt2} / ${cap2} L`;
}

function fillJug(jug) {
  if (jug === 1) {
    amt1 = cap1;
  } else {
    amt2 = cap2;
  }
  checkTarget();
  updateDisplay();
}

function emptyJug(jug) {
  if (jug === 1) {
    amt1 = 0;
  } else {
    amt2 = 0;
  }
  updateDisplay();
}

function pour(from, to) {
  if (from === 1 && to === 2) {
    const space = cap2 - amt2;
    const poured = Math.min(amt1, space);
    amt1 -= poured;
    amt2 += poured;
  }
  else if (from === 2 && to === 1) {
    const space = cap1 - amt1;
    const poured = Math.min(amt2, space);
    amt2 -= poured;
    amt1 += poured;
  }
  checkTarget();
  updateDisplay();
}

function checkTarget() {
  const target = 2; // e.g. target 2L
  const msg = document.getElementById('message');
  if (amt1 === target || amt2 === target) {
    msg.textContent = `🎉 Target ${target}L reached!`;
  } else {
    msg.textContent = '';
  }
}

// initialize display
updateDisplay();
