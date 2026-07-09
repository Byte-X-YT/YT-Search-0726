async function search(query) {
  if (!query || query.trim().length === 0) {
    console.warn('Leerer Suchbegriff');
    return [];
  }

  try {
    const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
    const apiUrl = 'https://searx.info/api/search';

    const params = new URLSearchParams({
      q: query,
      format: 'json',
      language: 'de'
    });

    const response = await fetch(`${proxyUrl}${apiUrl}?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`API-Fehler: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Suchfehler:', error);
    return [];
  }
}