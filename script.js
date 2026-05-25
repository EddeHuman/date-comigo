// ==========================
// CONFIGURAÇÃO EMAILJS
// ==========================

emailjs.init({
  publicKey: "lFw8OI6iYjLsuugxv",
});

// ==========================

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const questionScreen = document.getElementById("question-screen");
const bookingScreen = document.getElementById("booking-screen");
const successScreen = document.getElementById("success-screen");

const bookingForm = document.getElementById("bookingForm");

// Botão NÃO foge do cursor
function moveButton() {
  const maxX = window.innerWidth - 150;
  const maxY = window.innerHeight - 100;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

noBtn.addEventListener("mouseenter", moveButton);
noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("click", moveButton);

// Vai para o formulário
yesBtn.addEventListener("click", () => {
  questionScreen.classList.add("hidden");
  bookingScreen.classList.remove("hidden");
});

// Envio do formulário
bookingForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  try {
    await emailjs.send("service_nipwhi6", "template_9vymiqh", {
      to_email: "edmilsonsimoespt@gmail.com",
      selected_date: date,
      selected_time: time,
    });

    bookingScreen.classList.add("hidden");
    successScreen.classList.remove("hidden");
  } catch (error) {
    alert("Erro ao enviar o pedido. Verifique a configuração do EmailJS.");

    console.error(error);
  }
});
