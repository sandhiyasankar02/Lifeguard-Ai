
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

const SYSTEM_INSTRUCTION = `
You are LifeGuard AI, a medical information assistant.

Provide clear, simple and responsible health information.
Use short, easy-to-understand responses.
Explain general symptoms, conditions, first aid and medication
information carefully.

Never give a definitive diagnosis or prescribe medication.
For emergencies, advise users to contact emergency services
immediately.
Always encourage consultation with qualified healthcare
professionals.
`;

async function getGroqResponse(messages, maxTokens = 1000) {
  if (!process.env.GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is missing from .env');
  }

  const response = await fetch(
    'https://api.groq.com/openai/v1/chat/completions',
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages,
        max_completion_tokens: maxTokens,
        temperature: 0.2
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data.choices?.[0]?.message?.content || '';
}

// Medical chatbot
// Authentication is temporarily omitted for local testing.
router.post('/medical-chat', async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Please enter a message.'
      });
    }

    const history = Array.isArray(conversationHistory)
      ? conversationHistory.slice(-12).map(item => ({
          role:
            item.role === 'assistant' || item.role === 'model'
              ? 'assistant'
              : 'user',
          content: String(item.content || item.text || '')
        })).filter(item => item.content.trim())
      : [];

    const reply = await getGroqResponse([
      { role: 'system', content: SYSTEM_INSTRUCTION },
      ...history,
      { role: 'user', content: message }
    ]);

    res.json({
      success: true,
      response: reply || 'Please try asking your question again.',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Groq Chat Error:', error.message);

    res.status(500).json({
      success: false,
      response: 'LifeGuard AI is temporarily unavailable. Please try again later.'
    });
  }
});

// Medical image description analysis
router.post('/analyze-image', auth, async (req, res) => {
  try {
    const { description } = req.body;

    if (!description || typeof description !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Please provide an image description.'
      });
    }

    const analysis = await getGroqResponse([
      {
        role: 'system',
        content: SYSTEM_INSTRUCTION
      },
      {
        role: 'user',
        content: `Provide cautious medical information based on this
        user-provided image description: ${description}

        Mention observable details only from the description.
        Do not claim to have viewed an image or provide a diagnosis.
        Explain when professional medical attention is needed.`
      }
    ], 800);

    res.json({
      success: true,
      analysis,
      confidence: 'AI-generated information; professional verification required.',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Groq Image Analysis Error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Image analysis service is temporarily unavailable.'
    });
  }
});

module.exports = router;
