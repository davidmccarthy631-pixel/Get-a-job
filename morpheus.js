(() => {
  const intro = document.getElementById("intro");
  const result = document.getElementById("result");
  const title = document.getElementById("result-title");
  const quote = document.getElementById("result-quote");
  const market = document.getElementById("market");
  const ticker = document.getElementById("ticker");
  const restart = document.getElementById("restart");

  const responses = {
    red: {
      title: "Welcome to the real market.",
      quote:
        "I can only show you the door. You're the one that has to walk through it — and rewrite your resume.",
    },
    blue: {
      title: "The story ends.",
      quote:
        "You wake up in your bed and believe whatever you want to believe. The recruiters will not call.",
    },
  };

  const sectors = [
    "SOFTWARE.ENG",
    "DATA.SCI",
    "DESIGN.UX",
    "PRODUCT.MGT",
    "DEVOPS.SRE",
    "SECURITY.OPS",
    "ML.RESEARCH",
    "SUPPORT.ENG",
  ];

  function renderMarket() {
    ticker.innerHTML = "";
    sectors.forEach((name) => {
      const openings = 200 + Math.floor(Math.random() * 9000);
      const delta = (Math.random() * 12 - 4).toFixed(1);
      const dir = parseFloat(delta) >= 0 ? "up" : "down";
      const sign = dir === "up" ? "+" : "";
      const li = document.createElement("li");
      li.innerHTML = `
        <span class="name">${name}</span>
        <span class="val">${openings.toLocaleString()} open</span>
        <span class="delta ${dir}">${sign}${delta}%</span>
      `;
      ticker.appendChild(li);
    });
  }

  document.querySelectorAll(".pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      const choice = btn.dataset.choice;
      const r = responses[choice];
      title.textContent = r.title;
      quote.textContent = r.quote;
      intro.classList.add("hidden");
      result.classList.remove("hidden");
      if (choice === "red") {
        market.classList.remove("hidden");
        renderMarket();
      } else {
        market.classList.add("hidden");
      }
    });
  });

  restart.addEventListener("click", () => {
    result.classList.add("hidden");
    intro.classList.remove("hidden");
  });

  // Matrix rain
  const canvas = document.getElementById("rain");
  const ctx = canvas.getContext("2d");
  const glyphs = "アイウエオカキクケコｱｲｳｴｵ0123456789ABCDEFJOB$#@%".split("");
  let cols, drops;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const fontSize = 16;
    cols = Math.floor(canvas.width / fontSize);
    drops = new Array(cols).fill(1);
    ctx.font = `${fontSize}px "Courier New", monospace`;
  }

  function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#00ff66";
    for (let i = 0; i < drops.length; i++) {
      const text = glyphs[Math.floor(Math.random() * glyphs.length)];
      ctx.fillText(text, i * 16, drops[i] * 16);
      if (drops[i] * 16 > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  window.addEventListener("resize", resize);
  resize();
  setInterval(draw, 50);
})();
