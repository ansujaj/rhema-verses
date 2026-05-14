import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import CategoryList from './components/CategoryList.jsx';
import VersesByCategory from './components/VersesByCategory.jsx';
import RandomVerse from './components/RandomVerse.jsx';
import './App.css';

function App() {
  const [view, setView] = useState('categories');
  const [selectedCategory, setSelectedCategory] = useState(null);

  function handleSelectCategory(category) {
    setSelectedCategory(category);
    setView('verses');
  }

  function renderView() {
    switch (view) {
      case 'categories':
        return <CategoryList onSelectCategory={handleSelectCategory} />;
      case 'verses':
        return (
          <VersesByCategory
            category={selectedCategory}
            onBack={() => setView('categories')}
          />
        );
      case 'random':
        return <RandomVerse />;
      default:
        return <CategoryList onSelectCategory={handleSelectCategory} />;
    }
  }

  return (
    <div className="app">
      <Navbar setView={setView} />
      <main className="container">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
