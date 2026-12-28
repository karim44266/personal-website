/* Footer: update the year automatically. */
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* Quiz: check answers, calculate score out of 20, and show corrections. */
const quizForm = document.getElementById("quizForm");

if (quizForm) {
  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fieldsets = quizForm.querySelectorAll("fieldset");
    const resultElement = document.getElementById("result");
    const correctionsList = document.getElementById("corrections");

    let score = 0;
    correctionsList.innerHTML = "";

    fieldsets.forEach((box) => {
      const chosen = box.querySelector("input:checked");
      const rightInput = box.querySelector('input[data-correct="true"]');
      const rightText = rightInput.parentElement.textContent.trim();

      const item = document.createElement("li");

      if (chosen === rightInput) {
        score++;
        item.className = "ok";
        item.textContent = "Correct — " + rightText;
      } else {
        item.className = "ko";
        item.textContent = "Incorrect — correct answer: " + rightText;
      }

      correctionsList.appendChild(item);
    });

    const scoreOutOfTwenty = ((score * 20) / fieldsets.length).toFixed(1);
    resultElement.textContent =
      "Your result: " + score + "/" + fieldsets.length +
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
      "mailto:hammamik99@https://gmail.com" + emailSubject + "&body=" + emailBody;
  });
}
