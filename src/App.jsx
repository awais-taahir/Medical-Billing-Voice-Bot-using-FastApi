import { useState } from 'react';
import VoiceAgent from './components/VoiceAgent';

function App() {
  const [patientData, setPatientData] = useState(null);

  const handlePatientDataUpdate = (data) => {
    console.log('Patient data updated:', data);
    setPatientData(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-medical-light rounded-full mb-4">
            <svg
              className="w-12 h-12 text-medical-blue"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Medical Billing AI Agent
          </h1>
          <p className="text-gray-600 text-lg">
            Press &quot;Start Call&quot; to talk with the AI agent
          </p>
        </div>

        {/* Voice Agent Component */}
        <div className="mb-8">
          <VoiceAgent onPatientDataUpdate={handlePatientDataUpdate} />
        </div>

        {/* Patient Information Display */}
        <div className="bg-medical-light rounded-xl p-6 border border-blue-200">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
            <svg
              className="w-6 h-6 mr-2 text-medical-blue"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            Patient Information
          </h2>

          {!patientData ? (
            <div className="text-center py-8 text-gray-500">
              <svg
                className="w-16 h-16 mx-auto mb-3 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
              <p>No patient data available yet</p>
              <p className="text-sm mt-2">Start a call to fetch patient information</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Patient Name:
                </label>
                <p className="text-lg font-semibold text-gray-800">
                  {patientData.name || patientData.patient_name || 'N/A'}
                </p>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm">
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Insurance:
                </label>
                <p className="text-lg font-semibold text-gray-800">
                  {patientData.insurance || patientData.insurance_provider || 'N/A'}
                </p>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm">
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Policy Number:
                </label>
                <p className="text-lg font-semibold text-gray-800">
                  {patientData.policy || patientData.policy_number || 'N/A'}
                </p>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm">
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Claim Status:
                </label>
                <div className="flex items-center space-x-2">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                      patientData.claim_status === 'approved' || patientData.status === 'approved'
                        ? 'bg-green-100 text-green-800'
                        : patientData.claim_status === 'pending' || patientData.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : patientData.claim_status === 'denied' || patientData.status === 'denied'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {patientData.claim_status || patientData.status || 'N/A'}
                  </span>
                </div>
              </div>

              {/* Additional fields if available */}
              {patientData.patient_id && (
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Patient ID:
                  </label>
                  <p className="text-lg font-semibold text-gray-800">
                    {patientData.patient_id}
                  </p>
                </div>
              )}

              {(patientData.amount || patientData.claim_amount) && (
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Claim Amount:
                  </label>
                  <p className="text-lg font-semibold text-gray-800">
                    ${patientData.amount || patientData.claim_amount}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Powered by VAPI Voice AI & FastAPI</p>
        </div>
      </div>
    </div>
  );
}

export default App;
