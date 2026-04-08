import React, { useState, useEffect } from 'react';
import { searchGifs, GiphyResult } from '../../../services/giphy.service';
import styles from './GiphySelector.module.css';
import { Search } from 'lucide-react';

interface GiphySelectorProps {
  onSelect: (url: string) => void;
  selectedUrl?: string;
}

export const GiphySelector: React.FC<GiphySelectorProps> = ({ onSelect, selectedUrl }) => {
  const [query, setQuery] = useState('celebration');
  const [results, setResults] = useState<GiphyResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handler = setTimeout(async () => {
      setLoading(true);
      const data = await searchGifs(query);
      setResults(data);
      setLoading(false);
    }, 500);

    return () => clearTimeout(handler);
  }, [query]);

  return (
    <div className={styles.container}>
      <div className={styles.searchBar}>
        <Search size={18} className={styles.icon} />
        <input 
          type="text" 
          value={query} 
          onChange={(e) => setQuery(e.target.value)} 
          placeholder="Busque um GIF..."
          className={styles.input}
        />
      </div>

      <div className={styles.grid}>
        {results.map((gif) => (
          <button 
            key={gif.id} 
            className={`${styles.gifBtn} ${selectedUrl === gif.images.fixed_height.url ? styles.selected : ''}`}
            onClick={() => onSelect(gif.images.fixed_height.url)}
          >
            <img src={gif.images.preview_gif.url} alt={gif.title} className={styles.gifImg} />
          </button>
        ))}
        {loading && <div className={styles.loader}>Carregando...</div>}
      </div>
    </div>
  );
};
