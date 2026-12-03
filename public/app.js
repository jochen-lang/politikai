
const form = document.getElementById("chat-form");
const input = document.getElementById("question");
const messages = document.getElementById("messages");

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = "message " + type;
  message.textContent = text;
  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
  return message;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const question = input.value.trim();

  if (!question) return;

  addMessage(question, "user");
  input.value = "";
  input.disabled = true;

  const loading = addMessage("PolitikAI denkt nach ...", "bot");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: question
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Ein Fehler ist aufgetreten.");
    }

    loading.textContent = data.answer;

  } catch (error) {
    loading.textContent =
      "Ups! " + error.message;
  } finally {
    input.disabled = false;
    input.focus();
  }
});
