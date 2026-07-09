async function search(query) {
  if (!query || query.trim().length === 0) {
    console.warn('Leerer Suchbegriff');
    return [];
  }

  try {
    // Use DuckDuckGo API - CORS-friendly and works from browsers
    const apiUrl = 'https://api.duckduckgo.com/';

    const params = new URLSearchParams({
      q: query,
      format: 'json',
      no_html: 1
    });

    const response = await fetch(`${apiUrl}?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`API-Fehler: ${response.status}`);
    }

    const data = await response.json();
    
    // Transform DuckDuckGo results to our format
    const results = [];
    
    // Add abstract result if available
    if (data.AbstractText && data.AbstractURL) {
      results.push({
        title: data.Heading || query,
        url: data.AbstractURL,
        snippet: data.AbstractText
      });
    }
    
    // Add related topics
    if (data.RelatedTopics && Array.isArray(data.RelatedTopics)) {
      data.RelatedTopics.slice(0, 8).forEach(topic => {
        if (topic.FirstURL && topic.Text) {
          results.push({
            title: topic.Text.split(' - ')[0] || 'Result',
            url: topic.FirstURL,
            snippet: topic.Text || ''
          });
        }
      });
    }
    
    return results.length > 0 ? results : [];
  } catch (error) {
    console.error('Suchfehler:', error);
    return [];
  }
}
