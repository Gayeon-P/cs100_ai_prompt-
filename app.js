
// 1. Get HTML elements
const promptInput = document.getElementById("promptInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const clearBtn = document.getElementById("clearBtn");

const qualityScore = document.getElementById("qualityScore");
const scoreProgress = document.getElementById("scoreProgress");
const wordCount = document.getElementById("wordCount");
const issueCount = document.getElementById("issueCount");
const tokenCount = document.getElementById("tokenCount");

const resultsContainer = document.getElementById("resultsContainer");
const suggestionsContainer = document.getElementById("suggestionsContainer");


// 2. Analyze prompt
function analyzePrompt() {
  const prompt = promptInput.value.trim();

  // Check if the input is empty
  if (prompt === "") {
    alert("Please enter a prompt first.");
    return;
  }

  // Calculate word count
  const words = prompt.split(/\s+/);
  const totalWords = words.length;

  // Estimate token count
  const estimatedTokens = Math.ceil(prompt.length / 4);

  // Find issues using rules.js
  const issues = [];

  promptRules.forEach((rule) => {
    const hasIssue = rule.keywords.some((keyword) =>
      prompt.toLowerCase().includes(keyword.toLowerCase())
    );

    if (hasIssue) {
      issues.push(rule);
    }
  });

  // Calculate quality score
  let score = 100;

  issues.forEach((issue) => {
    if (issue.severity === "High") {
      score -= 20;
    } else if (issue.severity === "Medium") {
      score -= 10;
    } else if (issue.severity === "Low") {
      score -= 5;
    }
  });

  score = Math.max(0, score);

  // Display metrics
  qualityScore.textContent = score;
  scoreProgress.style.width = score + "%";
  wordCount.textContent = totalWords;
  issueCount.textContent = issues.length;
  tokenCount.textContent = estimatedTokens;

  // Display detected issues
  resultsContainer.innerHTML = "";

  if (issues.length === 0) {
    resultsContainer.innerHTML =
      '<div class="alert alert-success">No issues detected! Your prompt looks clear based on our current rules.</div>';
  } else {
    issues.forEach((issue) => {
      resultsContainer.innerHTML += `
        <div class="card result-card mb-3">
          <div class="card-body">
            <span class="badge bg-warning text-dark">${issue.severity}</span>
            <h5 class="mt-2">${issue.title}</h5>
            <p>${issue.description}</p>
            <small class="text-muted">Category: ${issue.category}</small>
          </div>
        </div>
      `;
    });
  }

  // Display suggestions
  suggestionsContainer.innerHTML = "";

  issues.forEach((issue) => {
    suggestionsContainer.innerHTML += `
      <div class="mb-3">
        <h6>${issue.category}</h6>
        <p>${issue.suggestion}</p>
      </div>
    `;
  });

  if (issues.length === 0) {
    suggestionsContainer.innerHTML =
      "<p>No suggestions at this time. Keep writing clear prompts!</p>";
  }
}


// 3. Analyze button
analyzeBtn.addEventListener("click", analyzePrompt);


// 4. Clear button
clearBtn.addEventListener("click", () => {
  promptInput.value = "";
  qualityScore.textContent = "—";
  scoreProgress.style.width = "0%";
  wordCount.textContent = "0";
  issueCount.textContent = "0";
  tokenCount.textContent = "0";
  resultsContainer.innerHTML = "";
  suggestionsContainer.innerHTML = "";
});
