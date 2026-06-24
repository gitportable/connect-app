// components/AudioCallModal.jsx (New Component)
import React, { useState, useRef } from "react";
import axios from "axios";

const AudioCallModal = ({ isOpen, onClose, persona }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const modalRef = useRef(null);

  // Persona-themed backgrounds and avatars
  const personaThemes = {
    default: { bg: "bg-gradient-to-br from-blue-100 via-blue-200 to-indigo-200", avatar: "😊", name: "Riley (Default)" },
    friend: { bg: "bg-gradient-to-br from-green-100 via-lime-200 to-emerald-200", avatar: "😂", name: "Riley (Friend)" },
    therapist: { bg: "bg-gradient-to-br from-purple-100 via-violet-200 to-fuchsia-200", avatar: "🧠", name: "Riley (Therapist)" },
    bot: { bg: "bg-gradient-to-br from-gray-100 via-gray-200 to-slate-200", avatar: "🤖", name: "Riley (Bot)" },
  };

  const theme = personaThemes[persona] || personaThemes.default;

  const toggleRecording = async () => {
    if (isRecording) {
      mediaRecorder.stop();
      setIsRecording(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        let audioChunks = [];

        recorder.ondataavailable = (event) => {
          audioChunks.push(event.data);
        };

        recorder.onstop = () => {
          const audioBlob = new Blob(audioChunks, { type: "audio/wav" });
          console.log("Audio recorded:", audioBlob);

          const sendAudioToBackend = async () => {
            const formData = new FormData();
            formData.append("audio", audioBlob, "recording.wav");
            setIsProcessing(true);

            try {
              const response = await axios.post("http://localhost:5000/save_recording", formData, {
                headers: {
                  "Content-Type": "multipart/form-data",
                },
              });

              if (response.data.success) {
                console.log("Uploaded audio:", response.data);

                const outputResponse = await axios.get("http://localhost:5000/get_output");
                const audioUrl = outputResponse?.data?.output?.url;

                if (audioUrl) {
                  const fullUrl = `http://localhost:5000${audioUrl}`;
                  console.log("Playing AI response from:", fullUrl);
                  const aiAudio = new Audio(fullUrl);
                  aiAudio.play();
                } else {
                  console.warn("No audio found in output.");
                }
              }
            } catch (err) {
              console.error("Error sending/receiving voice data:", err);
            } finally {
              setIsProcessing(false);
              onClose(); // Close modal after processing
            }
          };

          sendAudioToBackend();
        };

        recorder.start();
        setMediaRecorder(recorder);
        setIsRecording(true);
      } catch (err) {
        console.error("Microphone access error:", err);
      }
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === modalRef.current) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${theme.bg}`}
      onClick={handleBackdropClick}
    >
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 max-w-md w-full mx-auto flex flex-col items-center space-y-6 shadow-2xl border border-white/20">
        {/* Persona Avatar */}
        <div className="w-32 h-32 rounded-full bg-teal-400 flex items-center justify-center text-4xl font-bold text-white shadow-lg border-4 border-white/50">
          {theme.avatar}
        </div>

        {/* Persona Name */}
        <h2 className="text-xl font-semibold text-gray-800 text-center">{theme.name}</h2>

        {/* Status Text */}
        <p className={`text-sm text-center ${
          isRecording ? "text-red-600" : isProcessing ? "text-yellow-600" : "text-gray-600"
        }`}>
          {isRecording ? "Recording... Speak now!" : isProcessing ? "Processing your voice..." : "Tap to start audio call"}
        </p>

        {/* Start/Stop Button */}
        <button
          onClick={toggleRecording}
          disabled={isProcessing}
          className={`w-24 h-24 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg transition-all duration-300 ${
            isRecording
              ? "bg-red-500 hover:bg-red-600 animate-pulse scale-105"
              : "bg-teal-500 hover:bg-teal-600 scale-100"
          } ${isProcessing ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {isRecording ? (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          )}
        </button>

        {/* Close Button */}
        {!isRecording && !isProcessing && (
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-sm underline"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

export default AudioCallModal;