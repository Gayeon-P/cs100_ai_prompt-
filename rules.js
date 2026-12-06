
// =====================================
// 1. Get HTML Elements
// =====================================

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


// =====================================
// 2. Helper Functions
// =====================================

// Check whether a phrase exists in the prompt
function containsPhrase(prompt, phrase) {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(prompt);
}


// Find all matching expressions
function findMatches(prompt, expressions) {
  return expressions.filter(expression =>
    containsPhrase(prompt, expression)
  );
}


// Create a diagnostic issue
function createIssue(category, severity, title, description, suggestion) {
  return {
    category,
    severity,
    title,
    description,
    suggestion
  };
}


// =====================================
// 3. Category 1:
// Ambiguity, Vagueness, and
// Unquantified Modifiers
// =====================================

function checkAmbiguity(prompt) {

  const issues = [];

  // 1. Vague expressions
  const vagueWords = [
    "good",
    "better",
    "nice",
    "interesting",
    "appropriate",
    "professional",
    "creative",
    "high quality",
    "great",
    "excellent"
  ];

  const foundVagueWords = findMatches(prompt, vagueWords);

  if (foundVagueWords.length > 0) {
    issues.push(createIssue(
      "Ambiguity & Vagueness",
      "Medium",
      "Vague expressions detected",
      `Your prompt contains subjective expressions: ${foundVagueWords.join(", ")}.`,
      "Replace subjective words with specific descriptions. For example, replace 'interesting' with 'engaging and informative' or explain what makes the result good."
    ));
  }


  // 2. Unquantified modifiers
  const unquantifiedWords = [
    "short",
    "long",
    "several",
    "many",
    "few",
    "some",
    "a lot",
    "brief",
    "detailed",
    "quick",
    "quickly"
  ];

  const foundUnquantified = findMatches(prompt, unquantifiedWords);

  if (foundUnquantified.length > 0) {
    issues.push(createIssue(
      "Ambiguity & Vagueness",
      "Medium",
      "Unquantified modifiers detected",
      `Your prompt uses expressions without measurable requirements: ${foundUnquantified.join(", ")}.`,
      "Specify measurable requirements such as word count, number of examples, sentence count, or time limits. For example, replace 'short summary' with 'summary in 3 sentences.'"
    ));
  }


  // 3. Unclear instructions
  const unclearExpressions = [
    "make it better",
    "improve this",
    "do something creative",
    "make it nice",
    "fix this",
    "make it good",
    "make it interesting"
  ];

  const foundUnclear = findMatches(prompt, unclearExpressions);

  if (foundUnclear.length > 0) {
    issues.push(createIssue( 
      "Ambiguity & Vagueness",
      "High",
      "Unclear instructions detected",
      `Your prompt includes unclear instructions: ${foundUnclear.join(", ")}.`,
      "Explain exactly what you want the AI to improve or create. For example, specify grammar, clarity, sentence structure, design style, or other desired changes."
    ));
  }


  // 4. Missing context
  const missingContextExpressions = [
    "explain this",
    "analyze this",
    "analyze it",
    "fix it",
    "summarize this",
    "describe this",
    "write about this"
  ];

  const foundMissingContext = findMatches(prompt, missingContextExpressions);

  if (foundMissingContext.length > 0) {
    issues.push(createIssue(
      "Ambiguity & Vagueness",
      "High",
      "Potentially missing context",
      `Your prompt contains instructions that may lack context: ${foundMissingContext.join(", ")}.`,
      "Provide the subject, background information, or source material that the AI needs. For example, replace 'analyze this' with 'analyze the customer survey results provided below.'"
    ));
  }

  return issues;
}


// =====================================
// 4. Category 2:
// Conversational Filler,
// Redundant Pleasantries,
// and Token Waste
// =====================================

function checkFiller(prompt) {

  const issues = [];

  // 1. Conversational filler
  const fillerPhrases = [
    "i was wondering if",
    "i just wanted to",
    "you know",
    "to be honest",
    "basically",
    "as a matter of fact",
    "i wanted to ask if",
    "i would like to ask if",
    "could you possibly",
    "i was hoping you could"
  ];

  const foundFiller = findMatches(prompt, fillerPhrases);

  if (foundFiller.length > 0) {
    issues.push(createIssue(
      "Conversational Filler",
      "Low",
      "Unnecessary conversational filler",
      `Your prompt contains conversational filler: ${foundFiller.join(", ")}.`,
      "Use direct instructions instead of unnecessary introductory expressions. For example, replace 'I was wondering if you could help me' with 'Please help me.'"
    ));
  }


  // 2. Redundant pleasantries
  const pleasantries = [
    "i hope you are doing well",
    "i hope this message finds you well",
    "if you don't mind",
    "thank you in advance",
    "thank you so much in advance",
    "sorry to bother you",
    "i would really appreciate it if",
    "please kindly"
  ];

  const foundPleasantries = findMatches(prompt, pleasantries);

  if (foundPleasantries.length > 0) {
    issues.push(createIssue(
      "Conversational Filler",
      "Low",
      "Redundant pleasantries detected",
      `Your prompt contains potentially unnecessary polite expressions: ${foundPleasantries.join(", ")}.`,
      "Remove greetings or excessive polite expressions when they do not contribute to the task. Keep polite language when it is relevant, such as when asking the AI to draft an email."
    ));
  }


  // 3. Repeated words
  const words = prompt.toLowerCase().match(/\b[a-z]+\b/g) || [];

  const stopWords = [
    "the", "and", "for", "with", "that", "this",
    "you", "your", "are", "was", "is", "to",
    "a", "an", "of", "in", "on", "it", "be",
    "as", "or", "but", "if", "from", "please"
  ];

  const meaningfulWords = words.filter(word =>
    !stopWords.includes(word) && word.length > 3
  );

  const repeatedWords = [...new Set(meaningfulWords)].filter(word => {
    return meaningfulWords.filter(item => item === word).length >= 4;
  });

  if (repeatedWords.length > 0) {
    issues.push(createIssue(
      "Conversational Filler",
      "Low",
      "Repeated words detected",
      `Some words appear repeatedly: ${repeatedWords.join(", ")}.`,
      "Review repeated words and replace unnecessary repetition with concise instructions."
    ));
  }


  // 4. Repeated sentences
  const sentences = prompt
    .split(/[.!?]+/)
    .map(sentence => sentence.trim().toLowerCase())
    .filter(Boolean);

  const duplicateSentences = sentences.filter((sentence, index) =>
    sentences.indexOf(sentence) !== index
  );

  if (duplicateSentences.length > 0) {
    issues.push(createIssue(
      "Conversational Filler",
      "Medium",
      "Repeated instructions or sentences",
      "Your prompt appears to contain repeated sentences.",
      "Remove duplicate instructions and combine repeated ideas into one clear statement."
    ));
  }

  return issues;
}


// =====================================
// 5. Category 3:
// Unclear or Missing Output
// Format / Contract Definitions
// =====================================

function checkOutputFormat(prompt) {

  const issues = [];

  // 1. Output format
  const formatPatterns = [
    /\b(table|bullet points|bullet list|numbered list|paragraphs?|essay|report|email|json|csv|markdown|slides|presentation|spreadsheet)\b/i
  ];

  const hasFormat = formatPatterns.some(pattern =>
    pattern.test(prompt)
  );

  if (!hasFormat) {
    issues.push(createIssue(
      "Output Format",
      "Medium",
      "Missing output format",
      "Your prompt does not appear to specify how the response should be organized.",
      "Specify a format such as a paragraph, bullet-point list, table, email, or JSON."
    ));
  }


  // 2. Output length
  const lengthPatterns = [
    /\b\d+\s*(words?|sentences?|paragraphs?|pages?|bullets?|examples?|items?|points?)\b/i,
    /\b(one|two|three|four|five|six|seven|eight|nine|ten)\s+(words?|sentences?|paragraphs?|examples?|items?|points?)\b/i
  ];

  const hasLength = lengthPatterns.some(pattern =>
    pattern.test(prompt)
  );

  if (!hasLength) {
    issues.push(createIssue(
      "Output Format",
      "Low",
      "Missing length requirements",
      "Your prompt does not appear to specify the expected response length.",
      "Add a word count, sentence count, number of paragraphs, or number of examples when length matters."
    ));
  }


  // 3. Output structure
  const structurePatterns = [
    /\b(introduction|conclusion|main body|sections?|headings?|subheadings?|step[- ]by[- ]step|chronological order)\b/i
  ];

  const hasStructure = structurePatterns.some(pattern =>
    pattern.test(prompt)
  );

  if (!hasStructure) {
    issues.push(createIssue(
      "Output Format",
      "Low",
      "Missing structural requirements",
      "Your prompt does not appear to define specific sections or an organization method.",
      "Specify the expected structure, such as an introduction, main points, and conclusion, or organize the response into numbered steps."
    ));
  }


  // 4. Language
  const languagePatterns = [
    /\b(in english|in korean|in spanish|in japanese|in french|in chinese|english only|korean only|bilingual|translate into)\b/i
  ];

  const hasLanguage = languagePatterns.some(pattern =>
    pattern.test(prompt)
  );

  if (!hasLanguage) {
    issues.push(createIssue(
      "Output Format",
      "Low",
      "No explicit language requirement",
      "Your prompt does not explicitly specify the response language.",
      "Specify the desired response language when it matters, such as 'Answer in English.'"
    ));
  }


  // 5. Tone and writing style
  const tonePatterns = [
    /\b(formal|informal|professional|casual|friendly|academic|persuasive|conversational|technical|simple language)\b/i
  ];

  const hasTone = tonePatterns.some(pattern =>
    pattern.test(prompt)
  );

  if (!hasTone) {
    issues.push(createIssue(
      "Output Format",
      "Low",
      "No explicit tone or writing style",
      "Your prompt does not appear to specify the desired tone or writing style.",
      "Add a tone requirement when relevant, such as professional, friendly, academic, or conversational."
    ));
  }


  return issues;
}


// =====================================
// 6. Category 4:
// Overly Complex, Conflicting,
// or Contradictory Statements
// =====================================

function checkComplexity(prompt) {

  const issues = [];

  // 1. Conflicting length instructions
  const conflictPairs = [
    {
      first: /\b(short|brief|concise|very short)\b/i,
      second: /\b(detailed|comprehensive|in-depth|every detail)\b/i,
      message: "Your prompt may request both a short response and a highly detailed explanation."
    },
    {
      first: /\b(formal|professional|academic)\b/i,
      second: /\b(casual|informal|slang)\b/i,
      message: "Your prompt may contain conflicting tone requirements."
    },
    {
      first: /\b(only in english|english only)\b/i,
      second: /\b(korean translation|translate into korean|in korean)\b/i,
      message: "Your prompt may contain conflicting language requirements."
    },
    {
      first: /\b(one sentence|single sentence)\b/i,
      second: /\b(multiple paragraphs|five paragraphs|several paragraphs)\b/i,
      message: "Your prompt may contain conflicting response structure requirements."
    },
    {
      first: /\b(do not use bullet points|no bullet points)\b/i,
      second: /\b(use bullet points|include bullet points|bullet list)\b/i,
      message: "Your prompt may contain conflicting formatting instructions."
    },
    {
      first: /\b(simple words|simple language)\b/i,
      second: /\b(advanced academic vocabulary|complex technical terminology)\b/i,
      message: "Your prompt may contain potentially conflicting language complexity requirements."
    }
  ];

  conflictPairs.forEach(pair => {
    if (pair.first.test(prompt) && pair.second.test(prompt)) {
      issues.push(createIssue(
        "Complexity & Contradictions",
        "High",
        "Potentially conflicting instructions",
        pair.message,
        "Review the conflicting requirements and clarify which instruction has priority. Make sure the length, tone, language, and format requirements are consistent."
      ));
    }
  });


  // 2. Conflicting numerical requirements
  const exactNumbers = [
    ...prompt.matchAll(/\bexactly\s+(\d+)\s+(words?|sentences?|paragraphs?|examples?|items?)\b/gi)
  ];

  const minimumNumbers = [
    ...prompt.matchAll(/\b(at least|minimum of|no fewer than)\s+(\d+)\s+(words?|sentences?|paragraphs?|examples?|items?)\b/gi)
  ];

  exactNumbers.forEach(exact => {
    minimumNumbers.forEach(minimum => {
      const exactValue = Number(exact[1]);
      const minimumValue = Number(minimum[2]);

      const exactUnit = exact[2].toLowerCase();
      const minimumUnit = minimum[3].toLowerCase();

      if (exactUnit === minimumUnit && minimumValue > exactValue) {
        issues.push(createIssue(
          "Complexity & Contradictions",
          "High",
          "Conflicting numerical requirements",
          `Your prompt requests exactly ${exactValue} ${exactUnit}, but also requires at least ${minimumValue} ${minimumUnit}.`,
          "Choose one consistent numerical requirement."
        ));
      }
    });
  });


  // 3. Excessive prompt length
  const words = prompt.trim().split(/\s+/).filter(Boolean);

  if (words.length > 200) {
    issues.push(createIssue(
      "Complexity & Contradictions",
      "Medium",
      "Potentially excessive prompt length",
      `Your prompt contains ${words.length} words. Long prompts may include unnecessary information, although length alone does not mean the prompt is ineffective.`,
      "Review the prompt and remove irrelevant background information, repeated instructions, or details that do not contribute to the task."
    ));
  }


  // 4. Very long sentences
  const sentences = prompt
    .split(/[.!?]+/)
    .filter(sentence => sentence.trim());

  const longSentences = sentences.filter(sentence =>
    sentence.trim().split(/\s+/).length > 50
  );

  if (longSentences.length > 0) {
    issues.push(createIssue(
      "Complexity & Contradictions",
      "Medium",
      "Overly complex sentences",
      `${longSentences.length} sentence(s) contain more than 50 words.`,
      "Break long sentences into shorter instructions. Use bullet points or numbered steps to organize multiple requirements."
    ));
  }


  // 5. Too many task requests
  const taskVerbs = [
    "write",
    "summarize",
    "translate",
    "analyze",
    "compare",
    "explain",
    "create",
    "design",
    "evaluate",
    "research",
    "calculate",
    "review"
  ];

  const taskCount = findMatches(prompt, taskVerbs).length;

  if (taskCount >= 6) {
    issues.push(createIssue(
      "Complexity & Contradictions",
      "Low",
      "Multiple tasks detected",
      `Your prompt contains approximately ${taskCount} different task-related keywords. It may combine several tasks.`,
      "Organize the tasks into numbered steps and separate unrelated requests. Keep related tasks together."
    ));
  }


  return issues;
}


// =====================================
// 7. Analyze Prompt
// =====================================

function analyzePrompt() {

  const prompt = promptInput.value.trim();

  if (prompt === "") {
    alert("Please enter a prompt first.");
    return;
  }

  // Calculate word count
  const words = prompt.split(/\s+/).filter(Boolean);
  const totalWords = words.length;

  // Estimate token count
  const estimatedTokens = Math.ceil(prompt.length / 4);

  // Run all four diagnostic categories
  const issues = [
    ...checkAmbiguity(prompt),
    ...checkFiller(prompt),
    ...checkOutputFormat(prompt),
    ...checkComplexity(prompt)
  ];


  // =====================================
  // 8. Calculate Quality Score
  // =====================================

  let score = 100;

  issues.forEach(issue => {

    if (issue.severity === "High") {
      score -= 15;
    } else if (issue.severity === "Medium") {
      score -= 8;
    } else if (issue.severity === "Low") {
      score -= 3;
    }

  });

  score = Math.max(0, score);


  // =====================================
  // 9. Display Metrics
  // =====================================

  qualityScore.textContent = score;
  scoreProgress.style.width = score + "%";

  wordCount.textContent = totalWords;
  issueCount.textContent = issues.length;
  tokenCount.textContent = estimatedTokens;


  // =====================================
  // 10. Display Diagnostic Results
  // =====================================

  resultsContainer.innerHTML = "";

  if (issues.length === 0) {

    resultsContainer.innerHTML = `
      <div class="alert alert-success">
        No issues detected! Your prompt passed all four diagnostic checks.
      </div>
    `;

  } else {

    issues.forEach(issue => {

      const card = document.createElement("div");
      card.className = "card result-card mb-3";

      const body = document.createElement("div");
      body.className = "card-body";

      const badge = document.createElement("span");

      const badgeColors = {
        High: "bg-danger",
        Medium: "bg-warning text-dark",
        Low: "bg-info text-dark"
      };

      badge.className = `badge ${badgeColors[issue.severity]}`;
      badge.textContent = issue.severity;

      const heading = document.createElement("h5");
      heading.className = "mt-2";
      heading.textContent = issue.title;

      const description = document.createElement("p");
      description.textContent = issue.description;

      const category = document.createElement("small");
      category.className = "text-muted";
      category.textContent = "Category: " + issue.category;

      body.append(badge, heading, description, category);
      card.appendChild(body);

      resultsContainer.appendChild(card);

    });

  }


  // =====================================
  // 11. Display Suggestions
  // =====================================

  suggestionsContainer.innerHTML = "";

  if (issues.length === 0) {

    suggestionsContainer.textContent =
      "No suggestions at this time. Keep writing clear prompts!";

  } else {

    issues.forEach(issue => {

      const section = document.createElement("div");
      section.className = "mb-3";

      const heading = document.createElement("h6");
      heading.textContent = issue.category + ": " + issue.title;

      const suggestion = document.createElement("p");
      suggestion.textContent = issue.suggestion;

      section.append(heading, suggestion);

      suggestionsContainer.appendChild(section);

    });

  }

}


// =====================================
// 12. Button Events
// =====================================

// Analyze Button
analyzeBtn.addEventListener("click", analyzePrompt);


// Clear Button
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
