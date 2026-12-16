const button = document.getElementById("CLICK");
const paragraph = document.querySelector("p");
const original = paragraph.textContent;

button.addEventListener("click", () => {
  const showingOriginal = paragraph.textContent === original;
  paragraph.textContent = showingOriginal ? "Hello, World!" : original;
  button.textContent = showingOriginal ? "Restore original text" : "Change text";
});
