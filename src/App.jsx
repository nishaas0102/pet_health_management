import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import EnvironmentBanner from './components/EnvironmentBanner';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

import Dashboard from './pages/Dashboard';
import MyPets from './pages/MyPets';
import PetProfile from './pages/PetProfile';
import AddPet from './pages/AddPet';
import HealthRecords from './pages/HealthRecords';
import Medicines from './pages/Medicines';
import Reminders from './pages/Reminders';
import Settings from './pages/Settings';

export default function App() {
  const { pathname, hash } = useLocation();

  // every time the page changes, start from the top (or jump to #section)
  useEffect(() => {
    if (hash) {
      setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 0);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <EnvironmentBanner />
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/my-pets" element={<MyPets />} />
          <Route path="/pets/:id" element={<PetProfile />} />
          <Route path="/add-pet" element={<AddPet />} />
          <Route path="/health-records" element={<HealthRecords />} />
          <Route path="/medicines" element={<Medicines />} />
          <Route path="/reminders" element={<Reminders />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}
