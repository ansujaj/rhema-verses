import { useState, useEffect } from 'react';

function VersesByCategory({ category, onBack }) {
  const [verses, setVerses] = useState([]);

  useEffect(() => {
    fetch(`/api/verses/${category}`)
      .then(res => res.json())
      .then(data => setVerses(data))
      .catch(err => console.error('Failed to load verses:', err));
  }, [category]);

  function formatCategoryName(cat) {
    return cat.replace(/([A-Z])/g, ' $1').trim();
  }

  return (
    <div className="verses-view">
      <button className="back-btn" onClick={onBack}>← Back to Categories</button>
      <h2>{formatCategoryName(category)}</h2>
      <div className="verses-list">
        {verses.map((verse, index) => (
          <div key={index} className="verse-card">
            <p className="verse-text">"{verse.text}"</p>
            <p className="verse-reference">— {verse.reference}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VersesByCategory;
