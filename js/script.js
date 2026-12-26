/* ==========================================================
   script.js - shared by all pages. Each block only runs if
   the page contains the element it needs.
   ========================================================== */

/* 1. Footer year: writes the current year into <span id="year"> */
const y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();

/* 2. QUIZ (page quiz.html)
   WHAT: 12 multiple-choice questions about web development.
   HOW: each question = [text, [options], index of the right option].
        JS builds the form, then on "submit" counts the points and
        shows the score + the list of correct answers. */
const questions = [
  ["What does HTML stand for?", ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language"], 0],
  ["Which semantic tag holds the navigation menu?", ["<menu>", "<nav>", "<div>"], 1],
  ["Which tag holds the main unique content of a page?", ["<main>", "<body>", "<footer>"], 0],
  ["Which attribute gives alternative text to an image?", ["title", "src", "alt"], 2],
  ["What does CSS stand for?", ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style System"], 1],
  ["Which CSS selector targets the class 'box'?", ["#box", "box", ".box"], 2],
  ["Which CSS property changes the text colour?", ["color", "font-color", "text-style"], 0],
  ["Which CSS module aligns items in a row or column?", ["Flexbox", "Float", "Table"], 0],
  ["Which tag is the largest heading?", ["<h6>", "<h1>", "<head>"], 1],
  ["Which keyword declares a constant in JavaScript?", ["var", "let", "const"], 2],
  ["Which method selects an element by its id?", ["document.getElementById()", "document.query()", "window.find()"], 0],
  ["Which event fires when a form is sent?", ["click", "submit", "load"], 1]
];

const quizForm = document.getElementById("quizForm");
if (quizForm) {
  // Build the questions (radio buttons) inside <div id="questions">
  const box = document.getElementById("questions");
  questions.forEach((q, i) => {
    const opts = q[1].map((o, j) =>
      `<label><input type="radio" name="q${i}" value="${j}"> ${o.replace(/</g, "&lt;")}</label>`).join("");
    box.innerHTML += `<fieldset><legend>${i + 1}. ${q[0]}</legend>${opts}</fieldset>`;
  });

  // On validation: compute the score and show the corrections
  quizForm.addEventListener("submit", e => {
    e.preventDefault();                       // stay on the page
    let score = 0, corr = "";
    questions.forEach((q, i) => {
      const a = quizForm.querySelector(`input[name=q${i}]:checked`);
      const good = a && Number(a.value) === q[2];
      if (good) score++;
      corr += `<li class="${good ? "ok" : "ko"}">${i + 1}. ${good ? "Correct" : "Wrong"} - answer: ${q[1][q[2]].replace(/</g, "&lt;")}</li>`;
    });
    document.getElementById("result").textContent =
      `Your score: ${score}/${questions.length} (${(score * 20 / questions.length).toFixed(1)}/20)`;
    document.getElementById("corrections").innerHTML = corr;
  });
}

/* 3. CONTACT FORM (page contact.html)
   WHAT: checks the fields, then opens the visitor's mail app
   (action="mailto:...") to send me an email. */
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    const msg = document.getElementById("formMsg");
    if (contactForm.message.value.trim().length < 10) {
      e.preventDefault();                     // block sending
      msg.textContent = "Please write a message of at least 10 characters.";
      msg.className = "ko";
    } else {
      msg.textContent = "Opening your email application...";
      msg.className = "ok";
    }
  });
}
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

if (lightbox && lightboxImg) {
  document.querySelectorAll(".diploma-thumb").forEach(img => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("active");
    });
  });

  lightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      lightbox.classList.remove("active");
    }
  });
}
