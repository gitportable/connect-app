// import { Route, Routes } from 'react-router-dom';
// import React, { useEffect, useState } from 'react';
// import { onAuthStateChanged } from 'firebase/auth';
// import { auth } from './firebase.js';

// import { Toaster } from 'react-hot-toast';
// import HomePage from './pages/HomePage';
// import AuthPage from './pages/AuthPage';
// import DashboardPage from './pages/DashboardPage';
// import AnalyticsPage from './pages/AnalyticsPage';
// // Option 1: if your messages are in a state called `messages`
// {messages.map((msg, i) => (
//   <div key={i} dangerouslySetInnerHTML={{ __html: msg.reply }} />
// ))}

// // Option 2: if using msg.text or msg.content
// <div dangerouslySetInnerHTML={{ __html: msg.reply || msg.text }} />
// function App() {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//     });
//     return () => unsubscribe();
//   }, []);

//   return (
//     <div>
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/auth" element={<AuthPage />} />
//         <Route path="/dashboard" element={user ? <DashboardPage /> : <AuthPage />} />
//         <Route path="/analytics" element={user ? <AnalyticsPage /> : <AuthPage />} />
//       </Routes>
//       <Toaster />
//     </div>
//   );
// }

// export default App;
import { Route, Routes } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase.js';

import { Toaster } from 'react-hot-toast';
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import AnalyticsPage from './pages/AnalyticsPage';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Add loading state

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false); // Done loading
    });
    return () => unsubscribe();
  }, []);

  // Show loading screen while checking auth
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="text-white text-2xl">Loading Connect...</div>
      </div>
    );
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={user ? <DashboardPage /> : <AuthPage />} />
        <Route path="/analytics" element={user ? <AnalyticsPage /> : <AuthPage />} />
      </Routes>
      <Toaster position="top-center" />
    </>
  );
}

export default App;