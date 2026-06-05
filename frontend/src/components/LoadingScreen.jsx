function LoadingScreen() {
  return (
    <div className="card mt-3 shadow border-0">
      <div className="card-body text-center p-5">
        <div
          className="spinner-border text-primary mb-3"
          role="status"
          style={{
            width: "4rem",
            height: "4rem",
          }}
        ></div>

        <h4> AI Health Assistant</h4>

        <p className="text-muted">Analyzing health parameters...</p>
      </div>
    </div>
  );
}

export default LoadingScreen;
