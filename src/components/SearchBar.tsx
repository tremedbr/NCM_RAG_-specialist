import { useState } from 'react';

interface SearchBarProps {
  onSearch: (productName: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [productName, setProductName] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (productName.trim() && !isLoading) {
      onSearch(productName.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading) {
      e.preventDefault();
      if (productName.trim()) {
        onSearch(productName.trim());
      }
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-container">
          <input
            type="text"
            value={productName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProductName(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Digite o nome do produto para classificar o NCM..."
            className="search-input"
            disabled={isLoading}
            maxLength={200}
          />
          <button 
            type="submit" 
            className={`search-button ${isLoading ? 'loading' : ''}`}
            disabled={isLoading || !productName.trim()}
          >
            {isLoading ? 'Consultando...' : 'Buscar NCM'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
