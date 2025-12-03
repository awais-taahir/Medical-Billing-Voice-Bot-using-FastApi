import { useState, useEffect, useRef } from 'react';
import Vapi from '@vapi-ai/web';
import { getPatient, updateClaim } from '../api';

// ⚠️ IMPORTANT: Replace this with your actual VAPI Public Key
const VAPI_PUBLIC_KEY = 'cec0606e-0de1-4d4c-8289-a9aa80594a4d';

// ⚠️ IMPORTANT: Replace this with your actual VAPI Assistant ID
const VAPI_ASSISTANT_ID = 'a4d15f48-819c-4f0a-bf56-439a30ea0fe4';

const VoiceAgent = ({ onPatientDataUpdate }) => {
  const [callStatus, setCallStatus] = useState('idle'); // idle, connecting, connected, ended
  const [isCallActive, setIsCallActive] = useState(false);
  const [error, setError] = useState(null);
  const vapiRef = useRef(null);

  useEffect(() => {
    // Initialize VAPI
    const vapi = new Vapi(VAPI_PUBLIC_KEY);
    vapiRef.current = vapi;

    // Set up event listeners
    vapi.on('call-start', () => {
      console.log('Call started');
      setCallStatus('connected');
      setIsCallActive(true);
      setError(null);
    });

    vapi.on('call-end', () => {
      console.log('Call ended');
      setCallStatus('ended');
      setIsCallActive(false);
    });

    vapi.on('speech-start', () => {
      console.log('Assistant started speaking');
    });

    vapi.on('speech-end', () => {
      console.log('Assistant stopped speaking');
    });

    vapi.on('error', (error) => {
      console.error('VAPI Error:', error);
      setError(error.message || 'An error occurred');
      setCallStatus('idle');
      setIsCallActive(false);
    });

    // Handle function calls from VAPI
    vapi.on('message', async (message) => {
      console.log('Message from VAPI:', message);

      // Check if this is a function call
      if (message.type === 'function-call') {
        const { functionCall } = message;
        console.log('Function call received:', functionCall);

        try {
          let result;

          // Handle different function calls
          if (functionCall.name === 'getPatient') {
            const patientId = functionCall.parameters.id;
            console.log('Fetching patient with ID:', patientId);
            
            result = await getPatient(patientId);
            console.log('Patient data received:', result);
            
            // Update UI with patient data
            if (onPatientDataUpdate) {
              onPatientDataUpdate(result);
            }

            // Send result back to VAPI
            vapi.send({
              type: 'function-call-result',
              functionCallId: functionCall.id,
              result: result,
            });

          } else if (functionCall.name === 'updateClaim') {
            const { id, status } = functionCall.parameters;
            console.log('Updating claim:', id, status);
            
            result = await updateClaim(id, status);
            console.log('Claim updated:', result);

            // Update UI with claim data
            if (onPatientDataUpdate) {
              onPatientDataUpdate(result);
            }

            // Send result back to VAPI
            vapi.send({
              type: 'function-call-result',
              functionCallId: functionCall.id,
              result: result,
            });
          }
        } catch (error) {
          console.error('Error handling function call:', error);
          
          // Send error back to VAPI
          vapi.send({
            type: 'function-call-result',
            functionCallId: functionCall.id,
            error: error.message,
          });
        }
      }
    });

    // Cleanup on unmount
    return () => {
      if (vapiRef.current) {
        vapiRef.current.stop();
      }
    };
  }, [onPatientDataUpdate]);

  const startCall = async () => {
    try {
      setCallStatus('connecting');
      setError(null);

      // Start the call with your assistant
      await vapiRef.current.start(VAPI_ASSISTANT_ID);
    } catch (error) {
      console.error('Failed to start call:', error);
      setError(error.message || 'Failed to start call');
      setCallStatus('idle');
    }
  };

  const endCall = () => {
    if (vapiRef.current) {
      vapiRef.current.stop();
      setCallStatus('ended');
      setIsCallActive(false);
    }
  };

  const getStatusColor = () => {
    switch (callStatus) {
      case 'connected':
        return 'bg-green-500';
      case 'connecting':
        return 'bg-yellow-500';
      case 'ended':
        return 'bg-gray-500';
      default:
        return 'bg-blue-500';
    }
  };

  const getStatusText = () => {
    switch (callStatus) {
      case 'connected':
        return 'Connected';
      case 'connecting':
        return 'Connecting...';
      case 'ended':
        return 'Call Ended';
      default:
        return 'Idle';
    }
  };

  return (
    <div className="space-y-6">
      {/* Call Control Button */}
      <div className="flex justify-center">
        {!isCallActive ? (
          <button
            onClick={startCall}
            disabled={callStatus === 'connecting'}
            className="bg-medical-blue hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-full text-xl shadow-lg transform transition hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {callStatus === 'connecting' ? 'Connecting...' : 'Start Call'}
          </button>
        ) : (
          <button
            onClick={endCall}
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-4 px-12 rounded-full text-xl shadow-lg transform transition hover:scale-105"
          >
            End Call
          </button>
        )}
      </div>

      {/* Call Status */}
      <div className="flex items-center justify-center space-x-3">
        <span className="text-gray-700 font-semibold">Call Status:</span>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${getStatusColor()} animate-pulse`}></div>
          <span className="text-gray-900 font-medium">{getStatusText()}</span>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      )}

      {/* Instructions */}
      <div className="text-center text-gray-600 text-sm">
        {!isCallActive && (
          <p>Press &quot;Start Call&quot; to begin speaking with the AI Medical Billing Agent</p>
        )}
        {isCallActive && (
          <p>Speak naturally - the AI agent will help you with patient billing information</p>
        )}
      </div>
    </div>
  );
};

export default VoiceAgent;
