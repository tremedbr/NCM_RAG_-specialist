import { NCMResult } from '../types';

interface ResultCardProps {
  result: NCMResult;
}

const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const getScoreColor = (score: number) => {
    // Normaliza o score para decimal se estiver em porcentagem
    const normalizedScore = score > 1 ? score / 100 : score;
    
    if (normalizedScore >= 0.9) return '#4caf50'; // Verde
    if (normalizedScore >= 0.6) return '#ff9800'; // Amarelo/Laranja
    return '#f44336'; // Vermelho
  };

  const getScoreText = (score: number) => {
    // Normaliza o score para decimal se estiver em porcentagem
    const normalizedScore = score > 1 ? score / 100 : score;
    
    if (normalizedScore >= 0.9) return 'Alta confiança';
    if (normalizedScore >= 0.6) return 'Média confiança';
    return 'Baixa confiança';
  };

  // Convertendo score para porcentagem se necessário
  const scorePercentage = result.score > 1 ? result.score : result.score * 100;

  return (
    <div className="result-card">
      <div className="result-header">
        <h2>Resultado da Classificação NCM</h2>
      </div>
      
      <div className="result-content">
        <div className="ncm-info">
          <label>Código NCM:</label>
          <span className="ncm-code">{result.ncm_code}</span>
        </div>
        
        <div className="description-info">
          <label>Descrição:</label>
          <p className="description-text">{result.description}</p>
        </div>
        
        <div className="score-info">
          <label>Confiabilidade da IA:</label>
          <div className="score-container">
            <div className="score-bar-background">
              <div 
                className="score-bar"
                style={{ 
                  width: `${scorePercentage}%`,
                  backgroundColor: getScoreColor(result.score)
                }}
              ></div>
            </div>
            <span className="score-text" style={{ color: getScoreColor(result.score) }}>
              {scorePercentage.toFixed(1)}% - {getScoreText(result.score)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
