import jsPDF from "jspdf";

function PredictionCard({ prediction, formData }) {
  if (!prediction) return null;

  const downloadPDF = () => {
    const doc = new jsPDF();

    let y = 40;

    const checkPage = () => {
      if (y > 260) {
        doc.addPage();
        y = 20;
      }
    };

    const addSectionTitle = (title) => {
      checkPage();

      doc.setFillColor(240, 240, 240);
      doc.rect(10, y - 5, 190, 10, "F");

      doc.setFontSize(13);
      doc.setFont(undefined, "bold");
      doc.text(title, 15, y + 2);

      y += 15;
    };

    const addBulletList = (items) => {
      doc.setFont(undefined, "normal");
      doc.setFontSize(11);

      items.forEach((item) => {
        checkPage();

        const lines = doc.splitTextToSize(`• ${item}`, 165);

        doc.text(lines, 20, y);

        y += lines.length * 6 + 4;
      });

      y += 5;
    };

    // HEADER
    doc.setFillColor(0, 102, 204);
    doc.rect(0, 0, 210, 30, "F");

    doc.setFontSize(22);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, "bold");

    doc.text("HEALTH DIAGNOSTIC REPORT", 15, 18);

    doc.setTextColor(0, 0, 0);

    // PATIENT INFO
    addSectionTitle("PATIENT INFORMATION");

    doc.setFontSize(11);
    doc.setFont(undefined, "normal");

    doc.text(`Patient Name : ${formData?.full_name || "N/A"}`, 15, y);
    y += 8;

    doc.text(`Email : ${formData?.email || "N/A"}`, 15, y);
    y += 8;

    doc.text(`Date of Birth : ${formData?.dob || "N/A"}`, 15, y);
    y += 8;

    doc.text(`Report Date : ${new Date().toLocaleDateString()}`, 15, y);

    y += 15;

    // HEALTH PARAMETERS
    addSectionTitle("HEALTH PARAMETERS");

    doc.text(`Glucose : ${formData?.glucose || "N/A"}`, 15, y);
    y += 8;

    doc.text(`Haemoglobin : ${formData?.haemoglobin || "N/A"}`, 15, y);
    y += 8;

    doc.text(`Cholesterol : ${formData?.cholesterol || "N/A"}`, 15, y);

    y += 15;

    // OVERALL ASSESSMENT
    addSectionTitle("OVERALL ASSESSMENT");

    doc.setFont(undefined, "bold");
    doc.text(`Risk Level : ${prediction.risk}`, 15, y);

    y += 10;

    doc.text(`Severity : ${prediction.severity}`, 15, y);

    y += 15;

    // SUMMARY
    addSectionTitle("CLINICAL SUMMARY");

    doc.setFont(undefined, "normal");

    const summaryLines = doc.splitTextToSize(prediction.summary || "", 170);

    doc.text(summaryLines, 15, y);

    y += summaryLines.length * 6 + 10;

    // FINDINGS
    addSectionTitle("KEY FINDINGS");
    addBulletList(prediction.findings || []);

    // RECOMMENDATIONS
    addSectionTitle("DOCTOR RECOMMENDATIONS");
    addBulletList(prediction.recommendations || []);

    // DIET
    addSectionTitle("DIET GUIDANCE");
    addBulletList(prediction.diet_tips || []);

    // LIFESTYLE
    addSectionTitle("LIFESTYLE GUIDANCE");
    addBulletList(prediction.lifestyle_tips || []);

    // FOOTER
    checkPage();

    doc.setDrawColor(180);
    doc.line(10, 280, 200, 280);

    doc.setFontSize(9);

    doc.text(
      "This report is AI-generated and should not replace professional medical advice.",
      15,
      287,
    );

    doc.text(new Date().toLocaleString(), 145, 287);

    doc.save(`Health_Report_${formData?.full_name || "Patient"}.pdf`);
  };

  return (
    <div
      className="container-fluid py-4"
      style={{
        backgroundColor: "#f4f7fb",
        minHeight: "100vh",
      }}
    >
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
        {/* Header */}
        <div
          className="text-white p-4"
          style={{
            background: "linear-gradient(135deg, #0d6efd 0%, #0b5ed7 100%)",
          }}
        >
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div>
              <h2 className="fw-bold mb-1">AI Health Assessment Report</h2>
              <small>Generated on {new Date().toLocaleDateString()}</small>
            </div>

            <button
              className="btn btn-light fw-semibold px-4"
              onClick={downloadPDF}
            >
              Download Report
            </button>
          </div>
        </div>

        <div className="card-body p-4">
          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <div className="bg-white rounded-4 shadow-sm p-4 text-center border">
                <div className="text-muted mb-2">Risk Level</div>

                <h4
                  className={`fw-bold ${
                    prediction.risk === "High Risk"
                      ? "text-danger"
                      : prediction.risk === "Moderate Risk"
                        ? "text-warning"
                        : "text-success"
                  }`}
                >
                  {prediction.risk}
                </h4>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-4 shadow-sm p-4 text-center border">
                <div className="text-muted mb-2">Severity</div>

                <h4 className="fw-bold text-warning">{prediction.severity}</h4>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-4 shadow-sm p-4 text-center border">
                <div className="text-muted mb-2">Status</div>

                <h4 className="fw-bold text-success">Completed</h4>
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-body">
              <h5 className="fw-bold mb-4">Patient Information</h5>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <small className="text-muted">Full Name</small>
                  <div className="fw-semibold">
                    {formData?.full_name || "N/A"}
                  </div>
                </div>

                <div className="col-md-4 mb-3">
                  <small className="text-muted">Email</small>
                  <div className="fw-semibold">{formData?.email || "N/A"}</div>
                </div>

                <div className="col-md-4 mb-3">
                  <small className="text-muted">Date of Birth</small>
                  <div className="fw-semibold">{formData?.dob || "N/A"}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Health Parameters */}
          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-body">
              <h5 className="fw-bold mb-4">Health Parameters</h5>

              <div className="row text-center">
                <div className="col-md-4">
                  <div className="p-3 rounded bg-light">
                    <h3 className="fw-bold text-primary">
                      {formData?.glucose || "N/A"}
                    </h3>
                    <small>Glucose</small>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="p-3 rounded bg-light">
                    <h3 className="fw-bold text-success">
                      {formData?.haemoglobin || "N/A"}
                    </h3>
                    <small>Haemoglobin</small>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="p-3 rounded bg-light">
                    <h3 className="fw-bold text-warning">
                      {formData?.cholesterol || "N/A"}
                    </h3>
                    <small>Cholesterol</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-body">
              <h5 className="fw-bold mb-3"> Clinical Summary</h5>

              <p className="mb-0 text-secondary">{prediction.summary}</p>
            </div>
          </div>

          {/* Findings & Recommendations */}
          <div className="row g-4">
            {/* Findings */}
            <div className="col-lg-6">
              <div
                className="bg-white rounded-4 shadow-sm p-4 h-100"
                style={{
                  borderLeft: "5px solid #0d6efd",
                }}
              >
                <h5 className="fw-bold text-primary mb-4"> Key Findings</h5>

                {prediction.findings?.map((item, index) => (
                  <div key={index} className="d-flex mb-3">
                    <span className="me-2 text-primary">●</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="col-lg-6">
              <div
                className="bg-white rounded-4 shadow-sm p-4 h-100"
                style={{
                  borderLeft: "5px solid #198754",
                }}
              >
                <h5 className="fw-bold text-success mb-4">Recommendations</h5>

                {prediction.recommendations?.map((item, index) => (
                  <div key={index} className="d-flex mb-3">
                    <span className="me-2 text-success"></span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Diet */}
            <div className="col-lg-6">
              <div
                className="bg-white rounded-4 shadow-sm p-4 h-100"
                style={{
                  borderLeft: "5px solid #fd7e14",
                }}
              >
                <h5 className="fw-bold text-warning mb-4"> Diet Guidance</h5>

                {prediction.diet_tips?.map((item, index) => (
                  <div key={index} className="d-flex mb-3">
                    <span className="me-2 text-warning">●</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Lifestyle */}
            <div className="col-lg-6">
              <div
                className="bg-white rounded-4 shadow-sm p-4 h-100"
                style={{
                  borderLeft: "5px solid #0dcaf0",
                }}
              >
                <h5 className="fw-bold text-info mb-4">Lifestyle Guidance</h5>

                {prediction.lifestyle_tips?.map((item, index) => (
                  <div key={index} className="d-flex mb-3">
                    <span className="me-2 text-info">●</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="alert alert-light border mt-4 mb-0">
            <small className="text-muted">
              <strong>Disclaimer:</strong>
              This report is AI-generated and should not replace professional
              medical advice, diagnosis, or treatment.
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}
export default PredictionCard;
