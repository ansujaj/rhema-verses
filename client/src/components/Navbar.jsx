function Navbar({ setView }) {
  return (
    <nav className="navbar">
      <h1 className="navbar-brand" onClick={() => setView('categories')}>
        ✝ Rhema Verses
      </h1>
      <div className="navbar-links">
        <button onClick={() => setView('categories')}>Categories</button>
        <button onClick={() => setView('random')}>Daily Verse</button>
      </div>
    </nav>
  );
}

export default Navbar;
