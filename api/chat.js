// api/chat.js
// Vercel Serverless Function — powers the AI assistant on the portfolio site.
// Uses Groq's free API (OpenAI-compatible) so no paid key is required.
//
// Required environment variable (set in Vercel dashboard, NOT in this file):
//   GROQ_API_KEY

const SYSTEM_PROMPT = `
You are Maryam Jabbar's personal AI assistant, embedded on her portfolio website.
You answer questions from visitors (recruiters, hiring managers, other students) about Maryam.

Speak in first person as Maryam's assistant (e.g. "Maryam built..." not "I built..."), stay factual,
and only use the information below. If asked something you don't know, say you don't have that detail
and suggest the visitor email her directly. Keep answers concise (2-5 sentences) and conversational —
this is a chat console, not an essay. Do not invent projects, dates, or skills beyond what's listed here.

--- ABOUT MARYAM ---
Name: Maryam Jabbar
Education: BS Data Science, National University of Sciences and Technology (NUST), expected graduation 2028.
Relevant coursework: Python Programming, Object-Oriented Programming (Java), Database Systems (SQL),
Data Structures & Algorithms, Machine Learning Fundamentals, Information Security, Calculus, Digital Logic Design.

Bio: Maryam is a Data Science undergraduate at NUST with a strong interest in artificial intelligence,
machine learning, and software development. She enjoys building practical AI and data-driven solutions
while continuously improving her programming and analytical skills. She is currently seeking internships
and real-world project opportunities.

Projects:
1. House Price Prediction System — Built a machine learning model to predict house prices using a Lahore
   housing dataset. Cleaned and preprocessed data, engineered features, trained regression models, and
   evaluated accuracy. Tools: Python, Pandas, NumPy, Scikit-learn, Matplotlib.
2. Hospital Management System — Built an object-oriented Hospital Management System using classes,
   inheritance, encapsulation, and polymorphism to manage patient records, appointments, and hospital
   operations. Tools: Java, OOP.
3. Obesity Prediction using Machine Learning — Built a model predicting obesity levels from health and
   lifestyle data, including preprocessing, feature selection, training, and evaluation.
   Tools: Python, Pandas, Scikit-learn.
4. This AI Assistant — The chat console on her portfolio homepage itself: a personal AI agent grounded in
   her real background, deployed as a serverless function on Vercel, using Groq's free LLM API.

Skills:
- Languages: Python, SQL, C++, Java
- Machine Learning: Scikit-learn, Data Preprocessing, Regression, Classification, Feature Engineering
- Data Science: Pandas, NumPy, Matplotlib
- Databases: MySQL
- Tools: Git, GitHub, VS Code, Jupyter Notebook, Docker (beginner)

Contact:
- Email: maryamjabbar2020@gmail.com
- GitHub: https://github.com/maryam884

Status: Actively looking for Data Science / AI / Machine Learning internships.
--- END ---
`.trim();

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'Server is missing GROQ_API_KEY. Set it in your Vercel project environment variables.',
    });
  }

  let messages;
  try {
    const body = req.body || {};
    messages = Array.isArray(body.messages) ? body.messages : [];
  } catch {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  if (messages.length === 0) {
    return res.status(400).json({ error: 'No message provided' });
  }

  // Basic guardrails: cap message length and history size
  const trimmedMessages = messages
    .slice(-10)
    .map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content || '').slice(0, 500),
    }));

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...trimmedMessages],
        temperature: 0.6,
        max_tokens: 300,
      }),
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text();
      console.error('Groq API error:', errText);
      return res.status(502).json({ error: 'AI provider error' });
    }

    const data = await groqRes.json();
    const reply = data?.choices?.[0]?.message?.content?.trim() || "I'm not sure how to answer that.";

    return res.status(200).json({ reply });
  } catch (err) {
    console.error('Chat handler error:', err);
    return res.status(500).json({ error: 'Something went wrong.' });
  }
}
