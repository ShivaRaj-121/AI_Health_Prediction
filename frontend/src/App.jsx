import { useState } from "react";
import PatientForm from "./components/PatientForm";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import History from "./components/History";

function App() {
  const [showHistory, setShowHistory] = useState(false);
  return (
    <>
      <Navbar setShowHistory={setShowHistory} />
      {showHistory && <History setShowHistory={setShowHistory} />}

      <div className="container">
        <PatientForm />
      </div>
    </>
  );
}

export default App;
