// import React from 'react';
// import { Briefcase, Truck, Zap, Users, Heart, TrendingUp } from 'lucide-react';
// import Footer from './Footer';

// // Utility component for the "Why Work at ZPROO?" section cards
// const ValuePropCard = ({ icon: Icon, title, description, color }) => (
//     <div className="flex flex-col items-center text-center p-4">
//         <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${color}`}>
//             <Icon className="w-8 h-8 text-white" />
//         </div>
//         <h3 className="text-xl font-semibold mb-2">{title}</h3>
//         <p className="text-gray-600 max-w-xs">{description}</p>
//     </div>
// );

// // Utility component for the "Our Hiring Process" steps
// const HiringStep = ({ number, title, description, colorClass }) => (
//     <div className="flex flex-col items-center text-center p-4">
//         <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 text-white font-bold text-xl ${colorClass}`}>
//             {number}
//         </div>
//         <h4 className="text-lg font-semibold mb-1">{title}</h4>
//         <p className="text-sm text-gray-600 max-w-[150px]">{description}</p>
//     </div>
// );

// // --- Main Component ---

// const Careers = () => {
//     return (
//         <div className="min-h-screen bg-gray-50 font-sans">

//             {/* 1. Join ZPROO Team Section */}
//             <section className="py-16 text-center">
//                 <h1 className="text-4xl font-bold text-[#1a3a3a] mb-4">Join ZPROO Team</h1>
//                 <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
//                     Be part of the electric mobility revolution. We're building the future of sustainable transportation and looking for passionate individuals to join our growing team.
//                 </p>

//                 <div className="flex justify-center flex-wrap gap-8 px-4">

//                     {/* Associate / Office Positions Card */}
//                     <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm">
//                         <div className="w-16 h-16 rounded-xl bg-green-500 flex items-center justify-center mx-auto mb-6">
//                             <Briefcase className="w-8 h-8 text-white" />
//                         </div>
//                         <h2 className="text-2xl font-bold mb-3">Associate / Office Positions</h2>
//                         <p className="text-gray-600 mb-6">
//                             Join our team in various office roles including technology, operations, marketing, and customer support
//                         </p>
//                         <div className="p-4 bg-gray-50 rounded-lg text-left mb-6">
//                             <h3 className="font-semibold mb-2">Benefits & Perks</h3>
//                             <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
//                                 <li>Competitive salary packages</li>
//                                 <li>Health insurance</li>
//                                 <li>Flexible working hours</li>
//                                 <li>Growth opportunities</li>
//                                 <li>EV ride allowances</li>
//                             </ul>
//                         </div>
//                         <button className="w-full py-3 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition duration-300">
//                             Apply for Office Role
//                         </button>
//                     </div>

//                     {/* Driver Partner Program Card */}
//                     <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm">
//                         <div className="w-16 h-16 rounded-xl bg-yellow-500 flex items-center justify-center mx-auto mb-6">
//                             <Truck className="w-8 h-8 text-white" />
//                         </div>
//                         <h2 className="text-2xl font-bold mb-3">Driver Partner Program</h2>
//                         <p className="text-gray-600 mb-6">
//                             Become a driver partner and earn with our electric vehicle fleet
//                         </p>
//                         <div className="p-4 bg-gray-50 rounded-lg text-left mb-6">
//                             <h3 className="font-semibold mb-2">Benefits & Perks</h3>
//                             <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
//                                 <li>Company-provided EVs</li>
//                                 <li>Flexible working hours</li>
//                                 <li>Weekly payouts</li>
//                                 <li>Insurance coverage</li>
//                                 <li>Training & support</li>
//                             </ul>
//                         </div>
//                         <button className="w-full py-3 bg-yellow-500 text-white font-bold rounded-lg hover:bg-yellow-600 transition duration-300">
//                             Join as Driver Partner
//                         </button>
//                     </div>
//                 </div>
//             </section>

//             {/* --- Divider --- */}
//             <hr className="my-12 border-gray-200" />

//             {/* 2. Why Work & Hiring Process Section */}
//             <section className="py-16 bg-gray-100">
//                 <div className="max-w-6xl mx-auto px-4">

//                     {/* Why Work at ZPROO? */}
//                     <h2 className="text-3xl font-bold text-center mb-12">Why Work at ZPROO?</h2>
//                     <div className="flex justify-around flex-wrap mb-16">
//                         <ValuePropCard
//                             icon={TrendingUp}
//                             title="Growth Focused"
//                             description="Rapid career growth opportunities in a fast-scaling startup environment"
//                             color="bg-green-500"
//                         />
//                         <ValuePropCard
//                             icon={Users}
//                             title="Great Team"
//                             description="Work with passionate, talented individuals who care about making an impact"
//                             color="bg-yellow-500"
//                         />
//                         <ValuePropCard
//                             icon={Heart}
//                             title="Purpose Driven"
//                             description="Contribute to sustainable transportation and environmental protection"
//                             color="bg-green-500"
//                         />
//                     </div>

//                     {/* Our Hiring Process */}
//                     <div className="bg-white p-8 rounded-xl shadow-lg">
//                         <h2 className="text-3xl font-bold text-center mb-12">Our Hiring Process</h2>
//                         <div className="flex justify-center items-start flex-wrap">
//                             <HiringStep
//                                 number={1}
//                                 title="Apply"
//                                 description="Submit your application through our portal with your resume"
//                                 colorClass="bg-green-500"
//                             />
//                             {/* Note: The visual connector lines between steps are a pure CSS detail and omitted for simplicity but can be added with ::after/::before pseudoelements. */}
//                             <HiringStep
//                                 number={2}
//                                 title="Screen"
//                                 description="Initial screening call to discuss your background and interest"
//                                 colorClass="bg-yellow-500"
//                             />
//                             <HiringStep
//                                 number={3}
//                                 title="Interview"
//                                 description="In-depth interviews with team members and leadership"
//                                 colorClass="bg-green-500"
//                             />
//                             <HiringStep
//                                 number={4}
//                                 title="Onboard"
//                                 description="Welcome to the team! Complete onboarding and start your journey"
//                                 colorClass="bg-yellow-500"
//                             />
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {/* 3. Ready to Make an Impact? Footer */}
//             <footer className="py-16 bg-gradient-to-r from-green-500 to-yellow-500 text-white text-center">
//                 <div className="max-w-4xl mx-auto px-4">
//                     <h2 className="text-4xl font-bold mb-4">Ready to Make an Impact?</h2>
//                     <p className="text-lg mb-8">
//                         Join our mission to transform urban transportation. Your career, your impact, your future starts here.
//                     </p>
//                     <div className="flex justify-center space-x-4 mb-8">
//                         <button className="py-3 px-8 bg-white text-green-600 font-bold rounded-lg hover:opacity-90 transition duration-300 shadow-md">
//                             View Open Positions
//                         </button>
//                         <button className="py-3 px-8 border border-white bg-transparent text-white font-bold rounded-lg hover:bg-white hover:text-green-600 transition duration-300 shadow-md">
//                             Contact HR Team
//                         </button>
//                     </div>

//                     {/* Email CTA */}
//                     <div className="flex items-center justify-center p-4 bg-black bg-opacity-10 rounded-lg">
//                         <p className="flex items-center text-sm">
//                             <Zap className="w-4 h-4 mr-2" /> Send your resume to: <a href="mailto:careers@zproo.com" className="ml-1 font-semibold underline">careers@zproo.com</a>
//                         </p>
//                     </div>
//                 </div>
//             </footer>
//             <Footer/>
//         </div>
//     );
// };

// export default Careers;


// src/components/CareersPage.jsx
import React from 'react';
import { Briefcase, Truck, Zap, Users, Heart, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import Footer from './Footer';

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

// Utility component for the "Why Work at ZPROO?" section cards
const ValuePropCard = ({ icon: Icon, title, description, color }) => (
  <motion.div
    className="flex flex-col items-center text-center p-4 transition-transform hover:scale-105"
    variants={fadeUp}
    whileHover={{ y: -8 }}
  >
    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${color}`}>
      <Icon className="w-8 h-8 text-white" />
    </div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-600 max-w-xs">{description}</p>
  </motion.div>
);

// Utility component for the "Our Hiring Process" steps
const HiringStep = ({ number, title, description, colorClass }) => (
  <motion.div
    className="flex flex-col items-center text-center p-4 transition-transform hover:scale-105"
    variants={fadeUp}
    whileHover={{ y: -6 }}
  >
    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 text-white font-bold text-xl ${colorClass}`}>
      {number}
    </div>
    <h4 className="text-lg font-semibold mb-1">{title}</h4>
    <p className="text-sm text-gray-600 max-w-[150px]">{description}</p>
  </motion.div>
);

// --- Main Component ---
const Careers = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">

      {/* 1. Join ZPROO Team Section */}
      <section className="py-16 text-center">
        <motion.h1
          className="text-4xl font-bold text-[#1a3a3a] mb-4"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
        >
          Join ZPROO Team
        </motion.h1>
        <motion.p
          className="text-lg text-gray-600 max-w-2xl mx-auto mb-12"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
        >
          Be part of the electric mobility revolution. We're building the future of sustainable transportation and looking for passionate individuals to join our growing team.
        </motion.p>

        <div className="flex justify-center flex-wrap gap-8 px-4">
          {/* Associate / Office Positions Card */}
          <motion.div
            className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm hover:shadow-2xl transition duration-300"
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
          >
            <div className="w-16 h-16 rounded-xl bg-green-500 flex items-center justify-center mx-auto mb-6">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Associate / Office Positions</h2>
            <p className="text-gray-600 mb-6">
              Join our team in various office roles including technology, operations, marketing, and customer support
            </p>
            <div className="p-4 bg-gray-50 rounded-lg text-left mb-6">
              <h3 className="font-semibold mb-2">Benefits & Perks</h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
                <li>Competitive salary packages</li>
                <li>Health insurance</li>
                <li>Flexible working hours</li>
                <li>Growth opportunities</li>
                <li>EV ride allowances</li>
              </ul>
            </div>
            <button className="w-full py-3 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition duration-300">
              Apply for Office Role
            </button>
          </motion.div>

          {/* Driver Partner Program Card */}
          <motion.div
            className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm hover:shadow-2xl transition duration-300"
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
          >
            <div className="w-16 h-16 rounded-xl bg-yellow-500 flex items-center justify-center mx-auto mb-6">
              <Truck className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Driver Partner Program</h2>
            <p className="text-gray-600 mb-6">
              Become a driver partner and earn with our electric vehicle fleet
            </p>
            <div className="p-4 bg-gray-50 rounded-lg text-left mb-6">
              <h3 className="font-semibold mb-2">Benefits & Perks</h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
                <li>Company-provided EVs</li>
                <li>Flexible working hours</li>
                <li>Weekly payouts</li>
                <li>Insurance coverage</li>
                <li>Training & support</li>
              </ul>
            </div>
            <button className="w-full py-3 bg-yellow-500 text-white font-bold rounded-lg hover:bg-yellow-600 transition duration-300">
              Join as Driver Partner
            </button>
          </motion.div>
        </div>
      </section>

      {/* --- Divider --- */}
      <hr className="my-12 border-gray-200" />

      {/* 2. Why Work & Hiring Process Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          {/* Why Work at ZPROO? */}
          <motion.h2
            className="text-3xl font-bold text-center mb-12"
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
          >
            Why Work at ZPROO?
          </motion.h2>

          <motion.div
            className="flex justify-around flex-wrap mb-16"
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
          >
            <ValuePropCard
              icon={TrendingUp}
              title="Growth Focused"
              description="Rapid career growth opportunities in a fast-scaling startup environment"
              color="bg-green-500"
            />
            <ValuePropCard
              icon={Users}
              title="Great Team"
              description="Work with passionate, talented individuals who care about making an impact"
              color="bg-yellow-500"
            />
            <ValuePropCard
              icon={Heart}
              title="Purpose Driven"
              description="Contribute to sustainable transportation and environmental protection"
              color="bg-green-500"
            />
          </motion.div>

          {/* Our Hiring Process */}
          <motion.div
            className="bg-white p-8 rounded-xl shadow-lg"
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
          >
            <h2 className="text-3xl font-bold text-center mb-12">Our Hiring Process</h2>
            <div className="flex justify-center items-start flex-wrap">
              <HiringStep
                number={1}
                title="Apply"
                description="Submit your application through our portal with your resume"
                colorClass="bg-green-500"
              />
              <HiringStep
                number={2}
                title="Screen"
                description="Initial screening call to discuss your background and interest"
                colorClass="bg-yellow-500"
              />
              <HiringStep
                number={3}
                title="Interview"
                description="In-depth interviews with team members and leadership"
                colorClass="bg-green-500"
              />
              <HiringStep
                number={4}
                title="Onboard"
                description="Welcome to the team! Complete onboarding and start your journey"
                colorClass="bg-yellow-500"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Ready to Make an Impact? Footer */}
      <footer className="mt-20 py-16 bg-gradient-to-r from-green-500 to-yellow-500 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Ready to Make an Impact?</h2>
          <p className="text-lg mb-8">
            Join our mission to transform urban transportation. Your career, your impact, your future starts here.
          </p>
          <div className="flex justify-center space-x-4 mb-8">
            <button className="py-3 px-8 bg-white text-green-600 font-bold rounded-lg hover:opacity-90 transition duration-300 shadow-md">
              View Open Positions
            </button>
            <button className="py-3 px-8 border border-white bg-transparent text-white font-bold rounded-lg hover:bg-white hover:text-green-600 transition duration-300 shadow-md">
              Contact HR Team
            </button>
          </div>

          {/* Email CTA */}
          <div className="flex items-center justify-center p-4 bg-black bg-opacity-10 rounded-lg">
            <p className="flex items-center text-sm">
              <Zap className="w-4 h-4 mr-2" /> Send your resume to:
              <a href="mailto:careers@zproo.com" className="ml-1 font-semibold underline">
                careers@zproo.com
              </a>
            </p>
          </div>
        </div>
      </footer>

      <div className="mt-12">
        <Footer />
      </div>
    </div>
  );
};

export default Careers;
