import { useState } from "react";
import {
  INITIAL_PATIENTS,
  INITIAL_QUEUE,
  INITIAL_APPOINTMENTS,
  DOCTORS,
  DEPARTMENTS,
  TIME_SLOTS,
} from "./data";
import ReceptionistDashboard from "./components/ReceptionistDashboard";
import PatientPortal from "./components/PatientPortal";
import PhysicianWorkspace from "./components/PhysicianWorkspace";
import { HospitalIcon, UserIcon, StethoscopeIcon } from "./components/Icons";

function App() {
  const [activeView, setActiveView] = useState("receptionist");
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [queue, setQueue] = useState(INITIAL_QUEUE);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {
      key: "receptionist",
      label: "Receptionist",
      icon: <HospitalIcon className="w-4 h-4" />,
    },
    {
      key: "patient",
      label: "Patient Portal",
      icon: <UserIcon className="w-4 h-4" />,
    },
    {
      key: "physician",
      label: "Physician",
      icon: <StethoscopeIcon className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 leading-tight">
                  CareFlow
                </h1>
                <p className="text-[10px] text-gray-400 leading-none -mt-0.5 hidden sm:block">
                  Hospital Management System
                </p>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveView(item.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all duration-200 ${
                    activeView === item.key
                      ? "bg-blue-50 text-blue-700 shadow-sm"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>

            {/* Status indicator */}
            <div className="hidden md:flex items-center gap-2 text-xs text-gray-500">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse-dot"></span>
              System Online
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Nav */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-3 border-t border-gray-100">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    setActiveView(item.key);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 text-sm font-medium flex items-center gap-3 ${
                    activeView === item.key
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeView === "receptionist" && (
          <ReceptionistDashboard
            patients={patients}
            setPatients={setPatients}
            queue={queue}
            setQueue={setQueue}
            appointments={appointments}
            doctors={DOCTORS}
            departments={DEPARTMENTS}
          />
        )}
        {activeView === "patient" && (
          <PatientPortal
            patients={patients}
            appointments={appointments}
            setAppointments={setAppointments}
            doctors={DOCTORS}
            departments={DEPARTMENTS}
            timeSlots={TIME_SLOTS}
          />
        )}
        {activeView === "physician" && (
          <PhysicianWorkspace
            patients={patients}
            setPatients={setPatients}
            queue={queue}
            setQueue={setQueue}
            appointments={appointments}
            doctors={DOCTORS}
          />
        )}
      </main>
    </div>
  );
}

export default App;
