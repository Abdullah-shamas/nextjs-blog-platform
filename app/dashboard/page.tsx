'use client';

import { useState } from 'react';

interface AppointmentRecord {
  id: string;
  patientName: string;
  department: string;
  doctor: string;
  time: string;
  status: 'Completed' | 'In Consultation' | 'Scheduled';
}

export default function AdminDashboard() {
  // Mock Hospital Analytics Data
  const [appointments] = useState<AppointmentRecord[]>([
    {
      id: 'APT-901',
      patientName: 'Ali Raza',
      department: 'Neurology',
      doctor: 'Dr. Sarah Ahmed',
      time: '10:30 AM',
      status: 'In Consultation',
    },
    {
      id: 'APT-902',
      patientName: 'Sara Khan',
      department: 'Cardiology',
      doctor: 'Dr. Usman Tariq',
      time: '11:15 AM',
      status: 'Scheduled',
    },
    {
      id: 'APT-903',
      patientName: 'Hamza Malik',
      department: 'General OPD',
      doctor: 'Dr. Fatima Bilal',
      time: '09:00 AM',
      status: 'Completed',
    },
    {
      id: 'APT-904',
      patientName: 'Zainab Bibi',
      department: 'Orthopedics',
      doctor: 'Dr. Bilal Hassan',
      time: '12:00 PM',
      status: 'Scheduled',
    },
  ]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 p-6 pb-16">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 rounded-2xl flex justify-between items-center shadow-md">
          <div>
            <h1 className="text-2xl font-bold">Hospital Executive Dashboard</h1>
            <p className="text-slate-400 text-sm">Real-time Patient Flow, OPD Metrics & Analytics</p>
          </div>
          <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold px-3 py-1.5 rounded-full">
            System Online • Operational
          </span>
        </div>

        {/* METRICS STAT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Patients Today</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-extrabold text-slate-900">142</span>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">+12% vs yesterday</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Consultations</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-extrabold text-blue-600">18</span>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">6 OPD Rooms</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Available ICU Beds</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-extrabold text-slate-900">09 / 30</span>
              <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">70% Occupied</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg Wait Time</span>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-extrabold text-slate-900">14 min</span>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">-3 min optimized</span>
            </div>
          </div>
        </div>

        {/* MIDDLE SECTION: Department Capacity & Recent Appointments */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Recent Appointments Table */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b pb-3 border-slate-100">
              <h2 className="font-bold text-slate-900 text-lg">Today's Appointment Schedule</h2>
              <span className="text-xs font-semibold text-blue-600 cursor-pointer hover:underline">
                View All Records →
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-slate-700 text-xs uppercase font-semibold">
                  <tr>
                    <th className="p-3 rounded-l-lg">ID</th>
                    <th className="p-3">Patient</th>
                    <th className="p-3">Department</th>
                    <th className="p-3">Assigned Doctor</th>
                    <th className="p-3">Time</th>
                    <th className="p-3 rounded-r-lg">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {appointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-slate-50/80 transition">
                      <td className="p-3 font-bold text-slate-900">{apt.id}</td>
                      <td className="p-3 font-medium text-slate-800">{apt.patientName}</td>
                      <td className="p-3">{apt.department}</td>
                      <td className="p-3">{apt.doctor}</td>
                      <td className="p-3 font-mono text-xs">{apt.time}</td>
                      <td className="p-3">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                            apt.status === 'Completed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : apt.status === 'In Consultation'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {apt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Department Density Indicator */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="font-bold text-slate-900 text-lg border-b pb-3 border-slate-100">
              Department Load Analytics
            </h2>

            <div className="space-y-4 text-sm">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-slate-700">General Medicine</span>
                  <span className="text-xs font-bold text-slate-500">85% Load</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full w-[85%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-slate-700">Neurology OPD</span>
                  <span className="text-xs font-bold text-slate-500">60% Load</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-indigo-600 h-2 rounded-full w-[60%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-slate-700">Cardiology</span>
                  <span className="text-xs font-bold text-slate-500">40% Load</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full w-[40%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-slate-700">Emergency & Trauma</span>
                  <span className="text-xs font-bold text-slate-500">92% High Load</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-rose-500 h-2 rounded-full w-[92%]"></div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-xs font-bold text-slate-900 block mb-1">💡 Optimization Note</span>
              <p className="text-xs text-slate-500">
                Staff allocation is automatically prioritized toward General OPD based on morning intake volume.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}