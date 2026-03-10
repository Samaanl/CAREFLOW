import { useState } from "react";
import {
  CheckCircleIcon,
  SearchIcon,
  PlusCircleIcon,
  ClipboardListIcon,
  HospitalIcon,
} from "./Icons";

export default function ReceptionistDashboard({
  patients,
  setPatients,
  queue,
  setQueue,
  appointments,
  doctors,
  departments,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showRegForm, setShowRegForm] = useState(false);
  const [regForm, setRegForm] = useState({
    name: "",
    age: "",
    gender: "Male",
    phone: "",
    bloodGroup: "",
    address: "",
  });
  const [regSuccess, setRegSuccess] = useState(false);

  const filteredPatients =
    searchTerm.length >= 2
      ? patients.filter(
          (p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.phone.includes(searchTerm),
        )
      : [];

  const walkInCount = queue.filter((q) => q.type === "walk-in").length;
  const scheduledCount = queue.filter((q) => q.type === "scheduled").length;
  const activePatient = queue.find((q) => q.status === "active");
  const waitingQueue = queue.filter((q) => q.status === "waiting");
  const completedCount = queue.filter((q) => q.status === "completed").length;

  const handleRegister = (e) => {
    e.preventDefault();
    const newId = `P${String(patients.length + 1).padStart(3, "0")}`;
    const newPatient = {
      ...regForm,
      id: newId,
      age: parseInt(regForm.age, 10),
      history: [],
    };
    setPatients([...patients, newPatient]);

    // Auto add to queue
    const newToken =
      queue.length > 0 ? Math.max(...queue.map((q) => q.tokenNo)) + 1 : 101;
    const newQueueItem = {
      id: `Q${String(queue.length + 1).padStart(3, "0")}`,
      patientId: newId,
      patientName: regForm.name,
      tokenNo: newToken,
      type: "walk-in",
      department: "General Medicine",
      doctor: "Dr. Anika Sharma",
      status: "waiting",
      checkInTime: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
    };
    setQueue([...queue, newQueueItem]);
    setRegForm({
      name: "",
      age: "",
      gender: "Male",
      phone: "",
      bloodGroup: "",
      address: "",
    });
    setRegSuccess(true);
    setTimeout(() => setRegSuccess(false), 3000);
    setShowRegForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Header & Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Receptionist Dashboard
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className="flex gap-3">
          <StatCard
            label="In Queue"
            value={queue.filter((q) => q.status !== "completed").length}
            color="blue"
          />
          <StatCard label="Walk-ins" value={walkInCount} color="amber" />
          <StatCard label="Scheduled" value={scheduledCount} color="indigo" />
          <StatCard label="Completed" value={completedCount} color="green" />
        </div>
      </div>

      {/* Success toast */}
      {regSuccess && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium flex items-center gap-2 animate-fade-in">
          <CheckCircleIcon className="w-5 h-5 text-green-600" /> Patient
          registered and added to queue successfully!
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Search + Registration */}
        <div className="lg:col-span-1 space-y-6">
          {/* Patient Search */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <SearchIcon className="w-4 h-4 text-blue-500" /> Quick Patient
                Lookup
              </h3>
            </div>
            <div className="p-4">
              <input
                type="text"
                placeholder="Search by name, ID, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 placeholder-gray-400"
              />
              {filteredPatients.length > 0 && (
                <div className="mt-3 space-y-2 max-h-60 overflow-y-auto">
                  {filteredPatients.map((p) => (
                    <div
                      key={p.id}
                      className="p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50 cursor-pointer transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm text-gray-900">
                            {p.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {p.id} • {p.age}y • {p.gender} • {p.bloodGroup}
                          </p>
                        </div>
                        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                          {p.phone.slice(-4)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {searchTerm.length >= 2 && filteredPatients.length === 0 && (
                <p className="mt-3 text-sm text-gray-400 text-center py-2">
                  No patients found
                </p>
              )}
            </div>
          </div>

          {/* New Patient Registration */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <button
              onClick={() => setShowRegForm(!showRegForm)}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-50 rounded-xl transition-colors"
            >
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <PlusCircleIcon className="w-5 h-5 text-green-500" /> New
                Patient Registration
              </h3>
              <svg
                className={`w-5 h-5 text-gray-400 transition-transform ${showRegForm ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {showRegForm && (
              <form onSubmit={handleRegister} className="p-4 pt-0 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Full Name *
                    </label>
                    <input
                      required
                      value={regForm.name}
                      onChange={(e) =>
                        setRegForm({ ...regForm, name: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Patient full name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Age *
                    </label>
                    <input
                      required
                      type="number"
                      min="0"
                      max="120"
                      value={regForm.age}
                      onChange={(e) =>
                        setRegForm({ ...regForm, age: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Age"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Gender *
                    </label>
                    <select
                      value={regForm.gender}
                      onChange={(e) =>
                        setRegForm({ ...regForm, gender: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Phone *
                    </label>
                    <input
                      required
                      value={regForm.phone}
                      onChange={(e) =>
                        setRegForm({ ...regForm, phone: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="10-digit phone"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Blood Group
                    </label>
                    <select
                      value={regForm.bloodGroup}
                      onChange={(e) =>
                        setRegForm({ ...regForm, bloodGroup: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                      <option value="">Select</option>
                      {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                        (bg) => (
                          <option key={bg}>{bg}</option>
                        ),
                      )}
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Address
                    </label>
                    <input
                      value={regForm.address}
                      onChange={(e) =>
                        setRegForm({ ...regForm, address: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Full address"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 text-white font-medium text-sm rounded-lg hover:bg-blue-700 active:scale-[0.98] shadow-sm"
                >
                  Register & Add to Queue
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right Column: Live Queue */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <ClipboardListIcon className="w-4 h-4 text-orange-500" /> Live
                Queue
              </h3>
              <div className="flex gap-2 text-xs">
                <span className="px-2 py-1 bg-amber-50 text-amber-700 rounded-full font-medium">
                  Walk-in: {walkInCount}
                </span>
                <span className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded-full font-medium">
                  Scheduled: {scheduledCount}
                </span>
              </div>
            </div>

            {/* Active Patient */}
            {activePatient && (
              <div className="m-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-green-700 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse-dot"></span>
                    Now Serving
                  </span>
                  <span className="text-2xl font-bold text-green-700">
                    #{activePatient.tokenNo}
                  </span>
                </div>
                <p className="font-semibold text-gray-900">
                  {activePatient.patientName}
                </p>
                <p className="text-sm text-gray-600">
                  {activePatient.department} • {activePatient.doctor}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <TypeBadge type={activePatient.type} />
                  <span className="text-xs text-gray-500">
                    Check-in: {activePatient.checkInTime}
                  </span>
                </div>
              </div>
            )}

            {/* Queue List */}
            <div className="p-4 pt-0">
              {/* Desktop Table */}
              <div className="hidden md:block">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      <th className="pb-3 pl-3">Token</th>
                      <th className="pb-3">Patient</th>
                      <th className="pb-3">Type</th>
                      <th className="pb-3">Department</th>
                      <th className="pb-3">Doctor</th>
                      <th className="pb-3">Check-in</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {queue
                      .filter((q) => q.status !== "active")
                      .map((item) => (
                        <tr
                          key={item.id}
                          className={`text-sm hover:bg-gray-50 transition-colors ${item.status === "completed" ? "opacity-50" : ""}`}
                        >
                          <td className="py-3 pl-3">
                            <span className="font-bold text-gray-900">
                              #{item.tokenNo}
                            </span>
                          </td>
                          <td className="py-3">
                            <p className="font-medium text-gray-900">
                              {item.patientName}
                            </p>
                            <p className="text-xs text-gray-400">
                              {item.patientId}
                            </p>
                          </td>
                          <td className="py-3">
                            <TypeBadge type={item.type} />
                          </td>
                          <td className="py-3 text-gray-600">
                            {item.department}
                          </td>
                          <td className="py-3 text-gray-600">{item.doctor}</td>
                          <td className="py-3 text-gray-500">
                            {item.checkInTime}
                          </td>
                          <td className="py-3">
                            <StatusBadge status={item.status} />
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-3">
                {queue
                  .filter((q) => q.status !== "active")
                  .map((item) => (
                    <div
                      key={item.id}
                      className={`p-3 rounded-lg border border-gray-100 ${item.status === "completed" ? "opacity-50 bg-gray-50" : "bg-white"}`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-gray-900">
                          #{item.tokenNo}
                        </span>
                        <div className="flex gap-2">
                          <TypeBadge type={item.type} />
                          <StatusBadge status={item.status} />
                        </div>
                      </div>
                      <p className="font-medium text-sm text-gray-900">
                        {item.patientName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {item.department} • {item.doctor} • {item.checkInTime}
                      </p>
                    </div>
                  ))}
              </div>

              {waitingQueue.length === 0 && !activePatient && (
                <div className="text-center py-12 text-gray-400">
                  <HospitalIcon className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                  <p className="font-medium">Queue is empty</p>
                  <p className="text-sm">
                    Register a new patient to get started
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color }) {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
    green: "bg-green-50 text-green-700 border-green-100",
  };
  return (
    <div className={`px-4 py-2 rounded-lg border ${colorClasses[color]}`}>
      <p className="text-xl font-bold">{value}</p>
      <p className="text-xs font-medium opacity-75">{label}</p>
    </div>
  );
}

function TypeBadge({ type }) {
  return type === "walk-in" ? (
    <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full font-medium">
      Walk-in
    </span>
  ) : (
    <span className="text-xs px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full font-medium">
      Scheduled
    </span>
  );
}

function StatusBadge({ status }) {
  const styles = {
    waiting: "bg-yellow-100 text-yellow-700",
    active: "bg-green-100 text-green-700",
    completed: "bg-gray-100 text-gray-500",
  };
  return (
    <span
      className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${styles[status]}`}
    >
      {status}
    </span>
  );
}
