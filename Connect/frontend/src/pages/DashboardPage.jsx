// import React, { useEffect, useState, useRef } from "react";
// import { auth } from "../firebase";
// import { signOut, onAuthStateChanged } from "firebase/auth";
// import { useNavigate } from "react-router-dom";
// import VoiceRecorder from "../components/VoiceRecorder";
// import Navbar from "../components/Navbar";
// import { useUserStore } from "../stores/useUserStore";
// import { motion } from "motion/react";

// const PERSONAS = [
//   {
//     key: "friend",
//     label: "Bro Mode",
//     img: "/images/friend.png",
//     description: "Casual, validating, friendly. No formal advice — like a close friend.",
//   },
//   {
//     key: "therapist",
//     label: "Therapist",
//     img: "/images/therapist.png",
//     description: "Calm, reflective therapist-style responses. Gentle guidance, no diagnoses.",
//   },
//   {
//     key: "bot",
//     label: "Normal Bot",
//     img: "/images/bot.png",
//     description: "Neutral, concise, factual. Good baseline to compare.",
//   },
// ];

// const DashboardPage = () => {
//   const { sessionCount, incrementSessionCount, logout } = useUserStore();
//   const { setUser, user } = useUserStore();

//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // Chat & persona states
//   const [selectedPersona, setSelectedPersona] = useState(PERSONAS[0].key);
//   const [messages, setMessages] = useState([]); // { role: 'user' | 'bot', text, audioUrl? }
//   const [userInput, setUserInput] = useState("");
//   const [status, setStatus] = useState("idle"); // idle | sending | error
//   const [isTyping, setIsTyping] = useState(false);
//   const [playVoice, setPlayVoice] = useState(true);

//   const audioRef = useRef(new Audio());
//   const chatWindowRef = useRef(null);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//       if (!currentUser) navigate("/");
//     });

//     return () => unsubscribe();
//   }, [navigate, setUser]);

//   useEffect(() => {
//     // scroll chat to bottom on new messages
//     const el = chatWindowRef.current;
//     if (el) el.scrollTop = el.scrollHeight;
//   }, [messages]);

//   const handleLogout = async () => {
//     await signOut(auth);
//     logout();
//     navigate("/");
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#dceff5] to-[#f5f8fa]">
//         <div className="w-10 h-10 border-4 border-teal-400 border-t-transparent rounded-full animate-spin"></div>
//       </div>
//     );
//   }

//   // Send text message -> backend /text_chat
//   const handleSendMessage = async () => {
//     if (!userInput.trim()) return;
//     const text = userInput.trim();
//     // show local user message immediately
//     setMessages((m) => [...m, { role: "user", text }]);
//     setUserInput("");
//     setStatus("sending");
//     setIsTyping(true);

//     try {
//       const res = await fetch("http://127.0.0.1:5000/text_chat", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ text, persona: selectedPersona }),
//       });

//       if (!res.ok) {
//         const errText = await res.text();
//         throw new Error(errText || `HTTP ${res.status}`);
//       }

//       const data = await res.json();
//       const replyText = data.reply || "(no reply)";
//       const audioUrl = data.url || null; // optional

//       // add Riley reply
//       setMessages((m) => [...m, { role: "bot", text: replyText, audioUrl }]);
//       setStatus("idle");
//       setIsTyping(false);

//       // play audio if available & allowed
//       if (playVoice && audioUrl) {
//         try {
//           audioRef.current.src = audioUrl;
//           await audioRef.current.play();
//         } catch (err) {
//           // browser autoplay may block; that's okay
//           console.warn("Audio play failed", err);
//         }
//       }
//     } catch (err) {
//       console.error("Send message error:", err);
//       setMessages((m) => [...m, { role: "bot", text: "Sorry — something went wrong. Try again." }]);
//       setStatus("error");
//       setIsTyping(false);
//     }
//   };

//   // quick helper for persona click
//   const onSelectPersona = (key) => {
//     setSelectedPersona(key);
//     // optional small system message showing persona changed
//     setMessages((m) => [...m, { role: "bot", text: `Persona switched to "${PERSONAS.find(p => p.key===key).label}".` }]);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0.2, y: 100 }}
//       transition={{ duration: 1 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: false }}
//       className="min-h-screen bg-gradient-to-br from-[#dceff5] to-[#f5f8fa] flex items-center justify-center p-4"
//     >
//       <Navbar />
//       <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl p-6 md:p-10 space-y-6">
//         {/* Header */}
//         <div className="flex justify-between items-center">
//           <h1 className="text-2xl font-bold text-teal-700">Connect Dashboard</h1>

//           <div className="flex items-center gap-4">
//             <button
//               onClick={handleLogout}
//               className="text-sm text-gray-600 hover:text-gray-800"
//             >
//               Logout
//             </button>
//           </div>
//         </div>

//         {/* Main: Voice left + Text chat right */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start md:items-stretch">
//           {/* Voice AI Listener (left) — unchanged, but fixed height on md+ so it matches chat card */}
//           <div className="flex flex-col items-center justify-center bg-gradient-to-br from-[#c0e7eb] to-[#e1f7f4] rounded-2xl p-6 shadow-md text-center border border-[#b5dee3] md:h-[520px]">
//             <VoiceRecorder />
//             <h2 className="text-lg font-semibold text-teal-800 mt-2">AI Listener</h2>
//             <p className="text-sm text-gray-600 mt-1">Talk to Riley through voice</p>
//           </div>

//           {/* Text Chat Card (right) */}
//           <div className="flex flex-col items-stretch bg-[#f9fafb] rounded-2xl p-6 shadow-md border border-gray-200 text-left md:h-[520px] min-h-0">
//             {/* Personas row */}
//             <div className="flex items-center justify-between mb-3">
//               <div className="flex items-center gap-4">
//                 {PERSONAS.map((p) => (
//                   <div
//                     key={p.key}
//                     onClick={() => onSelectPersona(p.key)}
//                     className={`flex flex-col items-center cursor-pointer transition transform ${
//                       selectedPersona === p.key ? "scale-105" : "opacity-90"
//                     }`}
//                     title={p.description}
//                   >
//                     <div
//                       className={`w-16 h-16 rounded-full overflow-hidden border-2 ${
//                         selectedPersona === p.key ? "border-teal-600" : "border-transparent"
//                       }`}
//                     >
//                       <img src={p.img} alt={p.label} className="w-full h-full object-cover" />
//                     </div>
//                     <div className="text-xs text-gray-600 mt-1 text-center">{p.label}</div>
//                   </div>
//                 ))}
//               </div>

//               <div className="flex items-center gap-3">
//                 <label className="flex items-center gap-2 text-sm text-gray-600">
//                   <input
//                     type="checkbox"
//                     checked={playVoice}
//                     onChange={(e) => setPlayVoice(e.target.checked)}
//                     className="w-4 h-4"
//                   />
//                   Play voice
//                 </label>
//                 <div className="text-xs text-gray-400">{status === "sending" ? "Thinking..." : ""}</div>
//               </div>
//             </div>

//             {/* Chat window */}
//             <div
//               ref={chatWindowRef}
//               className="flex-1 bg-white rounded-xl border border-teal-100 shadow-inner p-4 overflow-y-auto min-h-0"
//             >
//                             {messages.length === 0 ? (
//                 <div className="text-center text-gray-400 mt-8">
//                   Start a conversation — type a message or use voice on the left.
//                 </div>
//               ) : (
//                 messages.map((msg, i) => (
//                   <div
//                     key={i}
//                     className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} mb-3`}
//                   >
//                     <div
//                       className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
//                         msg.role === "user"
//                           ? "bg-teal-100 text-teal-900"
//                           : "bg-white text-gray-800 border border-gray-200"
//                       }`}
//                     >
//                       {/* THIS RENDERS BOLD + REAL YOUTUBE LINKS PERFECTLY */}
//                       <div
//                         dangerouslySetInnerHTML={{ __html: msg.text }}
//                         className="prose prose-invert max-w-none text-sm leading-relaxed
//                                    prose-strong:text-yellow-300 prose-strong:font-bold
//                                    prose-a:text-cyan-400 prose-a:underline prose-a:font-medium
//                                    hover:prose-a:text-cyan-300 transition-colors"
//                       />

//                       {/* Play voice button */}
//                       {msg.audioUrl && (
//                         <button
//                           onClick={() => {
//                             new Audio(`http://localhost:5000${msg.audioUrl}`).play();
//                           }}
//                           className="text-xs text-teal-600 hover:underline mt-2 block"
//                         >
//                           Play Voice
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 ))
//               )}

//               {/* Riley typing indicator */}
//               {isTyping && (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   transition={{ duration: 0.3 }}
//                   className="mr-auto my-2 p-3 rounded-lg bg-gray-100 text-gray-700 max-w-[60%] flex items-center gap-2 shadow-sm"
//                 >
//                   <div className="flex gap-1">
//                     <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
//                     <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.15s]"></span>
//                     <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:0.3s]"></span>
//                   </div>
//                   <span className="text-sm text-gray-500 ml-2">Riley is typing…</span>
//                 </motion.div>
//               )}
//             </div>

//             {/* Input row */}
//             <div className="mt-4 flex gap-2 items-center">
//               <input
//                 type="text"
//                 placeholder="Type your message..."
//                 value={userInput}
//                 onChange={(e) => setUserInput(e.target.value)}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter") handleSendMessage();
//                 }}
//                 className="flex-1 border border-teal-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
//               />
//               <button
//                 onClick={handleSendMessage}
//                 className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition"
//               >
//                 Send
//               </button>
//             </div>
//             <div className="text-xs text-gray-500 mt-2">Persona: <strong>{PERSONAS.find(p => p.key === selectedPersona).label}</strong></div>
//           </div>
//         </div>

//         {/* Question/Prompt Area */}
//         <div className="bg-white border border-teal-100 px-6 py-4 rounded-xl shadow-inner text-center text-gray-700 text-base font-medium">
//           How are you feeling today?
//         </div>

//         {/* Actions */}
//         <div className="flex justify-center gap-6">
//           <button className="bg-teal-600 text-white px-6 py-2 rounded-lg shadow hover:bg-teal-700 transition">
//             Start Session
//           </button>
//           <button
//             className="bg-red-400 text-white px-6 py-2 rounded-lg shadow hover:bg-red-500 transition"
//             onClick={() => {
//               incrementSessionCount();
//               console.log("Session Count is now:", sessionCount);
//             }}
//           >
//             End Session
//           </button>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default DashboardPage;
// src/pages/DashboardPage.jsx
import React, { useEffect, useState, useRef } from "react";
import { auth } from "../firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import VoiceRecorder from "../components/VoiceRecorder";
import Navbar from "../components/Navbar";
import { useUserStore } from "../stores/useUserStore";
import { motion, AnimatePresence } from "framer-motion";

const PERSONAS = [
  {
    key: "friend",
    label: "Bro Mode",
    img: "/images/friend.png",
    description: "Casual, validating, friendly. No formal advice — like a close friend.",
    voiceId: "pNInz6obpgDQGcFmaJgB",
  },
  {
    key: "therapist",
    label: "Therapist",
    img: "/images/therapist.png",
    description: "Calm, reflective therapist-style responses. Gentle guidance, no diagnoses.",
    voiceId: "EXAVITQu4vr4xnSDxMaL",
  },
  {
    key: "bot",
    label: "Normal Bot",
    img: "/images/bot.png",
    description: "Neutral, concise, factual. Good baseline to compare.",
    voiceId: "TX3LPaxmVT3sS1g6q5vE",
  },
];

const HELPLINE_MESSAGE = `
Hey, I've noticed you've been feeling pretty low for a while now. 
I'm really here for you, but if things feel too heavy, please reach out to someone who can help right away:<br>
<a href="https://988lifeline.org/" target="_blank" class="text-red-500 font-bold underline">National Suicide Prevention Lifeline – Call or text 988</a><br>
or text HOME to 741741 for Crisis Text Line.
You're not alone — it's okay to ask for help.
`;

const DashboardPage = () => {
  const { sessionCount, incrementSessionCount, logout } = useUserStore();
  const { setUser, user } = useUserStore();

  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [view, setView] = useState("bubbles"); // bubbles | chat | voice
  const [selectedPersona, setSelectedPersona] = useState(PERSONAS[0].key);
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showReflection, setShowReflection] = useState(false);
  const [reflectionScore, setReflectionScore] = useState(null);
  const [showHelpline, setShowHelpline] = useState(false);
  const [negativeCount, setNegativeCount] = useState(0);
  const [modalVideoUrl, setModalVideoUrl] = useState(null);
  const [playVoice, setPlayVoice] = useState(true);

  const chatWindowRef = useRef(null);
  const audioRef = useRef(new Audio());

  // Sound effects (place files in public/sounds/)
  const playPop = () => {
    const sound = new Audio("/sounds/pop.mp3");
    sound.volume = 0.4;
    sound.play().catch(() => {});
  };
  const playDing = () => {
    const sound = new Audio("/sounds/ding.mp3");
    sound.volume = 0.6;
    sound.play().catch(() => {});
  };

  // Reflection timer (5 minutes)
  useEffect(() => {
    let timer;
    if (view === "chat") {
      timer = setTimeout(() => setShowReflection(true), 5 * 60 * 1000);
    }
    return () => clearTimeout(timer);
  }, [view]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (!currentUser) navigate("/");
    });
    return () => unsubscribe();
  }, [navigate, setUser]);

  useEffect(() => {
    if (chatWindowRef.current) {
      chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
    }
  }, [messages]);

  // Privacy filter: redact phone, email, credit card
  const redactSensitive = (text) => {
    return text
      .replace(/\+?\d{1,3}[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g, "[PHONE REDACTED]")
      .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "[EMAIL REDACTED]")
      .replace(/\b(?:\d[ -]*?){13,19}\b/g, "[CARD REDACTED]");
  };

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;
    const text = userInput.trim();
    setMessages((m) => [...m, { role: "user", text }]);
    setUserInput("");
    setIsLoading(true);
    setIsTyping(true);

    // Simple negative sentiment detection
    const lower = text.toLowerCase();
    const negativeWords = ["sad", "depressed", "hopeless", "worthless", "alone", "suicide", "kill", "hate", "bad", "anxious", "panic", "overwhelmed"];
    if (negativeWords.some((w) => lower.includes(w))) {
      setNegativeCount((prev) => prev + 1);
      if (negativeCount >= 4) setShowHelpline(true);
    }

    try {
      const res = await fetch("http://127.0.0.1:5000/text_chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        text: userInput.trim(),
        persona: selectedPersona,
        voiceId: currentPersona.voiceId,  // <-- NEW: send voice ID
      }),
    });
    

      const data = await res.json();
      let reply = data.reply || "Sorry, something went wrong.";
      reply = redactSensitive(reply); // Privacy filter

      const audioUrl = data.url ? `http://127.0.0.1:5000${data.url}` : null;

      setMessages((m) => [...m, { role: "bot", text: reply, audioUrl }]);
      playDing();
    } catch (err) {
      setMessages((m) => [...m, { role: "bot", text: "Oops! Something went wrong." }]);
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  };

  const handleVoiceComplete = async (blob) => {
    const formData = new FormData();
    formData.append("audio", blob, "recording.wav");

    try {
      const res = await fetch("http://127.0.0.1:5000/save_recording", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setMessages((m) => [...m, { role: "user", text: "[Voice Message]" }]);

        const audioRes = await fetch("http://127.0.0.1:5000/get_output");
        const audioData = await audioRes.json();

        if (audioData.output?.url) {
          const fullUrl = `http://127.0.0.1:5000${audioData.output.url}`;
          setMessages((m) => [...m, { role: "bot", text: "[Voice Response]", audioUrl: fullUrl }]);
          playDing();
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const submitReflection = () => {
    if (reflectionScore) {
      fetch("http://127.0.0.1:5000/save_mood", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood: reflectionScore, timestamp: new Date() }),
      });
      setShowReflection(false);
    }
  };

  const handleLinkClick = (e) => {
    if (e.target.tagName.toLowerCase() === "a") {
      const href = e.target.getAttribute("href");
      if (href && (href.includes("youtube.com") || href.includes("youtu.be"))) {
        e.preventDefault();
        let videoId;
        if (href.includes("youtu.be/")) {
          videoId = href.split("youtu.be/")[1]?.split("?")[0];
        } else {
          const url = new URL(href);
          videoId = url.searchParams.get("v");
        }
        if (videoId) {
          setModalVideoUrl(`https://www.youtube.com/embed/${videoId}?autoplay=1`);
        }
      }
    }
  };

  const currentPersona = PERSONAS.find((p) => p.key === selectedPersona) || PERSONAS[0];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-cyan-100">
        <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-teal-50 to-cyan-100">
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-4 overflow-hidden">
        <AnimatePresence mode="wait">
          {/* Bubble Selection */}
          {view === "bubbles" && (
  <motion.div
    key="bubbles"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="relative w-full h-full flex items-center justify-center overflow-hidden"
  >
    {/* Animated Background with Soft Gradient + Particles */}
    <div className="absolute inset-0 bg-gradient-to-br from-teal-100 via-cyan-100 to-purple-100 opacity-70">
      {/* Floating particles (using CSS animation) */}
      <div className="absolute w-full h-full">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-40"
            style={{
              width: `${20 + Math.random() * 40}px`,
              height: `${20 + Math.random() * 40}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${10 + Math.random() * 10}s infinite linear`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>
    </div>

    {/* Welcome Text */}
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 1 }}
      className="relative z-10 text-center mb-12"
    >
      <h1 className="text-4xl md:text-6xl font-bold text-teal-800 mb-4">
        Welcome to Connect
      </h1>
      <p className="text-xl text-teal-700 opacity-90">
        Choose how you'd like to talk today 💙
      </p>
    </motion.div>

    {/* Persona Bubbles */}
    <div className="relative z-20 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24">
      {PERSONAS.map((p) => (
        <motion.div
          key={p.key}
          whileHover={{ scale: 1.15, rotate: 3 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            playPop();
            setSelectedPersona(p.key);
            setView("chat");
          }}
          className="relative cursor-pointer group"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 blur-3xl opacity-30 group-hover:opacity-60 transition-opacity" />

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden shadow-2xl mx-auto border-8 border-white relative"
          >
            <img src={p.img} alt={p.label} className="w-full h-full object-cover" />
            {/* Inner shine */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/30 to-transparent rounded-full" />
          </motion.div>

          <p className="text-center mt-6 text-2xl font-bold text-teal-800">{p.label}</p>

          {/* Tooltip */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 backdrop-blur-lg p-5 rounded-2xl shadow-2xl w-80 text-center text-base font-medium text-gray-800 border border-teal-200">
            {p.description}
          </div>
        </motion.div>
      ))}
    </div>

    {/* Add this CSS in your index.css or a <style> tag */}
    <style jsx>{`
      @keyframes float {
        0% { transform: translateY(0) translateX(0); }
        50% { transform: translateY(-100px) translateX(20px); }
        100% { transform: translateY(0) translateX(0); }
      }
      .animate-float {
        animation: float 12s infinite ease-in-out;
      }
    `}</style>
  </motion.div>
)}

          {/* Chat View */}
          {view === "chat" && (
            <motion.div
              key="chat"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-6 flex flex-col h-[90vh]"
            >
              <div className="flex items-center mb-4">
                <button onClick={() => setView("bubbles")} className="text-teal-600 text-2xl mr-4">
                  ←
                </button>
                <img src={currentPersona.img} alt={currentPersona.label} className="w-12 h-12 rounded-full mr-3" />
                <h2 className="font-bold text-xl text-teal-700">{currentPersona.label}</h2>
              </div>

              <div
                ref={chatWindowRef}
                className="flex-1 overflow-y-auto mb-4 p-4 bg-gray-50 rounded-2xl space-y-4"
                onClick={handleLinkClick}
              >
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl ${
                        m.role === "user" ? "bg-teal-500 text-white" : "bg-gray-200 text-gray-800"
                      }`}
                      dangerouslySetInnerHTML={{ __html: m.text }}
                    />
                  </motion.div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-200 p-4 rounded-2xl animate-pulse flex items-center gap-2">
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></div>
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-300"></div>
                    </div>
                  </div>
                )}

                {isTyping && (
                  <div className="text-gray-500 text-sm">Riley is thinking...</div>
                )}
              </div>

              <div className="flex gap-3">
                <input
                  className="flex-1 p-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type your message..."
                />
                <button onClick={handleSendMessage} className="bg-teal-500 text-white px-6 rounded-full">
                  Send
                </button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setView("voice")}
                  className="bg-blue-500 text-white p-4 rounded-full"
                >
                  🎤
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Voice View */}
          {view === "voice" && (
            <motion.div
              key="voice"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 relative"
            >
              <button onClick={() => setView("chat")} className="absolute top-4 right-4 text-gray-600 text-2xl">
                ✕
              </button>
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-40 h-40 rounded-full overflow-hidden shadow-xl mb-8 border-4 border-teal-400"
                >
                  <img src={currentPersona.img} alt={currentPersona.label} className="w-full h-full object-cover" />
                </motion.div>
                <VoiceRecorder onRecordingComplete={handleVoiceComplete} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Daily Reflection Modal */}
      <AnimatePresence>
        {showReflection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
            >
              <h3 className="text-2xl font-bold text-teal-700 mb-4">Quick Check-in</h3>
              <p className="mb-6 text-gray-700">How are you feeling right now?</p>
              <div className="flex justify-center gap-6 mb-6">
                {[1, 2, 3, 4, 5].map((score) => (
                  <button
                    key={score}
                    onClick={() => setReflectionScore(score)}
                    className={`w-12 h-12 rounded-full text-xl font-bold ${
                      reflectionScore === score ? "bg-teal-500 text-white" : "bg-gray-200"
                    }`}
                  >
                    {score}
                  </button>
                ))}
              </div>
              <button
                onClick={submitReflection}
                disabled={!reflectionScore}
                className="bg-teal-500 text-white px-6 py-3 rounded-full disabled:opacity-50"
              >
                Submit
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Helpline Alert */}
      <AnimatePresence>
        {showHelpline && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-red-100 border-4 border-red-500 rounded-2xl p-6 max-w-lg shadow-2xl z-50"
          >
            <div dangerouslySetInnerHTML={{ __html: HELPLINE_MESSAGE }} />
            <button onClick={() => setShowHelpline(false)} className="mt-4 text-red-600 underline">
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* YouTube Video Popup */}
      {modalVideoUrl && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="relative bg-white rounded-2xl p-4 max-w-4xl w-full">
            <button
              onClick={() => setModalVideoUrl(null)}
              className="absolute -top-4 -right-4 bg-red-500 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl shadow-lg"
            >
              ×
            </button>
            <iframe
              width="100%"
              height="500"
              src={modalVideoUrl}
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;

// src/pages/DashboardPage.jsx   ← THIS IS THE ONLY FILE YOU NEED TO CHANGE
// import React, { useEffect, useState, useRef } from "react";
// import axios from "axios";
// import VoiceRecorder from "../components/VoiceRecorder";
// import Navbar from "../components/Navbar";

// const PERSONAS = ["friend", "therapist", "bot"];

// const DashboardPage = () => {
//   const [messages, setMessages] = useState([]);        // ← your chat messages
//   const [input, setInput] = useState("");              // ← text box
//   const [persona, setPersona] = useState("friend");    // ← current persona
//   const [isTyping, setIsTyping] = useState(false);

//   const chatEndRef = useRef(null);

//   const scrollToBottom = () => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const userMsg = { role: "user", text: input };
//     setMessages(prev => [...prev, userMsg]);
//     setInput("");
//     setIsTyping(true);

//     try {
//       const res = await axios.post("http://localhost:5000/text_chat", {
//         text: input,
//         persona: persona,
//       });

//       const botMsg = {
//         role: "bot",
//         text: res.data.reply,        // ← this contains <b> and <a> tags
//         audioUrl: res.data.url,
//       };
//       setMessages(prev => [...prev, botMsg]);

//       // Auto-play voice if you have it
//       if (res.data.url) {
//         new Audio(`http://localhost:5000${res.data.url}`).play();
//       }
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setIsTyping(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100 flex flex-col">
//       <Navbar />

//       {/* Persona Selector */}
//       <div className="flex justify-center gap-4 p-4 bg-white shadow">
//         {PERSONAS.map(p => (
//           <button
//             key={p}
//             onClick={() => setPersona(p)}
//             className={`px-6 py-2 rounded-full font-medium capitalize transition ${
//               persona === p
//                 ? "bg-teal-600 text-white"
//                 : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//             }`}
//           >
//             {p === "friend" ? "Bro Mode" : p === "therapist" ? "Therapist" : "Normal Bot"}
//           </button>
//         ))}
//       </div>

//       {/* Chat Messages */}
//       <div className="flex-1 overflow-y-auto p-6 space-y-4 max-w-4xl mx-auto w-full">
//         {messages.map((msg, i) => (
//           <div
//             key={i}
//             className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
//           >
//             <div
//               className={`max-w-lg p-4 rounded-2xl shadow-md ${
//                 msg.role === "user"
//                   ? "bg-blue-600 text-white"
//                   : "bg-white text-gray-800 border border-gray-200"
//               }`}
//             >
//               {/* THIS LINE FIXES EVERYTHING */}
//               <div
//                 dangerouslySetInnerHTML={{ __html: msg.text }}
//                 className="leading-relaxed prose prose-sm max-w-none
//                            prose-strong:text-yellow-500 prose-strong:font-bold
//                            prose-a:text-cyan-500 prose-a:underline hover:prose-a:text-cyan-400"
//               />
//             </div>
//           </div>
//         ))}

//         {isTyping && (
//           <div className="flex justify-start">
//             <div className="bg-gray-200 text-gray-600 p-4 rounded-2xl">
//               Riley is typing<span className="animate-pulse">...</span>
//             </div>
//           </div>
//         )}
//         <div ref={chatEndRef} />
//       </div>

//       {/* Input Box */}
//       <div className="p-4 bg-white border-t">
//         <div className="max-w-4xl mx-auto flex gap-3">
//           <input
//             type="text"
//             value={input}
//             onChange={e => setInput(e.target.value)}
//             onKeyPress={e => e.key === "Enter" && sendMessage()}
//             placeholder="Type your message..."
//             className="flex-1 px-5 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500"
//           />
//           <button
//             onClick={sendMessage}
//             className="px-8 py-3 bg-teal-600 text-white rounded-full font-semibold hover:bg-teal-700 transition"
//           >
//             Send
//           </button>
//         </div>
//       </div>

//       <VoiceRecorder />
//     </div>
//   );
// };

// export default DashboardPage;