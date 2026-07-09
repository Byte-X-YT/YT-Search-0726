async function search(query) {
  if (!query || query.trim().length === 0) {
    console.warn('Leerer Suchbegriff');
    return [];
  }

  try {
    const apiUrl = 'https://searx.info/api/search';

    const params = new URLSearchParams({
      q: query,
      format: 'json',
      language: 'de'
    });

    const response = await fetch(`${apiUrl}?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`API-Fehler: ${response.status}`);
    }

    const data = await response.json();
    
    // Extrahiere die results aus der API-Response
    return (data.results || []).map(result => ({
      title: result.title || '',
      url: result.url || '',
      snippet: result.content || ''
    }));
  } catch (error) {
    console.error('Suchfehler:', error);
    return [];
  }
}
