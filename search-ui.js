/**
 * SearchEngine Klasse
 * Wrapper für die Such-Funktion
 */
class SearchEngine {
  constructor(config = {}) {
    this.config = config;
  }

  async search(query) {
    return search(query);
  }
}

/**
 * SearchUI Klasse
 * Verwaltet die DOM-Manipulation und Event-Handling
 */
class SearchUI {
  constructor(config = {}) {
    this.engine = new SearchEngine(config);
    this.isSearching = false;

    // DOM-Elemente speichern
    this.searchInput = document.getElementById('search-input');
    this.searchBtn = document.getElementById('search-btn');
    this.resultsContainer = document.getElementById('results-container');
    this.loadingSpinner = document.getElementById('loading');
    this.errorMessage = document.getElementById('error-message');

    // Event-Listener registrieren
    if (this.searchBtn && this.searchInput) {
      this.setupEventListeners();
    }
  }

  /**
   * Registriert alle Event-Listener
   */
  setupEventListeners() {
    // Suchen bei Button-Klick
    this.searchBtn.addEventListener('click', () => this.handleSearch());

    // Suchen bei Enter-Taste
    this.searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.handleSearch();
      }
    });
  }

  /**
   * Verwaltet den Suchprozess
   */
  async handleSearch() {
    const query = this.searchInput.value.trim();

    // Validierung
    if (!query) {
      this.showError('Bitte geben Sie einen Suchbegriff ein');
      return;
    }

    // Doppelte Anfragen verhindern
    if (this.isSearching) return;

    this.isSearching = true;
    this.showLoading();
    this.clearError();

    try {
      // Suche starten
      const results = await this.engine.search(query);

      // Ergebnisse anzeigen
      this.displayResults(results, query);
    } catch (error) {
      console.error('Fehler bei der Suche:', error);
      this.showError('Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.');
    } finally {
      this.isSearching = false;
      this.hideLoading();
    }
  }

  /**
   * Zeigt die Suchergebnisse an
   * @param {Array} results - Array von Suchergebnissen
   * @param {string} query - Der ursprüngliche Suchbegriff
   */
  displayResults(results, query) {
    this.resultsContainer.innerHTML = '';

    // Keine Ergebnisse?
    if (!results || results.length === 0) {
      this.resultsContainer.innerHTML = `
        <div class="no-results">
          <p>Keine Ergebnisse für "<strong>${this.escapeHtml(query)}</strong>" gefunden.</p>
        </div>
      `;
      return;
    }

    // Ergebnis-HTML generieren
    const resultsHtml = results
      .map(
        (result, index) => `
        <div class="result-item" style="animation-delay: ${index * 0.1}s">
          <a href="${this.escapeHtml(result.url)}" target="_blank" class="result-title">
            ${this.escapeHtml(result.title)}
          </a>
          <p class="result-url">${this.escapeHtml(result.url)}</p>
          <p class="result-snippet">${this.escapeHtml(result.snippet)}</p>
        </div>
      `
      )
      .join('');

    this.resultsContainer.innerHTML = resultsHtml;
  }

  /**
   * Zeigt den Loading-Spinner
   */
  showLoading() {
    if (this.loadingSpinner) {
      this.loadingSpinner.style.display = 'block';
    }
  }

  /**
   * Versteckt den Loading-Spinner
   */
  hideLoading() {
    if (this.loadingSpinner) {
      this.loadingSpinner.style.display = 'none';
    }
  }

  /**
   * Zeigt eine Fehlermeldung
   * @param {string} message - Die Fehlermeldung
   */
  showError(message) {
    if (this.errorMessage) {
      this.errorMessage.textContent = message;
      this.errorMessage.style.display = 'block';
    }
  }

  /**
   * Löscht die Fehlermeldung
   */
  clearError() {
    if (this.errorMessage) {
      this.errorMessage.style.display = 'none';
      this.errorMessage.textContent = '';
    }
  }

  /**
   * Escaped HTML-Sonderzeichen für Sicherheit
   * @param {string} text - Der zu escapeende Text
   * @returns {string} Der geeescapte Text
   */
  escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
  }
}

// UI initialisieren, wenn das DOM fertig ist
document.addEventListener('DOMContentLoaded', () => {
  new SearchUI({ provider: 'searx' });
});
