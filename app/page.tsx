'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';

interface PatientData {
  patientName: string;
  age: string;
  gender: string;
  symptoms: string;
  severity: string;
  ticketId?: string;
  assignedDept?: string;
  recommendedDoctor?: string;
}

export default function PatientPortal() {
  const [formData, setFormData] = useState<PatientData>({
    patientName: '',
    age: '',
    gender: 'Male',
    symptoms: '',
    severity: 'Mild',
  });

  const [submittedData, setSubmittedData] = useState<PatientData | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.patientName || !formData.symptoms) return;

    setSubmittedData({
      ...formData,
      ticketId: `HMS-${Math.floor(1000 + Math.random() * 9000)}`,
      assignedDept: formData.symptoms.toLowerCase().includes('headache') || formData.symptoms.toLowerCase().includes('brain')
        ? 'Neurology Department'
        : formData.symptoms.toLowerCase().includes('chest') || formData.symptoms.toLowerCase().includes('heart')
        ? 'Cardiology Department'
        : 'General OPD & Medicine',
      recommendedDoctor: 'Dr. Sarah Ahmed (Senior Consultant)',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-16">
      <section className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white py-12 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <h1 className="text-3xl md:text-4xl font-extrabold">CarePlus Patient Portal & Triage</h1>
          <p className="text-slate-300 text-sm md:text-base">
            Enter patient details and clinical symptoms to route automatically to the right department.
          </p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-6 -mt-6">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 md:p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span className="w-3 h-3 bg-blue-600 rounded-full"></span>
            Patient Intake & Symptom Form
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Patient Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Ali Raza"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Age</label>
                <input
                  type="number"
                  required
                  placeholder="e.g., 28"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Symptoms Description</label>
              <textarea
                rows={3}
                required
                placeholder="Describe current discomfort (e.g., severe headache for 2 days...)"
                value={formData.symptoms}
                onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Severity Level</label>
              <div className="flex gap-4">
                {['Mild', 'Moderate', 'Severe'].map((level) => (
                  <label key={level} className="flex items-center space-x-2 text-sm cursor-pointer">
                    <input
                      type="radio"
                      name="severity"
                      value={level}
                      checked={formData.severity === level}
                      onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span>{level}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md transition"
            >
              Generate Triage Ticket
            </button>
          </form>

          {submittedData && (
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4 border-b border-blue-200 pb-3">
                <div>
                  <span className="text-xs font-bold text-blue-600 uppercase">Triage Ticket Created</span>
                  <h3 className="text-lg font-bold text-slate-900">{submittedData.ticketId}</h3>
                </div>
                <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Status: Active
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                <div>
                  <span className="text-slate-500 block text-xs">Patient Name</span>
                  <strong className="text-slate-900">{submittedData.patientName}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Age / Gender</span>
                  <strong className="text-slate-900">{submittedData.age} Yrs / {submittedData.gender}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Assigned Department</span>
                  <strong className="text-blue-700">{submittedData.assignedDept}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Consultant</span>
                  <strong className="text-slate-900">{submittedData.recommendedDoctor}</strong>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Link
                  href="/workspace"
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-center text-sm font-semibold py-2.5 rounded-lg transition"
                >
                  Proceed to Doctor Workbench →
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}