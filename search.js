class SearchEngine {
  constructor(config = {}) {
    this.provider = config.provider || 'duckduckgo';
    this.apiEndpoint = 'https://api.duckduckgo.com/';
  }

  async search(query) {
    if (!query || query.trim().length === 0) {
      return [];
    }

    try {
      const response = await fetch(
        `${this.apiEndpoint}?q=${encodeURIComponent(query)}&format=json`
      );
      const data = await response.json();
      return this.formatResults(data);
    } catch (error) {
      console.error('Suchfehler:', error);
      return [];
    }
  }

  formatResults(data) {
    // DuckDuckGo gibt Results und RelatedTopics zurück
    const results = [];

    // Normale Suchergebnisse
    if (data.Results && data.Results.length > 0) {
      data.Results.forEach(result => {
        results.push({
          title: result.Text,
          url: result.FirstURL,
          snippet: result.Text
        });
      });
    }

    // Verwandte Themen (Optional)
    if (data.RelatedTopics && data.RelatedTopics.length > 0) {
      data.RelatedTopics.slice(0, 3).forEach(topic => {
        if (topic.FirstURL) {
          results.push({
            title: topic.Text,
            url: topic.FirstURL,
            snippet: topic.Text
          });
        }
      });
    }

    return results;
  }
}
