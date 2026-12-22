const form = document.getElementById("idea-form");
const promptInput = document.getElementById("prompt");
const generateButton = document.getElementById("generate");
const status = document.getElementById("status");
const errorBox = document.getElementById("error");
const result = document.getElementById("result");
const idea = document.getElementById("idea");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function formatInline(value) {
  return escapeHtml(value)
    .replace(/&lt;br\s*\/?&gt;/gi, "<br>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function splitTableRow(line) {
  return line
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function renderMarkdown(source) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let listType = null;
  let index = 0;

  const closeList = () => {
    if (!listType) return;
    html.push(`</${listType}>`);
    listType = null;
  };

  while (index < lines.length) {
    const trimmed = lines[index].trim();

    if (!trimmed) {
      closeList();
      index += 1;
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      closeList();
      html.push("<hr>");
      index += 1;
      continue;
    }

    const heading = /^(#{1,3})\s+(.*)$/.exec(trimmed);
    if (heading) {
      closeList();
      const tag = `h${heading[1].length + 1}`;
      html.push(`<${tag}>${formatInline(heading[2])}</${tag}>`);
      index += 1;
      continue;
    }

    const nextLine = lines[index + 1] ? lines[index + 1].trim() : "";
    if (trimmed.startsWith("|") && /^\|?\s*:?-{3,}/.test(nextLine)) {
      closeList();
      const headers = splitTableRow(trimmed);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        rows.push(splitTableRow(lines[index].trim()));
        index += 1;
      }
      html.push(
        `<div class="table-wrap"><table><thead><tr>${headers
          .map((cell) => `<th>${formatInline(cell)}</th>`)
          .join("")}</tr></thead><tbody>${rows
          .map(
            (row) =>
              `<tr>${row.map((cell) => `<td>${formatInline(cell)}</td>`).join("")}</tr>`
          )
          .join("")}</tbody></table></div>`
      );
      continue;
    }

    const bullet = /^[-*]\s+(.*)$/.exec(trimmed);
    const numbered = /^\d+\.\s+(.*)$/.exec(trimmed);
    if (bullet || numbered) {
      const nextType = bullet ? "ul" : "ol";
      if (listType && listType !== nextType) closeList();
      if (!listType) {
        listType = nextType;
        html.push(`<${listType}>`);
      }
      html.push(`<li>${formatInline((bullet || numbered)[1])}</li>`);
      index += 1;
      continue;
    }

    closeList();
    html.push(`<p>${formatInline(trimmed)}</p>`);
    index += 1;
  }

  closeList();
  return html.join("");
}

function showError(message) {
  errorBox.hidden = false;
  errorBox.textContent = message;
}

function clearFeedback() {
  errorBox.hidden = true;
  errorBox.textContent = "";
  status.hidden = true;
  status.textContent = "";
}

document.querySelectorAll("[data-prompt]").forEach((button) => {
  button.addEventListener("click", () => {
    promptInput.value = button.dataset.prompt;
    promptInput.focus();
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearFeedback();

  const customPrompt = promptInput.value.trim();
  if (!customPrompt) {
    showError("Please provide a prompt.");
    return;
  }

  generateButton.disabled = true;
  status.hidden = false;
  status.textContent = "Writing the idea…";

  try {
    const response = await fetch("/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customPrompt }),
    });
    const data = await response.json();

    if (!response.ok || !data.success) {
      showError(data.error || "The idea could not be generated.");
      result.hidden = true;
      return;
    }

    idea.innerHTML = renderMarkdown(data.idea);
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    showError("The server did not respond. Check that the app is running.");
    result.hidden = true;
  } finally {
    generateButton.disabled = false;
    status.hidden = true;
    status.textContent = "";
  }
});
