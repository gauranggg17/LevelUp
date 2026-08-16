import { PRESET_TOPICS } from '../data/presetTopics';

/**
 * Generate a short lesson and a 5-question multiple choice quiz for a given topic.
 * Uses Gemini API if an API key is available, or gracefully falls back to preset/mock generation.
 */
export const generateTopicLessonAndQuiz = async (topicTitle, customApiKey = '') => {
  const apiKey = customApiKey || localStorage.getItem('levelup_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';

  // 1. Check if topic matches one of our preset topics
  const normalizedTitle = topicTitle.trim().toLowerCase();
  const presetMatch = PRESET_TOPICS.find(t => 
    t.title.toLowerCase() === normalizedTitle || 
    t.id === normalizedTitle || 
    normalizedTitle.includes(t.title.toLowerCase())
  );

  // If no API key provided, return preset if matched, otherwise generate dynamic mock content
  if (!apiKey) {
    // Artificial delay to simulate real network/LLM loading experience
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (presetMatch) {
      return {
        isFallback: true,
        source: 'preset',
        topic: presetMatch
      };
    }
    
    return {
      isFallback: true,
      source: 'generated_mock',
      topic: generateMockTopicData(topicTitle)
    };
  }

  // 2. Call Gemini API if key is present
  try {
    const prompt = `
You are an expert educational AI generator for a college learning platform named LevelUp.
Generate a concise, high-quality lesson and exactly 5 multiple choice quiz questions for the topic: "${topicTitle}".

Respond ONLY with a single valid JSON object (no markdown code fences, no extra commentary) matching this exact schema:

{
  "id": "${topicTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}",
  "title": "${topicTitle}",
  "category": "General Knowledge",
  "icon": "BookOpen",
  "color": "from-purple-500 to-indigo-600",
  "description": "Short 1-sentence summary of ${topicTitle}",
  "estimatedTime": "3 min read",
  "xpReward": 250,
  "difficulty": "Intermediate",
  "lesson": {
    "title": "Mastering ${topicTitle}",
    "summary": "Brief summary of key concepts in ${topicTitle}.",
    "sections": [
      {
        "heading": "1. Overview & Fundamentals",
        "content": "Detailed explanation of core concept 1."
      },
      {
        "heading": "2. Core Principles & Mechanisms",
        "content": "Detailed explanation of core concept 2."
      },
      {
        "heading": "3. Applications & Practical Examples",
        "content": "Detailed explanation of core concept 3."
      }
    ],
    "keyTakeaways": [
      "Takeaway 1",
      "Takeaway 2",
      "Takeaway 3",
      "Takeaway 4"
    ]
  },
  "quiz": [
    {
      "id": 1,
      "question": "Clear, challenging question 1 about ${topicTitle}?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "Detailed explanation why Option A is correct."
    },
    {
      "id": 2,
      "question": "Question 2?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 1,
      "explanation": "Detailed explanation for question 2."
    },
    {
      "id": 3,
      "question": "Question 3?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 2,
      "explanation": "Detailed explanation for question 3."
    },
    {
      "id": 4,
      "question": "Question 4?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 3,
      "explanation": "Detailed explanation for question 4."
    },
    {
      "id": 5,
      "question": "Question 5?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "Detailed explanation for question 5."
    }
  ]
}
`;

    // Try Gemini 2.5 Flash model endpoint
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }]
            }
          ],
          generationConfig: {
            temperature: 0.4,
            responseMimeType: "application/json"
          }
        })
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.warn('Gemini API call failed with status:', response.status, errText);
      throw new Error(`API response error: ${response.status}`);
    }

    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      throw new Error('Empty response from LLM');
    }

    // Clean JSON response if wrapped in Markdown block
    const cleanedText = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
    const parsedData = JSON.parse(cleanedText);

    return {
      isFallback: false,
      source: 'gemini_api',
      topic: parsedData
    };
  } catch (error) {
    console.error('LLM API generation error, falling back to mock generator:', error);
    // Return fallback content on API error so app never breaks
    if (presetMatch) {
      return {
        isFallback: true,
        source: 'preset_fallback',
        error: error.message,
        topic: presetMatch
      };
    }
    return {
      isFallback: true,
      source: 'generated_mock_fallback',
      error: error.message,
      topic: generateMockTopicData(topicTitle)
    };
  }
};

/**
 * Generates dynamic fallback data for topics that aren't pre-built when no API key is set.
 */
function generateMockTopicData(title) {
  const cleanTitle = title.trim();
  const slug = cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return {
    id: slug,
    title: cleanTitle,
    category: 'Custom Topic',
    icon: 'Sparkles',
    color: 'from-violet-500 to-purple-600',
    description: `Comprehensive study guide and quiz on ${cleanTitle}.`,
    estimatedTime: '3 min read',
    xpReward: 250,
    difficulty: 'Intermediate',
    lesson: {
      title: `Introduction to ${cleanTitle}`,
      summary: `${cleanTitle} is an essential domain concept combining key theoretical foundations and practical applications.`,
      sections: [
        {
          heading: `1. Fundamentals of ${cleanTitle}`,
          content: `${cleanTitle} represents a cornerstone subject in modern study. Understanding its core components enables effective problem-solving and technical mastery.`
        },
        {
          heading: `2. Key Architectural & Logical Concepts`,
          content: `When working with ${cleanTitle}, key mechanisms dictate how elements interact. Identifying primary patterns ensures optimal real-world execution.`
        },
        {
          heading: `3. Practical Applications & Industry Usage`,
          content: `From academic research to production workflows, ${cleanTitle} is widely adopted to optimize performance, accuracy, and scalability.`
        }
      ],
      keyTakeaways: [
        `Mastering ${cleanTitle} requires understanding core principles.`,
        `Consistent practice helps solidify foundational knowledge.`,
        `Analyzing real-world scenarios improves retention.`,
        `Completing quizzes reinforces memory and earns LevelUp XP!`
      ]
    },
    quiz: [
      {
        id: 1,
        question: `What is the primary objective of studying ${cleanTitle}?`,
        options: [
          `To build foundational mastery and apply core principles effectively`,
          `To ignore standard practices and skip essential rules`,
          `To increase technical debt and slow down systems`,
          `To replace all database tables with text files`
        ],
        correctIndex: 0,
        explanation: `The main goal of studying ${cleanTitle} is building domain knowledge and applying best practices.`
      },
      {
        id: 2,
        question: `Which of the following best describes a core characteristic of ${cleanTitle}?`,
        options: [
          `Random unstructured behavior`,
          `Structured methodology designed for reliability and consistency`,
          `Only applicable to 1980s hardware`,
          `Deprecated technology`
        ],
        correctIndex: 1,
        explanation: `${cleanTitle} relies on structured, reproducible principles to achieve consistent performance.`
      },
      {
        id: 3,
        question: `When applying ${cleanTitle} in practice, what should be prioritized?`,
        options: [
          `Short-term hacks`,
          `Clear logic, proper testing, and scalability`,
          `Deleting documentation`,
          `Bypassing security checks`
        ],
        correctIndex: 1,
        explanation: `Prioritizing clear logic and scalability ensures robust long-term outcomes.`
      },
      {
        id: 4,
        question: `How does knowledge of ${cleanTitle} benefit software and academic projects?`,
        options: [
          `It causes memory leaks`,
          `It improves efficiency, system understanding, and problem resolution`,
          `It requires extra hardware purchases`,
          `It hides syntax errors`
        ],
        correctIndex: 1,
        explanation: `Deep understanding of ${cleanTitle} equips developers and scholars to design better solutions.`
      },
      {
        id: 5,
        question: `What is the best way to verify your comprehension of ${cleanTitle}?`,
        options: [
          `Guessing randomly without reading`,
          `Testing yourself with 5-question quizzes and reviewing feedback`,
          `Closing the tab immediately`,
          `Memorizing single keywords out of context`
        ],
        correctIndex: 1,
        explanation: `Active retrieval testing via interactive quizzes is scientifically proven to boost long-term retention!`
      }
    ]
  };
}
