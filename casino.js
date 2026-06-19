// Build UI
document.body.innerHTML = `
  <pre id="reel">7 8 9</pre>
  <button id="spinBtn">SPIN</button>
  <div id="points">Points: 0</div>
`;

let points = 0;
const nums = ["7", "8", "9"];

document.getElementById("spinBtn").onclick = () => {
  const reel = document.getElementById("reel");

  let i = 0;
  let cycles = 40; // how long it spins

  const spinInterval = setInterval(() => {
    const a = nums[(i) % nums.length];
    const b = nums[(i + 1) % nums.length];
    const c = nums[(i + 2) % nums.length];

    reel.textContent = `${a} ${b} ${c}`;

    i++;
    cycles--;

    if (cycles <= 0) {
      clearInterval(spinInterval);

      // RANDOM final result
      const start = Math.floor(Math.random() * nums.length);
      const A = nums[start % nums.length];
      const B = nums[(start + 1) % nums.length];
      const C = nums[(start + 2) % nums.length];

      const result = `${A}${B}${C}`;
      reel.textContent = `${A} ${B} ${C}`;

      // POINT REWARDS
      if (result === "777") points += 10000;
      else if (result === "789") points += 5000;
      else if (result === "788") points += 1000;
      else if (result === "798") points += 300;
      else if (result === "799") points += 500;

      document.getElementById("points").textContent = "Points: " + points;
    }
  }, 60);
};

// Style
const style = document.createElement("style");
style.textContent = `
  #reel {
    font-size: 70px;
    text-align: center;
    margin-top: 40px;
  }
  #spinBtn {
    display: block;
    margin: 20px auto;
    padding: 12px 24px;
    font-size: 24px;
  }
  #points {
    text-align: center;
    font-size: 28px;
    margin-top: 10px;
  }
`;
document.head.appendChild(style);