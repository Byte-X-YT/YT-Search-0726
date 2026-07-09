class SearchUI {
  constructor(config = {}) {
    this.searchEngine = new SearchEngine(config);
    this.resultsContainer = document.getElementById('results');
    this.searchInput = document.getElementById('search-input');
    this.searchButton = document.getElementById('search-button');

    this.init();
  }

  init() {
    if (this.searchButton) {
      this.searchButton.addEventListener('click', () => this.handleSearch());
    }

    if (this.searchInput) {
      this.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.handleSearch();
        }
      });
    }
  }

  async handleSearch() {
    const query = this.searchInput.value.trim();

    if (!query) {
      this.resultsContainer.innerHTML =
        '<p class="error">Bitte gib einen Suchbegriff ein.</p>';
      return;
    }

    this.resultsContainer.innerHTML = '<p class="loading">Suche läuft...</p>';

    const results = await this.searchEngine.search(query);
    this.displayResults(results, query);
  }

  displayResults(results, query) {
    if (results.length === 0) {
      this.resultsContainer.innerHTML =
        `<p class="no-results">Keine Ergebnisse für "${query}" gefunden.</p>`;
      return;
    }

    let html = `<p class="result-count">Gefunden: ${results.length} Ergebnisse</p>`;
    html += '<ul class="result-list">';

    results.forEach(result => {
      html += `
        <li class="result-item">
          <a href="${result.url}" target="_blank" class="result-title">
            ${this.escapeHtml(result.title)}
          </a>
          <p class="result-snippet">${this.escapeHtml(result.snippet)}</p>
          <a href="${result.url}" target="_blank" class="result-url">
            ${result.url}
          </a>
        </li>
      `;
    });

    html += '</ul>';
    this.resultsContainer.innerHTML = html;
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
