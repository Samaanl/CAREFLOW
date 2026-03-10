import { useState } from "react";
import {
  CheckCircleIcon,
  ClipboardListIcon,
  CalendarIcon,
  StethoscopeIcon,
  FolderOpenIcon,
} from "./Icons";

// Simulated logged-in physician
const CURRENT_DOCTOR = "Dr. Anika Sharma";

export default function PhysicianWorkspace({
  patients,
  setPatients,
  queue,
  setQueue,
  appointments,
  doctors,
}) {
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [clinicalNotes, setClinicalNotes] = useState("");
  const [consultComplete, setConsultComplete] = useState(false);

  // This doctor's queue
  const myQueue = queue.filter((q) => q.doctor === CURRENT_DOCTOR);
  const activePatient = myQueue.find((q) => q.status === "active");
  const waitingPatients = myQueue.filter((q) => q.status === "waiting");
  const completedPatients = myQueue.filter((q) => q.status === "completed");

  // Today's schedule (from appointments)
  const todayStr = "2026-03-10";
  const myAppointments = appointments.filter(
    (a) => a.doctor === CURRENT_DOCTOR && a.date === todayStr,
  );

  const selectedPatient = selectedPatientId
    ? patients.find((p) => p.id === selectedPatientId)
    : null;

  // If there's an active patient in queue, auto-select
  const activePatientData = activePatient
    ? patients.find((p) => p.id === activePatient.patientId)
    : null;

  const handleCompleteConsultation = () => {
    if (!activePatient) return;

    // Add clinical note to patient history
    if (clinicalNotes.trim()) {
      setPatients((prev) =>
        prev.map((p) => {
          if (p.id === activePatient.patientId) {
            return {
              ...p,
              history: [
                {
                  date: todayStr,
                  doctor: CURRENT_DOCTOR,
                  diagnosis: "Consultation Complete",
                  prescription: "—",
                  notes: clinicalNotes,
                },
                ...p.history,
              ],
            };
          }
          return p;
        }),
      );
    }

    // Mark current as completed, next waiting as active
    setQueue((prev) => {
      const updated = prev.map((q) => {
        if (q.id === activePatient.id) return { ...q, status: "completed" };
        return q;
      });
      // Find next waiting patient for this doctor
      const nextWaiting = updated.find(
        (q) => q.doctor === CURRENT_DOCTOR && q.status === "waiting",
      );
      if (nextWaiting) {
        return updated.map((q) =>
          q.id === nextWaiting.id ? { ...q, status: "active" } : q,
        );
      }
      return updated;
    });

    setClinicalNotes("");
    setSelectedPatientId(null);
    setConsultComplete(true);
    setTimeout(() => setConsultComplete(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Physician Workspace
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {CURRENT_DOCTOR} • General Medicine •{" "}
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 rounded-lg border bg-green-50 text-green-700 border-green-100">
            <p className="text-xl font-bold">{completedPatients.length}</p>
            <p className="text-xs font-medium opacity-75">Seen</p>
          </div>
          <div className="px-4 py-2 rounded-lg border bg-yellow-50 text-yellow-700 border-yellow-100">
            <p className="text-xl font-bold">{waitingPatients.length}</p>
            <p className="text-xs font-medium opacity-75">Waiting</p>
          </div>
          <div className="px-4 py-2 rounded-lg border bg-blue-50 text-blue-700 border-blue-100">
            <p className="text-xl font-bold">{myAppointments.length}</p>
            <p className="text-xs font-medium opacity-75">Scheduled</p>
          </div>
        </div>
      </div>

      {consultComplete && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium flex items-center gap-2">
          <CheckCircleIcon className="w-5 h-5 text-green-600" /> Consultation
          completed. Next patient moved to active.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Queue & Schedule */}
        <div className="lg:col-span-4 space-y-6">
          {/* Today's Queue */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <ClipboardListIcon className="w-4 h-4 text-blue-500" /> My Queue
              </h3>
            </div>
            <div className="p-3 space-y-2 max-h-[300px] overflow-y-auto">
              {activePatient && (
                <button
                  onClick={() => setSelectedPatientId(activePatient.patientId)}
                  className="w-full p-3 rounded-lg bg-green-50 border border-green-200 text-left hover:bg-green-100 transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-green-700 uppercase tracking-wider flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse-dot"></span>
                      Active
                    </span>
                    <span className="font-bold text-green-700">
                      #{activePatient.tokenNo}
                    </span>
                  </div>
                  <p className="font-medium text-sm text-gray-900">
                    {activePatient.patientName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {activePatient.checkInTime} •{" "}
                    {activePatient.type === "walk-in" ? "Walk-in" : "Scheduled"}
                  </p>
                </button>
              )}
              {waitingPatients.map((q) => (
                <button
                  key={q.id}
                  onClick={() => setSelectedPatientId(q.patientId)}
                  className="w-full p-3 rounded-lg border border-gray-100 text-left hover:bg-gray-50 hover:border-gray-200 transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full font-medium">
                      Waiting
                    </span>
                    <span className="font-bold text-gray-700">
                      #{q.tokenNo}
                    </span>
                  </div>
                  <p className="font-medium text-sm text-gray-900">
                    {q.patientName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {q.checkInTime} •{" "}
                    {q.type === "walk-in" ? "Walk-in" : "Scheduled"}
                  </p>
                </button>
              ))}
              {completedPatients.map((q) => (
                <button
                  key={q.id}
                  onClick={() => setSelectedPatientId(q.patientId)}
                  className="w-full p-3 rounded-lg border border-gray-100 text-left opacity-50 hover:opacity-75 transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full font-medium">
                      Done
                    </span>
                    <span className="font-bold text-gray-400">
                      #{q.tokenNo}
                    </span>
                  </div>
                  <p className="font-medium text-sm text-gray-500">
                    {q.patientName}
                  </p>
                </button>
              ))}
              {myQueue.length === 0 && (
                <p className="text-center py-6 text-gray-400 text-sm">
                  No patients in queue
                </p>
              )}
            </div>
          </div>

          {/* Today's Schedule */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-purple-500" /> Today's
                Schedule
              </h3>
            </div>
            <div className="p-3 space-y-2">
              {myAppointments.length > 0 ? (
                myAppointments.map((appt) => (
                  <div
                    key={appt.id}
                    className="p-3 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium text-sm text-gray-900">
                        {appt.patientName}
                      </p>
                      <p className="text-xs text-gray-500">{appt.department}</p>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">
                      {appt.time}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-center py-4 text-gray-400 text-sm">
                  No appointments scheduled
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right: Patient Detail & Consultation */}
        <div className="lg:col-span-8 space-y-6">
          {/* Current Consultation */}
          {activePatient && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-xl">
                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                  <StethoscopeIcon className="w-4 h-4 text-green-500" /> Current
                  Consultation — {activePatient.patientName}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Token #{activePatient.tokenNo} •{" "}
                  {activePatient.type === "walk-in" ? "Walk-in" : "Scheduled"}
                </p>
              </div>
              <div className="p-4 space-y-4">
                {activePatientData && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                    <InfoChip label="Age" value={`${activePatientData.age}y`} />
                    <InfoChip label="Gender" value={activePatientData.gender} />
                    <InfoChip
                      label="Blood"
                      value={activePatientData.bloodGroup}
                    />
                    <InfoChip label="Phone" value={activePatientData.phone} />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Clinical Notes
                  </label>
                  <textarea
                    value={clinicalNotes}
                    onChange={(e) => setClinicalNotes(e.target.value)}
                    rows={5}
                    placeholder="Enter diagnosis, observations, prescriptions..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none bg-gray-50"
                  />
                </div>
                <button
                  onClick={handleCompleteConsultation}
                  className="w-full sm:w-auto px-8 py-3 bg-green-600 text-white font-semibold text-sm rounded-lg hover:bg-green-700 active:scale-[0.97] shadow-md transition-all flex items-center gap-2 justify-center"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Complete Consultation
                </button>
              </div>
            </div>
          )}

          {!activePatient && (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center shadow-sm">
              <StethoscopeIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="font-semibold text-gray-700 text-lg">
                No Active Patient
              </p>
              <p className="text-sm text-gray-400 mt-1">
                The next patient in your queue will appear here automatically.
              </p>
            </div>
          )}

          {/* Patient Medical History Timeline */}
          {selectedPatient && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <FolderOpenIcon className="w-4 h-4 text-amber-500" />{" "}
                    Medical History — {selectedPatient.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {selectedPatient.id} • {selectedPatient.age}y{" "}
                    {selectedPatient.gender} • {selectedPatient.bloodGroup}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedPatientId(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <div className="p-4">
                {selectedPatient.history.length > 0 ? (
                  <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gray-200"></div>
                    <div className="space-y-4">
                      {selectedPatient.history.map((visit, idx) => (
                        <div key={idx} className="relative pl-10">
                          {/* Timeline dot */}
                          <div
                            className={`absolute left-2.5 top-1.5 w-3 h-3 rounded-full border-2 border-white shadow-sm ${
                              idx === 0 ? "bg-blue-500" : "bg-gray-300"
                            }`}
                          ></div>
                          <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                            <div className="flex items-start justify-between mb-1">
                              <p className="font-semibold text-sm text-gray-900">
                                {visit.diagnosis}
                              </p>
                              <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                                {new Date(visit.date).toLocaleDateString(
                                  "en-US",
                                  {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  },
                                )}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 mb-2">
                              {visit.doctor}
                            </p>
                            <div className="space-y-1">
                              <p className="text-xs text-gray-600">
                                <span className="font-medium text-gray-700">
                                  Rx:
                                </span>{" "}
                                {visit.prescription}
                              </p>
                              <p className="text-xs text-gray-500 italic">
                                {visit.notes}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-center py-8 text-gray-400 text-sm">
                    No medical history on record
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoChip({ label, value }) {
  return (
    <div className="px-3 py-2 bg-gray-50 rounded-lg border border-gray-100 text-center">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="font-semibold text-gray-800 text-sm">{value}</p>
    </div>
  );
}
