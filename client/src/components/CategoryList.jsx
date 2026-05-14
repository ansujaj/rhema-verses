import { useState, useEffect } from 'react';

function CategoryList({ onSelectCategory }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('/api/verses/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error('Failed to load categories:', err));
  }, []);

  function formatCategoryName(category) {
    return category.replace(/([A-Z])/g, ' $1').trim();
  }

  return (
    <div className="category-list">
      <h2>Scripture Categories</h2>
      <p className="subtitle">Select a category to explore God's Word</p>
      <div className="category-grid">
        {categories.map(cat => (
          <button
            key={cat}
            className="category-card"
            onClick={() => onSelectCategory(cat)}
          >
            {formatCategoryName(cat)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryList;
