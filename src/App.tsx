import { useState } from 'react';
import SearchBar from './components/SearchBar';
import ResultsList from './components/ResultsList';
import LoadingSpinner from './components/LoadingSpinner';
import { searchNCM } from './services/webhookService';
import { NCMResult } from './types';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<NCMResult[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastSearchTerm, setLastSearchTerm] = useState<string>('');

  const handleSearch = async (productName: string) => {
    setIsLoading(true);
    setError(null);
    setResults(null);
    setLastSearchTerm(productName);

    try {
      const response = await searchNCM(productName);
      
      if (response.success && response.data) {
        setResults(response.data);
      } else {
        setError(response.error || 'Erro ao buscar classificação NCM');
      }
    } catch (err) {
      setError('Erro inesperado. Tente novamente.');
      console.error('Erro na busca:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewSearch = () => {
    setResults(null);
    setError(null);
    setLastSearchTerm('');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>NCM Specialist</h1>
        <p>Classificação inteligente de produtos com IA</p>
      </header>

      <main className="app-main">
        <div className="search-section">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          
          {lastSearchTerm && (
            <p className="search-term">
              Buscando por: <strong>"{lastSearchTerm}"</strong>
            </p>
          )}
        </div>

        <div className="results-section">
          {isLoading && <LoadingSpinner />}
          
          {error && (
            <div className="error-container">
              <div className="error-card">
                <h3>Erro na consulta</h3>
                <p>{error}</p>
                <button onClick={handleNewSearch} className="retry-button">
                  Tentar novamente
                </button>
              </div>
            </div>
          )}
          
          {results && results.length > 0 && !isLoading && (
            <div className="result-container">
              <ResultsList results={results} searchTerm={lastSearchTerm} />
              <button onClick={handleNewSearch} className="new-search-button">
                Nova Consulta
              </button>
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 Tremed - NCM Specialist</p>
      </footer>
    </div>
  );
}

export default App;
