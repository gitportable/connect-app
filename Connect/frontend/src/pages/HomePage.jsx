import React from "react";
import { Link } from "react-router-dom";
import Footer from "./FooterPage";
import { motion } from "motion/react";
import TestimonialSlider from "./TestimonialSlider";
const HomePage = () => {
  return (
    <div className="bg-gradient-to-br from-cyan-50 via-blue-100 to-teal-100 text-gray-800 font-sans">
      
      {/* Hero Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-teal-50 to-cyan-100">
        <motion.div 
         initial={{ opacity: 0.2, y: 100 }}
         transition={{ duration: 1 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: false }}
        
        className="max-w-7xl mx-auto text-center px-4 md:px-8">
          <h1 className="text-4xl md:text-6xl font-extrabold text-teal-700 mb-6 drop-shadow-sm">
            Welcome to Connect
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-10">
            Your personal AI-powered mental wellness support companion. Track emotions, chat with AI, and improve your well-being.
          </p>
          <Link
            to="/auth"
            className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-full shadow-xl transition duration-300"
          >
            Get Started
          </Link>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-r from-white to-sky-50 px-6">
        <motion.div 
        
        initial={{ opacity: 0.2, y: 100 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl font-bold text-center text-teal-700 mb-14">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: "Track Your Mood",
                desc: "Monitor your emotional well-being and visualize trends over time.",
                icon: "📅",
              },
              {
                title: "Talk with AI",
                desc: "Chat with our empathetic AI to share thoughts and reduce stress.",
                icon: "🤖",
              },
              {
                title: "Get Insights",
                desc: "Powerful analytics to help understand your mind better.",
                icon: "📈",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-tr from-white via-teal-50 to-blue-100 p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-teal-700">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* About / Why Us Section */}
      <section className="py-20 bg-gradient-to-br from-teal-700 to-cyan-600 text-white px-6">
        <motion.div

initial={{ opacity: 0.2, y: 100 }}
transition={{ duration: 1 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: false }}
         className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Connect?</h2>
          <p className="text-lg max-w-3xl mx-auto mb-8">
            In a fast-paced world, Connect is your safe space to reflect, talk, and grow with the help of AI. Designed for mental wellness, privacy, and peace.
          </p>
          <div className="flex justify-center items-center gap-6 flex-wrap mt-6">
            <span className="bg-white text-teal-700 font-semibold py-2 px-4 rounded-full shadow-md">🌿 Friendly UI</span>
            <span className="bg-white text-teal-700 font-semibold py-2 px-4 rounded-full shadow-md">🔒 100% Private</span>
            <span className="bg-white text-teal-700 font-semibold py-2 px-4 rounded-full shadow-md">📱 Mobile Ready</span>
          </div>
        </motion.div>
      </section>


<TestimonialSlider/>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-50 to-white px-6">
        <motion.div
         initial={{ opacity: 0.2, y: 100 }}
         transition={{ duration: 1 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: false }}
        className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl font-bold text-teal-700 mb-4">
            Ready to take care of your mind?
          </h2>
          <p className="mb-6 text-gray-700">Join Connect today and begin your journey to self-awareness.</p>
          <Link
            to="/auth"
            className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white py-3 px-8 rounded-full font-semibold shadow-lg transition"
          >
            Sign Up Free
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
//pages/HomePage.jsx (Slight tweak: Emphasize as "Choose Your Riley" header, ensure full-screen feel)
// import React from 'react';
// import { Link } from 'react-router-dom';
// import Navbar from '../components/Navbar';

// const personas = [
//   { id: 'default', name: 'Riley (Default)', subtitle: 'Warm mental health companion', avatar: '😊' },
//   { id: 'friend', name: 'Riley (Friend)', subtitle: 'Goofy Gen Z bestie', avatar: '😂' },
//   { id: 'therapist', name: 'Riley (Therapist)', subtitle: 'Calm emotional support', avatar: '🧠' },
//   { id: 'bot', name: 'Riley (Bot)', subtitle: 'Neutral factual assistant', avatar: '🤖' },
//   // If you want just 3: Comment out 'bot' or 'default'
// ];

// const HomePage = () => {
//   return (
//     <div className="flex h-screen bg-gray-50">
//       <Navbar />
//       <div className="flex-1 flex flex-col overflow-hidden">
//         <div className="flex-1 overflow-y-auto p-4 space-y-3">
//           <h1 className="text-2xl font-bold text-teal-700 mb-6 text-center">Choose Your Riley</h1> {/* Added prominent header */}
//           <p className="text-gray-600 text-center mb-4">Pick a personality to start chatting</p>
//           {personas.map((persona) => (
//             <Link
//               key={persona.id}
//               to={`/dashboard?persona=${persona.id}`}
//               className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
//             >
//               <div className="w-12 h-12 rounded-full bg-teal-400 flex items-center justify-center text-xl font-bold text-white">
//                 {persona.avatar}
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-900 truncate">{persona.name}</p>
//                 <p className="text-xs text-gray-500 truncate">{persona.subtitle}</p>
//               </div>
//               <div className="w-2 h-2 bg-green-500 rounded-full"></div>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HomePage;