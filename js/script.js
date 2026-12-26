/* Shared JavaScript for the personal website. */

/* Update the footer year automatically. */
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* 12-question quiz about HTML, CSS and JavaScript. */
const quizQuestions = [
  ["What does HTML stand for?", ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language"], 0],
  ["Which semantic tag contains the navigation links?", ["<menu>", "<nav>", "<div>"], 1],
  ["Which tag contains the main content of a page?", ["<main>", "<body>", "<footer>"], 0],
  ["Which image attribute provides alternative text?", ["title", "src", "alt"], 2],
  ["What does CSS stand for?", ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style System"], 1],
  ["Which selector targets an element with class='box'?", ["#box", "box", ".box"], 2],
  ["Which CSS property changes text colour?", ["color", "font-color", "text-style"], 0],
  ["Which CSS layout system can align items in a row or column?", ["Flexbox", "Float", "Table"], 0],
  ["Which tag represents the largest HTML heading?", ["<h6>", "<h1>", "<head>"], 1],
  ["Which JavaScript keyword declares a constant?", ["var", "let", "const"], 2],
  ["Which method selects an element by its id?", ["document.getElementById()", "document.query()", "window.find()"], 0],
  ["Which event occurs when a form is submitted?", ["click", "submit", "load"], 1]
];

const quizForm = document.getElementById("quizForm");

if (quizForm) {
  const questionsContainer = document.getElementById("questions");
  const resultElement = document.getElementById("result");
  const correctionsList = document.getElementById("corrections");

  quizQuestions.forEach((question, questionIndex) => {
    const fieldset = document.createElement("fieldset");
    const legend = document.createElement("legend");
    legend.textContent = (questionIndex + 1) + ". " + question[0];
    fieldset.appendChild(legend);

    question[1].forEach((option, optionIndex) => {
      const label = document.createElement("label");
      const input = document.createElement("input");

      input.type = "radio";
      input.name = "question" + questionIndex;
      input.value = optionIndex;
      input.required = false;

      label.appendChild(input);
      label.appendChild(document.createTextNode(" " + option));
      fieldset.appendChild(label);
    });

    questionsContainer.appendChild(fieldset);
  });

  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let score = 0;
    correctionsList.replaceChildren();

    quizQuestions.forEach((question, questionIndex) => {
      const selected = quizForm.querySelector(
        'input[name="question' + questionIndex + '"]:checked'
      );
      const isCorrect = selected !== null &&
        Number(selected.value) === question[2];

      if (isCorrect) score++;

      const correction = document.createElement("li");
      correction.className = isCorrect ? "ok" : "ko";
      correction.textContent =
        (questionIndex + 1) + ". " +
        (isCorrect ? "Correct" : "Incorrect") +
        " — correct answer: " + question[1][question[2]];
      correctionsList.appendChild(correction);
    });

    const scoreOutOfTwenty = (score * 20 / quizQuestions.length).toFixed(1);
    resultElement.textContent =
      "Your result: " + score + "/" + quizQuestions.length +
      " — " + scoreOutOfTwenty + "/20.";
  });
}

/* Contact form: validate the message and open the visitor's email app. */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const feedback = document.getElementById("formMsg");

    if (message.length < 10) {
      feedback.textContent = "Please write a message containing at least 10 characters.";
      feedback.className = "ko";
      return;
    }

    const emailSubject = encodeURIComponent(subject || "Message from personal website");
    const emailBody = encodeURIComponent(
      "Name: " + name + "\nEmail: " + email + "\n\n" + message
    );

    feedback.textContent = "Opening your default email application...";
    feedback.className = "ok";

    window.location.href =
      "mailto:hammamik99@gmail.com?subject=" + emailSubject + "&body=" + emailBody;
  });
}
