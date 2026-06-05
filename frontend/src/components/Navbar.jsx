function Navbar({ setShowHistory }) {
  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm"
      style={{
        background: "linear-gradient(90deg, #0d6efd, #4dabf7)",
      }}
    >
      <div className="container">
        <span className="navbar-brand fw-bold text-white">
          Health Prediction System
        </span>

        <button className="btn btn-light" onClick={() => setShowHistory(true)}>
          History
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
