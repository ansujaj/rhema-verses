import { useState, useEffect } from 'react';

function RandomVerse() {
  const [verse, setVerse] = useState(null);

  function fetchRandom() {
    fetch('/api/verses/random')
      .then(res => res.json())
      .then(data => setVerse(data))
      .catch(err => console.error('Failed to load random verse:', err));
  }

  useEffect(() => {
    fetchRandom();
  }, []);

  function formatCategoryName(cat) {
    return cat.replace(/([A-Z])/g, ' $1').trim();
  }

  if (!verse) return <p>Loading...</p>;

  return (
    <div className="random-verse">
      <h2>Daily Rhema Word</h2>
      <p className="subtitle">A word from God for you today</p>
      <div className="verse-card featured">
        <p className="verse-text">"{verse.text}"</p>
        <p className="verse-reference">— {verse.reference}</p>
        <span className="verse-category">{formatCategoryName(verse.category)}</span>
      </div>
      <button className="refresh-btn" onClick={fetchRandom}>
        Get Another Verse
      </button>
    </div>
  );
}

export default RandomVerse;
