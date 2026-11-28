import EnvironmentBanner from "./components/EnvironmentBanner";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <>
      <EnvironmentBanner />

      <Sidebar />

      <div className="main-content">
        <Navbar />
        <Dashboard />
      </div>
    </>
  );
}

export default App;