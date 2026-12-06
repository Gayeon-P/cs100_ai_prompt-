AI Tools Used During Development

AI-assisted tools were used to help plan the project and determine the steps needed to complete it. They provided step-by-step guidance throughout the development process, including organizing tasks, writing and reviewing JavaScript, HTML, and CSS, and developing prompt-analysis rules. AI tools also helped generate examples of vague prompts and compare them with clearer, more specific versions. All AI suggestions were reviewed and tested locally before being included in the project.

Testing the Sample Prompts

# Weak Prompt Samples

- `Make it better.`
- `Explain this.`
- `I was wondering if you could possibly summarize this article.`
- `Write a report but make it very short and include all details.`
- `Give me several interesting examples.`

# Improved Prompt Samples

- `Improve the grammar, clarity, and sentence structure of the following paragraph while preserving its meaning.`
- `Explain photosynthesis for a middle-school student in three short paragraphs.`
- `Summarize the article below in five bullet points, with no more than 150 words total.`
- `Summarize the article below in three paragraphs. Include the main argument, two supporting details, and the conclusion.`
- `Provide five practical examples of Python list comprehension, with one short explanation for each example.`


Category 1: Ambiguity, Vagueness, and Unquantified Modifiers 
    
    Vague expression --> more specific expression: 
        - write a short summary    -->    write a summary in 3 sentences 
        - make it professional     -->    use formal business language 
        - explain it simply        -->    explain it for a beginner with no technical background 
        - give me serveral example -->    give me 5 examples
        - make it better           -->    improve grammar, clarity, and sentence sturcture. 

    Vague: good, better, nice, professional, interesting
    Unquantified: short, long, several, many, few
    Unclear: make it better, improve this, do something creative
    missing context: explain this, analyze it, fix it 


Category 2: conversational filler, redundant pleasantries, and token waste 

    Unnecessary expression → More concise expression:
        - I was wondering if you could possibly help me → Please help me
        - I would really appreciate it if you could → Please
        - Could you please help me with → Help me with
        - I just wanted to ask if you could → Please
        - First of all, I would like to mention that → First,
        - In my personal opinion, I personally think that → I think that
    
    Conversational filler:
        - I was wondering if
        - I just wanted to
        - You know
        - Basically
        - Actually
        - To be honest
    Redundant pleasantries:
        - I would really appreciate it if
        - If you don't mind
        - Thank you so much in advance
        - Sorry to bother you, but
        - I hope you are doing well
    Repetition:
        - Repeating the same instruction multiple times.
        - Using the same descriptive words repeatedly.
        - Restating the same request in different sentences.

Category 3: Unclear or Missing Output Format / Contract Definitions

    Unclear instruction → More specific instruction:
        - Summarize this article → Summarize this article in 5 bullet points.
        - Explain this topic → Explain this topic in 3 paragraphs.
        - Analyze this data → Present the analysis in a table with 3 columns.
        - Write a report → Write a report with an introduction, 3 main sections, and a conclusion.
        - Give me information about these companies → Create a table with company name, industry, and location.
        - Compare these products → Compare these products based on price, quality, and features.

    Missing format:
        - No specified format (paragraph, bullet points, table, JSON, etc.).
        - No specified length (word count, sentence count, number of paragraphs).
        - No specified structure (introduction, body, conclusion, headings).
        - No specified language.
        - No specified tone or writing style.
        - No specified required components or information.

    Unclear output requirements:
        - Summarize this.
        - Give me information.
        - Analyze the following.
        - Write something about this topic.
        - Create a report.
        - Explain the results.

Category 4: Overly Complex, Conflicting, or Contradictory Statements

    Conflicting instruction → More consistent instruction:
        - Write a detailed explanation in exactly 2 sentences → Explain the topic in 5 detailed paragraphs.
        - Use simple language and advanced technical terminology throughout → Use simple language and explain necessary technical terms.
        - Answer only in English and include a Korean translation → Answer in English first, followed by a Korean translation.
        - Be concise but explain every detail → Explain the most important information concisely.
        - Make it very short but include all the information → Summarize the key information in 3 paragraphs.

    Contradictory instructions:
        - Be brief and extremely detailed.
        - Use only simple words and advanced academic vocabulary.
        - Answer in one sentence and provide a comprehensive explanation.
        - Do not use bullet points and organize everything into bullet points.
        - Write formally and use casual slang throughout.

    Overly complex instructions:
        - Combining multiple unrelated tasks in one prompt.
        - Including too many requirements in a single sentence.
        - Repeating instructions across multiple sections.
        - Providing unnecessary background information.
        - Giving too many constraints without prioritizing them.
        - Including long, complicated sentences that are difficult to understand.
        
    Potentially conflicting requirements:
        - Length requirements (e.g., exactly 100 words and at least 300 words).
        - Tone requirements (e.g., formal and casual).
        - Language requirements (e.g., English only and bilingual response).
        - Formatting requirements (e.g., paragraph only and bullet points).
        - Content requirements (e.g., include every detail but omit unnecessary information).