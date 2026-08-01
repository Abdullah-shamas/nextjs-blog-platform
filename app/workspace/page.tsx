'use client';

import { useState } from 'react';

interface PatientRecord {
  id: string;
  name: string;
  age: number;
  gender: string;
  symptom: string;
  status: 'Pending' | 'Completed';
  notes: string;
  prescription: string;
}

export default function DoctorWorkbench() {
  // Mock Patient Queue Data
  const [patients, setPatients] = useState<PatientRecord[]>([
    {
      id: 'HMS-1021',
      name: 'Ali Raza',
      age: 28,
      gender: 'Male',
      symptom: 'Severe headache on left side for 2 days with light sensitivity.',
      status: 'Pending',
      notes: '',
      prescription: '',
    },
    {
      id: 'HMS-1022',
      name: 'Sara Khan',
      age: 34,
      gender: 'Female',
      symptom: 'Chest tightness and shortness of breath during morning walk.',
      status: 'Pending',
      notes: '',
      prescription: '',
    },
    {
      id: 'HMS-1023',
      name: 'Usman Tariq',
      age: 45,
      gender: 'Male',
      symptom: 'Persistent dry cough and mild fever since yesterday.',
      status: 'Completed',
      notes: 'Patient advised blood test and rest.',
      prescription: 'Paracetamol 500mg - 1 tab 3x daily',
    },
  ]);

  const [selectedPatient, setSelectedPatient] = useState<PatientRecord>(patients[0]);
  const [clinicalNotes, setClinicalNotes] = useState('');
  const [prescription, setPrescription] = useState('');

  // Handle Select Patient
  const handleSelectPatient = (patient: PatientRecord) => {
    setSelectedPatient(patient);
    setClinicalNotes(patient.notes || '');
    setPrescription(patient.prescription || '');
  };

  // Save Diagnosis / Prescription
  const handleSaveConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedPatients = patients.map((p) => {
      if (p.id === selectedPatient.id) {
        return {
          ...p,
          notes: clinicalNotes,
          prescription: prescription,
          status: 'Completed' as const,
        };
      }
      return p;
    });

    setPatients(updatedPatients);
    setSelectedPatient({
      ...selectedPatient,
      notes: clinicalNotes,
      prescription: prescription,
      status: 'Completed',
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 rounded-2xl flex justify-between items-center shadow-md">
          <div>
            <h1 className="text-2xl font-bold">Doctor Clinical Workbench</h1>
            <p className="text-slate-400 text-sm">Consultation Management & Medical Prescription Desk</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-xl text-right">
            <span className="text-xs text-slate-400 block">Attending Consultant</span>
            <span className="font-semibold text-blue-400">Dr. Sarah Ahmed (MD)</span>
          </div>
        </div>

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT: Patient Queue */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b pb-3 border-slate-100">
              <h2 className="font-bold text-slate-900">Patient Intake Queue</h2>
              <span className="text-xs bg-slate-100 text-slate-600 font-semibold px-2.5 py-1 rounded-full">
                {patients.filter((p) => p.status === 'Pending').length} Pending
              </span>
            </div>

            <div className="space-y-3">
              {patients.map((patient) => {
                const isSelected = patient.id === selectedPatient.id;
                return (
                  <div
                    key={patient.id}
                    onClick={() => handleSelectPatient(patient)}
                    className={`p-4 rounded-xl border cursor-pointer transition ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50/50 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-bold text-blue-600">{patient.id}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          patient.status === 'Completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {patient.status}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900">{patient.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {patient.age} Yrs • {patient.gender}
                    </p>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-1 italic">
                      "{patient.symptom}"
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Active Consultation Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
            
            {/* Active Patient Details Banner */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Patient</span>
                <h2 className="text-xl font-bold text-slate-900">{selectedPatient.name} ({selectedPatient.id})</h2>
                <p className="text-xs text-slate-500">{selectedPatient.age} Years Old • {selectedPatient.gender}</p>
              </div>
              <span className="text-xs bg-blue-100 text-blue-800 font-bold px-3 py-1.5 rounded-lg border border-blue-200">
                General OPD
              </span>
            </div>

            {/* Reported Symptoms Box */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase">Chief Complaint / Reported Symptoms</label>
              <div className="p-3.5 bg-amber-50/60 border border-amber-200 text-slate-800 text-sm rounded-xl">
                {selectedPatient.symptom}
              </div>
            </div>

            {/* Doctor Form */}
            <form onSubmit={handleSaveConsultation} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Clinical Diagnosis & Examination Notes
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Enter physical examination findings and diagnostic notes..."
                  value={clinicalNotes}
                  onChange={(e) => setClinicalNotes(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Prescription & Treatment Plan
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g., Tab Panadol 500mg (1-0-1 for 3 days), Rest, Hydration..."
                  value={prescription}
                  onChange={(e) => setPrescription(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm py-2.5 px-6 rounded-xl transition shadow-md shadow-emerald-600/20"
                >
                  Save & Complete Consultation
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}