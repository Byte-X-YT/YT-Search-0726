async function search(query) {
  if (!query || query.trim().length === 0) {
    console.warn('Leerer Suchbegriff');
    return [];
  }

  try {
    // Use Searx API with CORS proxy to bypass CORS restrictions
    const corsProxy = 'https://cors-anywhere.herokuapp.com/';
    const searxApi = 'https://searx.info/api/search';
    
    const params = new URLSearchParams({
      q: query,
      format: 'json',
      language: 'de'
    });

    // First try with CORS proxy
    const response = await fetch(`${corsProxy}${searxApi}?${params.toString()}`, {
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0'
      }
    });

    if (!response.ok) {
      throw new Error(`API-Fehler: ${response.status}`);
    }

    const data = await response.json();
    
    // Extract results from Searx API response
    return (data.results || []).map(result => ({
      title: result.title || '',
      url: result.url || '',
      snippet: result.content || ''
    }));
  } catch (error) {
    console.error('Suchfehler:', error);
    // Fallback: Try direct Searx without proxy (may fail due to CORS)
    try {
      const params = new URLSearchParams({
        q: query,
        format: 'json',
        language: 'de'
      });
      
      const response = await fetch(`https://searx.info/api/search?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        return (data.results || []).map(result => ({
          title: result.title || '',
          url: result.url || '',
          snippet: result.content || ''
        }));
      }
    } catch (fallbackError) {
      console.error('Fallback search auch fehlgeschlagen:', fallbackError);
    }
    
    return [];
  }
}
