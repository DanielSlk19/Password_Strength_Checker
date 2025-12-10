const passwordInput = document.getElementById("password");
const progressBar = document.getElementById("progress-bar");
const strengthText = document.getElementById("strength");
const feedbackList = document.getElementById("feedback");
const toggleBtn = document.getElementById("toggle");

toggleBtn.onclick = () => {
  passwordInput.type =
    passwordInput.type === "password" ? "text" : "password";
  toggleBtn.textContent =
    passwordInput.type === "password" ? "Show" : "Hide";
};

passwordInput.addEventListener("input", async () => {
  const res = await fetch("/check-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password: passwordInput.value })
  });

  const data = await res.json();

  const percent = (data.score / 5) * 100;
  progressBar.style.width = percent + "%";
  progressBar.style.background =
    data.score < 3 ? "red" : data.score === 3 ? "orange" : "green";

  strengthText.textContent = data.strength;

  feedbackList.innerHTML = "";
  data.feedback.forEach(f => {
    const li = document.createElement("li");
    li.textContent = f;
    feedbackList.appendChild(li);
  });
});
