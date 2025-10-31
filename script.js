let mode = "joke";
const displayArea = document.getElementById("displayArea");
const getNewBtn = document.getElementById("getNew");
const copyBtn = document.getElementById("copyBtn");
const jokeMode = document.getElementById("jokeMode");
const quoteMode = document.getElementById("quoteMode");

jokeMode.addEventListener("click", () => {
  mode = "joke";
  displayArea.textContent = "Click 'Get New' to see a random joke!";
});

quoteMode.addEventListener("click", () => {
  mode = "quote";
  displayArea.textContent = "Click 'Get New' to see a motivational quote!";
});

getNewBtn.addEventListener("click", async () => {
  displayArea.textContent = "Loading...";
  try {
    if (mode === "joke") {
      const res = await fetch("https://official-joke-api.appspot.com/random_joke");
      const data = await res.json();
      displayArea.textContent = `${data.setup} 😂\n${data.punchline}`;
    } else {
      const res = await fetch("https://api.quotable.io/random");
      const data = await res.json();
      displayArea.textContent = `"${data.content}"\n— ${data.author}`;
    }
  } catch (error) {
    displayArea.textContent = "Oops! Something went wrong.";
  }
});

copyBtn.addEventListener("click", async () => {
  const text = displayArea.textContent;
  try {
    await navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  } catch (err) {
    alert("Failed to copy text.");
  }
});
