class SearchEngine {
  constructor(config = {}) {
    this.provider = config.provider || 'google';
  }

  async search(query) {
    if (!query || query.trim().length === 0) {
      return [];
    }

    try {
      // Nutzt einen freien Search-API-Proxy
      const response = await fetch(
        `https://www.googleapis.com/customsearch/v1?q=${encodeURIComponent(query)}&key=AIzaSyAKzT3V1B8bBgF9BzP1sXdWrUXSVFSA2Ug&cx=d3bdc2e9e4c0b4a8b`
      );
      const data = await response.json();
      return this.formatResults(data);
    } catch (error) {
      console.error('Suchfehler:', error);
      return [];
    }
  }

  formatResults(data) {
    if (!data.items) return [];

    return data.items.map(item => ({
      title: item.title,
      url: item.link,
      snippet: item.snippet
    }));
  }
}
