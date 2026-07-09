/**
 * SearchEngine Klasse
 * Verwaltet die Kommunikation mit der Searx-API
 */
class SearchEngine {
  constructor(config = {}) {
    this.provider = 'searx';
    this.apiEndpoint = 'https://searx.info/api/search';
    this.timeout = config.timeout || 10000; // 10 Sekunden Timeout
  }

  /**
   * Sucht nach einem Query
   * @param {string} query - Der Suchbegriff
   * @returns {Promise<Array>} Array von Suchergebnissen
   */
  async search(query) {
    // Validierung: Ist der Query leer?
    if (!query || query.trim().length === 0) {
      console.warn('Leerer Suchbegriff');
      return [];
    }

    try {
      // API-Anfrage bauen
      const params = new URLSearchParams({
        q: query,
        format: 'json',
        language: 'de' // Deutsche Ergebnisse
      });

      const url = `${this.apiEndpoint}?${params.toString()}`;

      // Fetch mit Timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json'
        }
      });

      clearTimeout(timeoutId);

      // Fehlerbehandlung
      if (!response.ok) {
        throw new Error(`API-Fehler: ${response.status}`);
      }

      const data = await response.json();

      // Ergebnisse formatieren
      return this.formatResults(data);
    } catch (error) {
      console.error('Suchfehler:', error);
      return [];
    }
  }

  /**
   * Formatiert die API-Antwort in ein einheitliches Format
   * @param {Object} data - Die API-Antwort
   * @returns {Array} Formatierte Ergebnisse
   */
  formatResults(data) {
    // Prüfe, ob results existiert
    if (!data.results || !Array.isArray(data.results)) {
      console.warn('Keine Ergebnisse gefunden');
      return [];
    }

    // Mappe die Ergebnisse auf ein einheitliches Format
    return data.results.map(item => ({
      title: item.title || 'Kein Titel',
      url: item.url || '#',
      snippet: item.content || 'Keine Beschreibung verfügbar'
    }));
  }
}
