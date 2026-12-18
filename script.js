// String tools assignment: buttons read #inputpara and display results in #result.
const textInput = document.getElementById("inputpara");
const result = document.getElementById("result");

function countLetters(text, pattern) {
  return (text.match(pattern) || []).length;
}

function titleCase(text) {
  return text.toLowerCase().replace(/\b([a-z])/g, (letter) => letter.toUpperCase());
}

function runAction(action) {
  const text = textInput.value;
  let output;

  switch (action) {
    case "capitalize":
      output = text.length ? text[0].toUpperCase() + text.slice(1) : "Enter some text first.";
      break;
    case "lowercase":
      output = text.toLowerCase();
      break;
    case "titlecase":
      output = titleCase(text);
      break;
    case "spaces":
      output = `Spaces: ${countLetters(text, / /g)}`;
      break;
    case "hyphens":
      output = text.replace(/\s+/g, "-");
      break;
    case "lines":
      output = `Lines: ${text.length === 0 ? 0 : text.split(/\r\n|\r|\n/).length}`;
      break;
    case "vowels":
      output = `Vowels: ${countLetters(text, /[aeiou]/gi)}`;
      break;
    case "consonants":
      output = `Consonants: ${countLetters(text, /[a-z]/gi) - countLetters(text, /[aeiou]/gi)}`;
      break;
    case "reverse":
      output = [...text].reverse().join("");
      break;
    case "palindrome": {
      const cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, "");
      output = cleaned.length > 0 && cleaned === [...cleaned].reverse().join("")
        ? "This is a palindrome."
        : "This is not a palindrome.";
      break;
    }
    case "sort":
      output = [...text].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" })).join("");
      break;
    case "reverseWords":
      output = text.trim().split(/\s+/).filter(Boolean).reverse().join(" ");
      break;
    default:
      output = "Unknown operation.";
  }

  result.textContent = output;
}

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => runAction(button.dataset.action));
});

document.getElementById("clearButton").addEventListener("click", () => {
  textInput.value = "";
  result.textContent = "Your result will appear here.";
  textInput.focus();
});
