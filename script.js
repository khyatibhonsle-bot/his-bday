
const pages = document.querySelectorAll(".page");
let currentPage = 0;

function showPage(index) {
  pages.forEach(page => page.classList.remove("active"));
  pages[index].classList.add("active");
  currentPage = index;

  document.getElementById("progressBar").style.width =
    ((index + 1) / pages.length * 100) + "%";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextPage() {
  if (currentPage < pages.length - 1) {
    showPage(currentPage + 1);
  }
}

function restart() {
  location.reload();
}

// Floating background stars
const stars = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";
  stars.appendChild(star);
}

// Blow candles
function blowCandles() {
  document.querySelectorAll(".flame").forEach(flame => {
    flame.style.display = "none";
  });

  document.getElementById("blowBtn").classList.add("hidden");
  document.getElementById("wishResult").classList.remove("hidden");
  document.getElementById("wishNext").classList.remove("hidden");

  celebrate();
}

// Cut cake
function cutCake() {
  document.getElementById("wholeCake").classList.add("hidden");
  document.getElementById("cutBtn").classList.add("hidden");
  document.getElementById("cakeResult").classList.remove("hidden");
  celebrate();
}

// Open gift
function openGift() {
  document.getElementById("gift").classList.add("hidden");
  document.getElementById("giftBtn").classList.add("hidden");
  document.getElementById("certificate").classList.remove("hidden");
  celebrate();
}

// Teddy interaction
let cookies = 0;

const teddyMessages = [
  "NOM NOM! Thank you, Mr. Sadu! 🍪",
  "Another cookie? You're officially my favourite human.",
  "At this rate, I'm going to become a cookie myself.",
  "My salary has finally been paid! 🎉",
  "Okay, boss. I have enough cookies now!"
];

function feedTeddy() {
  const message = teddyMessages[cookies % teddyMessages.length];
  document.getElementById("teddyReply").textContent = message;
  cookies++;
}

// Eleven reasons
const reasons = [
  "You look so good in my eyes.",
  "You have the cutest smile.",
  "You have a kind heart, even when you pretend you don't.",
  "You're mature and practical.",
  "You're intelligent and hardworking.",
  "You have the ability to do everything you set your mind to.",
  "You're stronger than you sometimes believe, and I'm really proud of you.",
  "You've helped me learn and grow in ways you may not realise.",
  "You taught me the meaning of true love.",
  "Your never giving up quality is the best.",
  "Your existence itself is special. 🤍"
];

const reasonGrid = document.getElementById("reasonGrid");
const openedReasons = new Set();

reasons.forEach((reason, index) => {
  const button = document.createElement("button");
  button.textContent = "⭐";
  button.setAttribute("aria-label", "Reveal reason " + (index + 1));

  button.onclick = () => {
    openedReasons.add(index);
    button.classList.add("opened");
    button.textContent = "✨";

    document.getElementById("reasonMessage").textContent =
      "Reason " + (index + 1) + ": " + reason;

    if (openedReasons.size === reasons.length) {
      celebrate();
    }
  };

  reasonGrid.appendChild(button);
});

// Birthday coupons
const coupons = [
  "One funny birthday video",
  "One food treat",
  "One unlimited nonsense session",
  "One personal song dedication",
  "One handwritten letter"
];

const couponContainer = document.getElementById("coupons");

coupons.forEach((coupon, index) => {
  const card = document.createElement("div");
  card.className = "coupon";

  const title = document.createElement("h2");
  title.textContent = "🎟️ " + coupon;

  const button = document.createElement("button");
  button.textContent = "Redeem coupon";

  button.onclick = () => {
    document.getElementById("couponReply").textContent =
      "Coupon " + (index + 1) + " selected: " + coupon +
      "! Show this to the birthday committee. 😂";
    celebrate();
  };

  card.appendChild(title);
  card.appendChild(button);
  couponContainer.appendChild(card);
});

// Wish jar
const wishes = [
  "May your mornings begin with peace.",
  "May your laughter always be genuine.",
  "May your dreams become your reality.",
  "May your worries become lighter.",
  "May your health remain strong.",
  "May you always find reasons to celebrate.",
  "May God protect you wherever you go.",
  "May you receive the kindness you give others.",
  "May your future be brighter than you imagine.",
  "May life surprise you with beautiful moments.",
  "May you never lose your sense of humour.",
  "May you always feel proud of yourself."
];

let remainingWishes = [...wishes];

function pickWish() {
  if (remainingWishes.length === 0) {
    remainingWishes = [...wishes];
  }

  const index = Math.floor(Math.random() * remainingWishes.length);
  const wish = remainingWishes.splice(index, 1)[0];

  document.getElementById("jarWish").textContent = "✨ " + wish;
}

// Funny quiz
const questions = [
  {
    question: "What is your greatest talent?",
    answers: ["Sleeping", "Overthinking", "Saying hmm", "All of the above"]
  },
  {
    question: "What is your secret superpower?",
    answers: ["Ignoring notifications", "Being mysterious",
              "Making people laugh", "All of the above"]
  },
  {
    question: "What should you do today?",
    answers: ["Give a party", "Give a party",
              "Give a party", "All of the above"]
  }
];

let quizIndex = 0;

function renderQuiz() {
  const quiz = document.getElementById("quiz");
  quiz.innerHTML = "";

  if (quizIndex >= questions.length) {
    quiz.innerHTML = "<h2>Score: 100% 🏆</h2>";
    document.getElementById("quizResult").textContent =
      "Your degree will arrive in 3–5 business years.";
    celebrate();
    return;
  }

  const question = questions[quizIndex];
  const heading = document.createElement("h2");
  heading.textContent = question.question;
  quiz.appendChild(heading);

  question.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer;

    button.onclick = () => {
      quizIndex++;
      renderQuiz();
    };

    quiz.appendChild(button);
  });
}

renderQuiz();

// Background music
const music = document.getElementById("music");

function toggleMusic() {
  if (music.paused) {
    music.play().then(() => {
      document.getElementById("musicBtn").textContent = "🔊";
    }).catch(() => {
      alert("Add a music.mp3 file inside the assets folder first.");
    });
  } else {
    music.pause();
    document.getElementById("musicBtn").textContent = "🔇";
  }
}

// Confetti animation
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let particles = [];
let animating = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function celebrate() {
  const colors = [
    "#ffb6d9", "#c4a7ff", "#ffe082",
    "#ffffff", "#80deea", "#ff8a80"
  ];

  for (let i = 0; i < 180; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      size: 5 + Math.random() * 7,
      speed: 2 + Math.random() * 5,
      drift: Math.random() * 3 - 1.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI
    });
  }

  if (!animating) {
    animating = true;
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.y += p.speed;
    p.x += p.drift;
    p.rotation += 0.04;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 2);
    ctx.restore();
  });

  particles = particles.filter(p => p.y < canvas.height + 20);

  if (particles.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    animating = false;
  }
}

showPage(0);
