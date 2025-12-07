const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

// Usamos un proxy CORS para desarrollo
const CORS_PROXY = 'https://corsproxy.io/?';

export interface SongRecommendation {
  songName: string;
  artistName: string;
  reason?: string;
}

export const getMoodBasedRecommendations = async (
  mood: string,
  count: number = 20
): Promise<SongRecommendation[]> => {
  try {
    const url = 'https://api.openai.com/v1/chat/completions';
    
    const response = await fetch(CORS_PROXY + encodeURIComponent(url), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are a music expert who recommends songs based on moods. 
            Always respond with ONLY a valid JSON array of song objects. 
            Each object must have "songName" and "artistName" fields.
            Recommend a diverse mix of popular and lesser-known songs that match the mood.
            Include various genres and eras when appropriate.
            Make sure all song titles and artist names are spelled correctly.`,
          },
          {
            role: 'user',
            content: `Recommend ${count} songs that match a "${mood}" mood. 
            Return ONLY a JSON array with this exact format:
            [{"songName": "Song Title", "artistName": "Artist Name"}, ...]
            No other text, no markdown, just the JSON array.`,
          },
        ],
        temperature: 0.8,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenAI API Error:', errorText);
      throw new Error(`OpenAI API Error: ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;

    // Limpia el contenido antes de parsear
    let cleanContent = content.trim();
    
    // Remueve markdown code blocks si existen
    if (cleanContent.startsWith('```')) {
      cleanContent = cleanContent.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    }

    const recommendations = JSON.parse(cleanContent);

    return recommendations;
  } catch (error) {
    console.error('Error getting OpenAI recommendations:', error);
    throw error;
  }
};