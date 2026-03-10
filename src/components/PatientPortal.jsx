import { useState, useMemo } from "react";
import {
  HandWaveIcon,
  CheckCircleIcon,
  CalendarIcon,
  ClockIcon,
  PillIcon,
  DocumentTextIcon,
  ClipboardListIcon,
  DoctorIcon,
} from "./Icons";

// The currently logged-in patient (simulated)
const CURRENT_PATIENT_ID = "P002";

export default function PatientPortal({
  patients,
  appointments,
  setAppointments,
  doctors,
  departments,
  timeSlots,
}) {
  const currentPatient = patients.find((p) => p.id === CURRENT_PATIENT_ID);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0].id);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState("upcoming");

  // Calendar state
  const today = new Date(2026, 2, 10); // March 10, 2026
  const [calendarMonth, setCalendarMonth] = useState(today.getMonth());
  const [calendarYear, setCalendarYear] = useState(today.getFullYear());

  const myAppointments = appointments.filter(
    (a) => a.patientId === CURRENT_PATIENT_ID,
  );
  const upcomingAppts = myAppointments
    .filter((a) => new Date(a.date) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const pastAppts = myAppointments.filter((a) => new Date(a.date) < today);

  // Calendar generation
  const calendarDays = useMemo(() => {
    const firstDay = new Date(calendarYear, calendarMonth, 1).getDay();
    const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(d);
    return days;
  }, [calendarMonth, calendarYear]);

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const getDateStr = (day) => {
    if (!day) return "";
    return `${calendarYear}-${String(calendarMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  };

  const isPast = (day) => {
    if (!day) return false;
    const d = new Date(calendarYear, calendarMonth, day);
    return d < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  };

  const isToday = (day) => {
    return (
      day === today.getDate() &&
      calendarMonth === today.getMonth() &&
      calendarYear === today.getFullYear()
    );
  };

  const getSlotAvailability = (slot) => {
    if (!selectedDate) return true;
    const booked = appointments.filter(
      (a) => a.date === selectedDate && a.time === slot,
    );
    return booked.length < 3; // 3 doctors can have same slot
  };

  const handleBookAppointment = () => {
    if (!selectedDate || !selectedSlot) return;
    const doctor = doctors.find((d) => d.id === selectedDoctor);
    const newAppt = {
      id: `A${String(appointments.length + 1).padStart(3, "0")}`,
      patientId: CURRENT_PATIENT_ID,
      patientName: currentPatient.name,
      doctor: doctor.name,
      department: doctor.department,
      date: selectedDate,
      time: selectedSlot,
      status: "confirmed",
    };
    setAppointments([...appointments, newAppt]);
    setBookingSuccess(true);
    setSelectedSlot(null);
    setTimeout(() => setBookingSuccess(false), 4000);
  };

  const prevMonth = () => {
    if (calendarMonth === 0) {
      setCalendarMonth(11);
      setCalendarYear((y) => y - 1);
    } else {
      setCalendarMonth((m) => m - 1);
    }
  };
  const nextMonth = () => {
    if (calendarMonth === 11) {
      setCalendarMonth(0);
      setCalendarYear((y) => y + 1);
    } else {
      setCalendarMonth((m) => m + 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Welcome, {currentPatient?.name}{" "}
          <HandWaveIcon className="w-6 h-6 inline text-amber-500" />
        </h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Patient ID: {currentPatient?.id} • {currentPatient?.bloodGroup} •{" "}
          {currentPatient?.phone}
        </p>
      </div>

      {bookingSuccess && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium flex items-center gap-2">
          <CheckCircleIcon className="w-5 h-5 text-green-600" /> Appointment
          booked successfully!
        </div>
      )}

      {/* Tabs: Upcoming / History / Book */}
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-xl">
        {[
          { key: "upcoming", label: "Upcoming", count: upcomingAppts.length },
          {
            key: "history",
            label: "Visit History",
            count: currentPatient?.history.length || 0,
          },
          { key: "book", label: "Book Appointment" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-2.5 px-3 text-sm font-medium rounded-lg transition-all ${
              activeTab === tab.key
                ? "bg-white text-blue-700 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                  activeTab === tab.key
                    ? "bg-blue-100 text-blue-700"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Upcoming Appointments */}
      {activeTab === "upcoming" && (
        <div className="space-y-3">
          {upcomingAppts.length > 0 ? (
            upcomingAppts.map((appt) => (
              <div
                key={appt.id}
                className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{appt.doctor}</p>
                    <p className="text-sm text-gray-500">{appt.department}</p>
                  </div>
                  <span className="text-xs px-2.5 py-1 bg-green-50 text-green-700 rounded-full font-medium border border-green-200 capitalize">
                    {appt.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-3 text-sm">
                  <span className="flex items-center gap-1.5 text-gray-600">
                    <CalendarIcon className="w-4 h-4" />
                    {new Date(appt.date).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1.5 text-gray-600">
                    <ClockIcon className="w-4 h-4" />
                    {appt.time}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-400 bg-white rounded-xl border border-gray-200">
              <CalendarIcon className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="font-medium">No upcoming appointments</p>
              <p className="text-sm mt-1">
                Book one from the "Book Appointment" tab
              </p>
            </div>
          )}
        </div>
      )}

      {/* Visit History */}
      {activeTab === "history" && (
        <div className="space-y-3">
          {currentPatient?.history.length > 0 ? (
            currentPatient.history.map((visit, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {visit.diagnosis}
                    </p>
                    <p className="text-sm text-gray-500">{visit.doctor}</p>
                  </div>
                  <span className="text-xs text-gray-400">
                    {new Date(visit.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="flex items-start gap-2 text-sm">
                    <PillIcon className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                    <p className="text-gray-600">{visit.prescription}</p>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <DocumentTextIcon className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                    <p className="text-gray-500 italic">{visit.notes}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-400 bg-white rounded-xl border border-gray-200">
              <ClipboardListIcon className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="font-medium">No visit history</p>
            </div>
          )}
        </div>
      )}

      {/* Book Appointment */}
      {activeTab === "book" && (
        <div className="space-y-6">
          {/* Doctor Selection */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">Select Doctor</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {doctors.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => setSelectedDoctor(doc.id)}
                  className={`p-3 rounded-lg text-left border transition-all ${
                    selectedDoctor === doc.id
                      ? "bg-blue-50 border-blue-300 ring-1 ring-blue-200"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                      {doc.avatar}
                    </span>
                    <div>
                      <p className="font-medium text-sm text-gray-900">
                        {doc.name}
                      </p>
                      <p className="text-xs text-gray-500">{doc.department}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Calendar */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={prevMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <h3 className="font-semibold text-gray-900">
                {monthNames[calendarMonth]} {calendarYear}
              </h3>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 mb-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div
                  key={d}
                  className="text-center text-xs font-medium text-gray-400 py-2"
                >
                  {d}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, idx) => {
                const dateStr = getDateStr(day);
                const past = isPast(day);
                const isSunday =
                  day &&
                  new Date(calendarYear, calendarMonth, day).getDay() === 0;
                const disabled = !day || past || isSunday;
                const selected = selectedDate === dateStr;
                const todayFlag = isToday(day);

                return (
                  <button
                    key={idx}
                    disabled={disabled}
                    onClick={() => {
                      setSelectedDate(dateStr);
                      setSelectedSlot(null);
                    }}
                    className={`aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
                      !day
                        ? ""
                        : disabled
                          ? "text-gray-300 cursor-not-allowed"
                          : selected
                            ? "bg-blue-600 text-white shadow-md scale-105"
                            : todayFlag
                              ? "bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100"
                              : "text-gray-700 hover:bg-gray-100 active:scale-95"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Slots */}
          {selectedDate && (
            <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-1">
                Available Times
              </h3>
              <p className="text-xs text-gray-500 mb-3">
                {new Date(selectedDate).toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                {timeSlots.map((slot) => {
                  const available = getSlotAvailability(slot);
                  const selected = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      disabled={!available}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-3 px-2 rounded-lg text-sm font-medium border transition-all ${
                        !available
                          ? "bg-red-50 text-red-300 border-red-100 cursor-not-allowed line-through"
                          : selected
                            ? "bg-blue-600 text-white border-blue-600 shadow-md scale-105"
                            : "border-gray-200 text-gray-700 hover:border-blue-300 hover:bg-blue-50 active:scale-95"
                      }`}
                    >
                      {slot}
                      <span
                        className={`block text-[10px] mt-0.5 ${
                          !available
                            ? "text-red-300"
                            : selected
                              ? "text-blue-200"
                              : "text-gray-400"
                        }`}
                      >
                        {available ? "Available" : "Full"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Book Button */}
          {selectedDate && selectedSlot && (
            <button
              onClick={handleBookAppointment}
              className="w-full py-4 bg-blue-600 text-white font-semibold text-base rounded-xl hover:bg-blue-700 active:scale-[0.98] shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <CalendarIcon className="w-5 h-5" />
              Confirm Appointment — {selectedSlot} on{" "}
              {new Date(selectedDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
