import { NCMResult } from '../types';
import ResultCard from './ResultCard';

interface ResultsListProps {
  results: NCMResult[];
  searchTerm: string;
}

const ResultsList: React.FC<ResultsListProps> = ({ results, searchTerm }) => {
  if (!results || results.length === 0) {
    return (
      <div className="no-results">
        <h3>Nenhum resultado encontrado</h3>
        <p>Não foi possível encontrar classificações NCM para "{searchTerm}"</p>
      </div>
    );
  }

  return (
    <div className="results-list">
      <div className="results-header">
        <h2>Resultados para "{searchTerm}"</h2>
        <p className="results-count">
          {results.length} classificaç{results.length === 1 ? 'ão' : 'ões'} encontrada{results.length === 1 ? '' : 's'}
        </p>
      </div>
      
      <div className="results-grid">
        {results.map((result, index) => (
          <div key={`${result.ncm_code}-${index}`} className="result-item">
            <div className="result-rank">#{index + 1}</div>
            <ResultCard result={result} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultsList;
