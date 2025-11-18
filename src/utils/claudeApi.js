// Claude API integration for newsletter generation

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-20250514';

/**
 * Build the prompt for newsletter generation
 */
const buildPrompt = (selectedNews, format, template = {}) => {
  const newsSection = selectedNews.map((item, index) => `
${index + 1}. ${item.title}
   Category: ${item.categories.join(', ')}
   Tags: ${item.tags.join(', ')}
   Summary: ${item.summary}
   ${item.commentary ? `Arti's Note: ${item.commentary}` : ''}
   Source: ${item.source_url}
  `).join('\n');

  const formatInstructions = {
    linkedinPost: `
FORMAT: LinkedIn Post (3000 characters max)
STRUCTURE:
- Opening hook (1-2 sentences)
- 3-5 bullet points highlighting key news
- Brief expert commentary/insight
- Closing question or call-to-action
- 5-7 relevant hashtags at the end

OPTIMIZATION:
- First 3 lines must be compelling (visible before "...see more")
- Use line breaks for readability
- Include emoji sparingly for visual breaks
- Focus on engagement and discussion
`,
    linkedinArticle: `
FORMAT: LinkedIn Article (1000-1500 words)
STRUCTURE:
- Compelling introduction with weekly theme
- Separate section for each news cluster (group related items)
- Expert analysis and industry context throughout
- "Key Takeaways" box at the end
- Conclusion with forward-looking industry outlook
- Professional formatting with headers and subheaders

STYLE:
- Authoritative but accessible
- Technical accuracy with clear explanations
- Industry insights from an ETCS specialist perspective
`,
    substackNewsletter: `
FORMAT: Substack Newsletter (1500-2000 words)
STRUCTURE:
- Personal greeting ("Hello railway enthusiasts,")
- Weekly theme introduction
- Detailed news sections with context
- "What This Means" analysis boxes for key items
- Links to all sources
- Personal sign-off

STYLE:
- Conversational yet professional
- Educational tone
- More detailed technical explanations
- Direct address to readers
`,
    notebookLM: `
FORMAT: NotebookLM Audio-Optimized Markdown
STRUCTURE:
- Conversational opening: "This week in railway news..."
- Clear transitions between topics: "Let's talk about...", "Moving on to...", "Another interesting development..."
- Explanatory context for each item
- Natural, spoken-style language
- Brief recap at the end

OPTIMIZATION FOR AUDIO:
- Shorter sentences
- Avoid complex punctuation
- Spell out abbreviations first time: "European Train Control System, or ETCS"
- Use transitional phrases
- No bullet points or complex formatting
`
  };

  const basePrompt = `You are helping create a weekly railway industry newsletter for Arti, an independent ETCS (European Train Control System) consultant and MIRSE (Member of the Institution of Railway Signal Engineers) member with 12 years of experience in railway signaling and train control systems.

SELECTED NEWS ITEMS:
${newsSection}

NEWSLETTER REQUIREMENTS:
${formatInstructions[format]}

WRITING GUIDELINES:
- Write in Arti's voice: knowledgeable yet approachable ETCS specialist
- Group news by themes when relevant (e.g., "European Infrastructure Updates", "Technology Advances")
- Add industry context and explain the significance of developments
- Include brief expert insights on implications for the railway industry
- Use technical terms correctly but explain them for broader audience
- Maintain professional credibility while being engaging
- Cite sources with inline links where appropriate
- Focus on why these developments matter to railway professionals

TONE: ${template.tone || 'Professional, authoritative, yet accessible and engaging'}

Generate the ${format.replace(/([A-Z])/g, ' $1').toLowerCase()} content now. Return ONLY the formatted content without any meta-commentary or explanations.`;

  return basePrompt;
};

/**
 * Generate newsletter content using Claude API
 */
export const generateNewsletterContent = async (selectedNews, format, apiKey, template = {}) => {
  if (!apiKey) {
    throw new Error('Claude API key is not configured. Please add it in Settings.');
  }

  if (!selectedNews || selectedNews.length === 0) {
    throw new Error('No news items selected. Please select at least 3 items.');
  }

  if (selectedNews.length < 3) {
    throw new Error('Please select at least 3 news items for a quality newsletter.');
  }

  const prompt = buildPrompt(selectedNews, format, template);

  try {
    const response = await fetch(CLAUDE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 4000,
        temperature: 0.7,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to generate content');
    }

    const data = await response.json();
    return data.content[0].text;
  } catch (error) {
    console.error('Claude API Error:', error);
    throw error;
  }
};

/**
 * Generate all newsletter formats at once
 */
export const generateAllFormats = async (selectedNews, apiKey, template = {}, onProgress) => {
  const formats = ['linkedinPost', 'linkedinArticle', 'substackNewsletter', 'notebookLM'];
  const results = {};

  for (let i = 0; i < formats.length; i++) {
    const format = formats[i];
    if (onProgress) {
      onProgress(format, i, formats.length);
    }

    try {
      results[format] = await generateNewsletterContent(selectedNews, format, apiKey, template);
    } catch (error) {
      console.error(`Error generating ${format}:`, error);
      results[format] = `Error generating content: ${error.message}`;
    }

    // Small delay between requests to avoid rate limiting
    if (i < formats.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  return results;
};

/**
 * Extract hashtags from LinkedIn post content
 */
export const extractHashtags = (content) => {
  const hashtagRegex = /#[\w]+/g;
  const matches = content.match(hashtagRegex);
  return matches ? [...new Set(matches)] : [];
};

/**
 * Count words in content
 */
export const countWords = (text) => {
  return text.trim().split(/\s+/).length;
};

/**
 * Estimate reading time in minutes
 */
export const estimateReadingTime = (text) => {
  const words = countWords(text);
  const wordsPerMinute = 200;
  return Math.ceil(words / wordsPerMinute);
};
