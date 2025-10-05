// import React from 'react';
// import { Gift, UserPlus, Zap, ArrowRight, Smile, Truck, Landmark, TrendingUp } from 'lucide-react';
// import Footer from './Footer';

// // --- Utility Components ---

// // Component for the main referral program cards (Customer/Driver)
// const ReferralProgramCard = ({ icon: Icon, title, rewardText, benefits, buttonText, buttonColor, footerText }) => (
//   <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm">
//     <div className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: buttonColor }}>
//       <Icon className="w-8 h-8 text-white" />
//     </div>
//     <h2 className="text-2xl font-bold mb-1 text-center">{title}</h2>
//     <p className="text-gray-600 mb-6 text-center">{rewardText}</p>

//     <div className="p-4 bg-gray-50 rounded-lg text-left mb-6">
//       <h3 className="font-semibold mb-3 text-gray-800 text-center">Benefits & Rewards</h3>
//       <ul className="list-disc list-inside text-sm text-gray-700 space-y-2 ml-4">
//         {benefits.map((benefit, index) => (
//           <li key={index} className="flex items-start">
//             <span className="text-green-500 mr-2 flex-shrink-0">&bull;</span>
//             <span className="ml-1">{benefit}</span>
//           </li>
//         ))}
//       </ul>
//     </div>

//     <button 
//       className="w-full py-3 text-white font-bold rounded-lg transition duration-300 shadow-md"
//       style={{ backgroundColor: buttonColor }}
//     >
//       {buttonText}
//     </button>

//     <p className="text-xs text-gray-500 mt-3 text-center">{footerText}</p>
//   </div>
// );

// // Component for the "How Referrals Work" steps
// const ProcessStep = ({ number, title, description, colorClass }) => (
//   <div className="flex flex-col items-center text-center p-4 max-w-[200px] flex-1">
//     <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 text-white font-bold text-xl ${colorClass} shadow-md`}>
//       {number}
//     </div>
//     <h4 className="text-lg font-semibold mb-1">{title}</h4>
//     <p className="text-sm text-gray-600">{description}</p>
//   </div>
// );

// // Component for the "Growing Community" stats
// const StatCard = ({ icon: Icon, value, label }) => (
//   <div className="flex flex-col items-center text-center p-4">
//     <Icon className="w-10 h-10 mb-2 text-white opacity-80" />
//     <div className="text-3xl font-extrabold text-white mb-1">{value}</div>
//     <div className="text-base text-white opacity-90">{label}</div>
//   </div>
// );

// // --- Main Component ---

// const ReferralProgram = () => {
//   return (
//     <div className="min-h-screen bg-gray-50 font-sans">

//       {/* 1. Header and Program Cards Section */}
//       <section className="py-16 text-center">
//         <h1 className="text-4xl font-bold text-green-600 mb-4">Referral Program</h1>
//         <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
//           Earn rewards by referring friends and drivers to ZPROO. Help us grow the electric mobility community!
//         </p>

//         <div className="flex justify-center flex-wrap gap-8 px-4">

//           {/* Customer Referral Program Card */}
//           <ReferralProgramCard
//             icon={Gift}
//             title="Customer Referral Program"
//             rewardText="Refer friends and earn credits for your next rides"
//             benefits={[
//               "Earn ₹100 credit for each successful referral",
//               "Your friend gets ₹50 discount on first ride",
//               "No limit on referrals",
//               "Credits valid for 6 months",
//             ]}
//             buttonText="Start Referring Friends"
//             buttonColor="#34d399" /* Tailwind green-500 equivalent */
//             footerText="Share your referral code and earn credits"
//           />

//           {/* Driver Partner Referral Card */}
//           <ReferralProgramCard
//             icon={UserPlus}
//             title="Driver Partner Referral"
//             rewardText="Refer drivers and get bonus after they complete rides"
//             benefits={[
//               "Earn ₹2000 bonus per successful driver referral",
//               "Referred driver gets priority onboarding",
//               "Bonus paid after 10 days of active driving",
//               "Additional incentives for multiple referrals",
//             ]}
//             buttonText="Refer Driver Partners"
//             buttonColor="#f59e0b" /* Tailwind yellow-600 equivalent */
//             footerText="Help us find qualified drivers"
//           />
//         </div>
//       </section>

//       {/* --- Divider --- */}
//       <hr className="my-12 border-gray-200" />

//       {/* 2. How Referrals Work Section */}
//       <section className="py-16 bg-white shadow-lg">
//         <div className="max-w-6xl mx-auto px-4">
//           <h2 className="text-3xl font-bold text-center mb-12">How Referrals Work</h2>
//           <div className="flex justify-center items-start flex-wrap">
//             <ProcessStep
//               number={1}
//               title="Share"
//               description="Share your unique referral code with friends or potential drivers"
//               colorClass="bg-green-500"
//             />
//             <ProcessStep
//               number={2}
//               title="Sign Up"
//               description="Your referral signs up using your code and completes verification"
//               colorClass="bg-yellow-500"
//             />
//             <ProcessStep
//               number={3}
//               title="Activate"
//               description="They take their first ride or complete initial driving requirements"
//               colorClass="bg-green-500"
//             />
//             <ProcessStep
//               number={4}
//               title="Earn"
//               description="You receive your reward credits or bonus in your account"
//               colorClass="bg-yellow-500"
//             />
//           </div>
//         </div>
//       </section>

//       {/* 3. Join Our Growing Community (Footer Style) */}
//       <footer className="py-16 bg-gradient-to-r from-green-500 to-yellow-500 text-white text-center rounded-xl mx-auto max-w-7xl my-12">
//         <div className="max-w-5xl mx-auto px-4">
//           <h2 className="text-4xl font-bold mb-8">Join Our Growing Community</h2>

//           <div className="flex justify-around flex-wrap gap-8">
//             <StatCard icon={Smile} value="5000+" label="Happy Customers" />
//             <StatCard icon={Truck} value="500+" label="Driver Partners" />
//             <StatCard icon={Landmark} value="₹2L+" label="Rewards Distributed" />
//             <StatCard icon={TrendingUp} value="95%" label="Success Rate" />
//           </div>
//         </div>
//       </footer>
//       <Footer/>
//     </div>
//   );
// };

// export default ReferralProgram;


import React from 'react';
import { Gift, UserPlus, Zap, ArrowRight, Smile, Truck, Landmark, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import Footer from './Footer';

// --- Animation Variants ---
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// --- Utility Components ---

const ReferralProgramCard = ({ icon: Icon, title, rewardText, benefits, buttonText, buttonColor, footerText }) => (
  <motion.div
    className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    whileHover={{ y: -5 }}
    variants={fadeUp}
  >
    <div className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: buttonColor }}>
      <Icon className="w-8 h-8 text-white" />
    </div>
    <h2 className="text-2xl font-bold mb-1 text-center">{title}</h2>
    <p className="text-gray-600 mb-6 text-center">{rewardText}</p>

    <div className="p-4 bg-gray-50 rounded-lg text-left mb-6">
      <h3 className="font-semibold mb-3 text-gray-800 text-center">Benefits & Rewards</h3>
      <ul className="list-disc list-inside text-sm text-gray-700 space-y-2 ml-4">
        {benefits.map((benefit, index) => (
          <li key={index} className="flex items-start">
            <span className="text-green-500 mr-2 flex-shrink-0">&bull;</span>
            <span className="ml-1">{benefit}</span>
          </li>
        ))}
      </ul>
    </div>

    <button
      className="w-full py-3 text-white font-bold rounded-lg transition duration-300 shadow-md"
      style={{ backgroundColor: buttonColor }}
    >
      {buttonText}
    </button>

    <p className="text-xs text-gray-500 mt-3 text-center">{footerText}</p>
  </motion.div>
);

const ProcessStep = ({ number, title, description, colorClass }) => (
  <motion.div
    className="flex flex-col items-center text-center p-4 max-w-[200px] flex-1"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    whileHover={{ y: -4 }}
    variants={fadeUp}
  >
    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 text-white font-bold text-xl ${colorClass} shadow-md`}>
      {number}
    </div>
    <h4 className="text-lg font-semibold mb-1">{title}</h4>
    <p className="text-sm text-gray-600">{description}</p>
  </motion.div>
);

const StatCard = ({ icon: Icon, value, label }) => (
  <motion.div
    className="flex flex-col items-center text-center p-4"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    whileHover={{ y: -4 }}
    variants={fadeUp}
  >
    <Icon className="w-10 h-10 mb-2 text-white opacity-80" />
    <div className="text-3xl font-extrabold text-white mb-1">{value}</div>
    <div className="text-base text-white opacity-90">{label}</div>
  </motion.div>
);

// --- Main Component ---
const ReferralProgram = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">

      {/* Header & Program Cards */}
      <section className="py-16 text-center">
        <h1 className="text-4xl font-bold text-green-600 mb-4">Referral Program</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
          Earn rewards by referring friends and drivers to ZPROO. Help us grow the electric mobility community!
        </p>

        <div className="flex justify-center flex-wrap gap-8 px-4">
          <ReferralProgramCard
            icon={Gift}
            title="Customer Referral Program"
            rewardText="Refer friends and earn credits for your next rides"
            benefits={[
              "Earn ₹100 credit for each successful referral",
              "Your friend gets ₹50 discount on first ride",
              "No limit on referrals",
              "Credits valid for 6 months",
            ]}
            buttonText="Start Referring Friends"
            buttonColor="#34d399"
            footerText="Share your referral code and earn credits"
          />

          <ReferralProgramCard
            icon={UserPlus}
            title="Driver Partner Referral"
            rewardText="Refer drivers and get bonus after they complete rides"
            benefits={[
              "Earn ₹2000 bonus per successful driver referral",
              "Referred driver gets priority onboarding",
              "Bonus paid after 10 days of active driving",
              "Additional incentives for multiple referrals",
            ]}
            buttonText="Refer Driver Partners"
            buttonColor="#f59e0b"
            footerText="Help us find qualified drivers"
          />
        </div>
      </section>

      {/* How Referrals Work (Reduced Space) */}
      <section className="py-12 bg-white shadow-lg -mt-8">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How Referrals Work</h2>
          <div className="flex justify-center items-start flex-wrap gap-6">
            <ProcessStep number={1} title="Share" description="Share your unique referral code with friends or potential drivers" colorClass="bg-green-500" />
            <ProcessStep number={2} title="Sign Up" description="Your referral signs up using your code and completes verification" colorClass="bg-yellow-500" />
            <ProcessStep number={3} title="Activate" description="They take their first ride or complete initial driving requirements" colorClass="bg-green-500" />
            <ProcessStep number={4} title="Earn" description="You receive your reward credits or bonus in your account" colorClass="bg-yellow-500" />
          </div>
        </div>
      </section>

      {/* Join Our Growing Community */}
      <footer className="py-16 bg-gradient-to-r from-green-500 to-yellow-500 text-white text-center rounded-xl mx-auto max-w-7xl my-12">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-8">Join Our Growing Community</h2>
          <div className="flex justify-around flex-wrap gap-8">
            <StatCard icon={Smile} value="5000+" label="Happy Customers" />
            <StatCard icon={Truck} value="500+" label="Driver Partners" />
            <StatCard icon={Landmark} value="₹2L+" label="Rewards Distributed" />
            <StatCard icon={TrendingUp} value="95%" label="Success Rate" />
          </div>
        </div>
      </footer>

      <Footer />
    </div>
  );
};

export default ReferralProgram;
