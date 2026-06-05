import { useState } from "react";
import API from "../services/api";
import PredictionCard from "./PredictionCard";
import LoadingScreen from "./LoadingScreen";

function PatientForm({ fetchPatients }) {
  const [formData, setFormData] = useState({
    full_name: "",
    dob: "",
    email: "",
    glucose: "",
    haemoglobin: "",
    cholesterol: "",
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cholesterolError, setCholesterolError] = useState("");
  const [glucoseError, setGlucoseError] = useState("");
  const [haemoglobinError, setHaemoglobinError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    if (name === "glucose") {
      const num = Number(value);

      if (num < 10 || num > 2656) {
        setGlucoseError("Glucose must be between 10 and 2656 mg/dL");
      } else {
        setGlucoseError("");
      }
    }

    if (name === "haemoglobin") {
      const num = Number(value);

      if (num < 0.4 || num > 25.0) {
        setHaemoglobinError("Haemoglobin must be between 0.4 and 25.0 g/dL");
      } else {
        setHaemoglobinError("");
      }
    }
    if (name === "cholesterol") {
      const num = Number(value);

      if (num < 50 || num > 1000) {
        setCholesterolError("Cholesterol must be between 50 and 1000 mg/dL");
      } else {
        setCholesterolError("");
      }
    }
  };

  const handlePredict = async () => {
    try {
      setLoading(true);

      const response = await API.post("/predict/", {
        glucose: formData.glucose,
        haemoglobin: formData.haemoglobin,
        cholesterol: formData.cholesterol,
      });

      console.log("API RESPONSE:", response.data);
      console.log("Prediction:", prediction);

      setPrediction(response.data);

      const oldHistory = JSON.parse(
        localStorage.getItem("healthHistory") || "[]",
      );

      oldHistory.unshift({
        date: new Date().toLocaleString(),
        name: formData.full_name,
        prediction: response.data,
      });

      localStorage.setItem("healthHistory", JSON.stringify(oldHistory));
    } catch (error) {
      console.error("Prediction Error:", error);
      alert("Failed to generate AI report");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/patients/", {
        ...formData,
        remarks: prediction ? JSON.stringify(prediction) : "",
      });

      setFormData({
        full_name: "",
        dob: "",
        email: "",
        glucose: "",
        haemoglobin: "",
        cholesterol: "",
      });

      setPrediction(null);

      if (fetchPatients) {
        fetchPatients();
      }

      alert("Patient Added Successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to Add Patient");
    }
  };

  return (
    <div className="card mt-4 p-4 shadow">
      <h3 className="mb-3">Add Patient</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            name="full_name"
            className="form-control"
            value={formData.full_name}
            onChange={handleChange}
            placeholder="Enter Full Name"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Date of Birth</label>
          <input
            type="date"
            name="dob"
            className="form-control"
            value={formData.dob}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter E-mail"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Glucose (mg/dL)</label>

          <input
            type="number"
            name="glucose"
            className={`form-control ${glucoseError ? "is-invalid" : ""}`}
            value={formData.glucose}
            onChange={handleChange}
            min="10"
            max="2656"
            placeholder="10 - 2656 mg/dL"
            required
          />

          {glucoseError && (
            <div className="text-danger mt-1">{glucoseError}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Haemoglobin (g/dL)</label>

          <input
            type="number"
            name="haemoglobin"
            className={`form-control ${haemoglobinError ? "is-invalid" : ""}`}
            value={formData.haemoglobin}
            onChange={handleChange}
            min="0.4"
            max="25.0"
            step="0.1"
            placeholder="0.4 - 25.0 g/dL"
            required
          />

          {haemoglobinError && (
            <div className="text-danger mt-1">{haemoglobinError}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Cholesterol (mg/dL)</label>

          <input
            type="number"
            name="cholesterol"
            className={`form-control ${cholesterolError ? "is-invalid" : ""}`}
            value={formData.cholesterol}
            onChange={handleChange}
            min="50"
            max="1000"
            placeholder="50 - 1000 mg/dL"
            required
          />

          {cholesterolError && (
            <div className="text-danger mt-1">{cholesterolError}</div>
          )}
        </div>

        <button
          type="button"
          className="btn btn-warning me-2"
          onClick={handlePredict}
          disabled={
            loading || glucoseError || haemoglobinError || cholesterolError
          }
        >
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
              ></span>
              Generating Report...
            </>
          ) : (
            "Predict Health"
          )}
        </button>
      </form>

      {loading && <LoadingScreen />}

      {!loading && prediction && (
        <PredictionCard prediction={prediction} formData={formData} />
      )}
    </div>
  );
}

export default PatientForm;
