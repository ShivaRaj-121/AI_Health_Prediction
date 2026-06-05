function History({ setShowHistory }) {
  const history = JSON.parse(localStorage.getItem("healthHistory") || "[]");

  return (
    <div className="card mt-3 shadow">
      <div className="card-body">
        <button
          className="btn btn-danger mb-3"
          onClick={() => setShowHistory(false)}
        >
          Close
        </button>
        <h3>Prediction History</h3>

        {history.length === 0 ? (
          <p>No history available.</p>
        ) : (
          history.map((item, index) => (
            <div key={index} className="border rounded p-3 mb-3">
              <h5>{item.name}</h5>

              <p>
                <strong>Date:</strong> {item.date}
              </p>

              <p>
                <strong>Risk:</strong> {item.prediction.risk}
              </p>

              <p>
                <strong>Summary:</strong> {item.prediction.summary}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default History;
