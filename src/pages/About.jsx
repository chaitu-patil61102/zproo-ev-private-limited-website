import React from 'react';
import { Check, MapPin, Calendar, Zap, Sun, Users, Lightbulb } from 'lucide-react';
import { Link } from "react-router-dom";
import { motion } from 'framer-motion';
import Footer from './Footer';

// ====================================================================
// 1. Reusable Card Components
// ====================================================================

const FounderCard = ({ initials, bgColor, name, role, description }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 text-center transition duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl font-bold mb-4 ${bgColor} text-white`}>
            {initials}
        </div>
        <h3 className="text-xl font-bold text-gray-800">{name}</h3>
        <p className={`text-sm font-semibold ${bgColor === 'bg-green-500' ? 'text-green-500' : 'text-amber-500'} mb-2`}>{role}</p>
        <p className="text-gray-600 text-sm">{description}</p>
    </div>
);

const ValueCard = ({ icon: Icon, iconBgColor, title, description }) => (
    <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center transition duration-300"
    >
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${iconBgColor}`}>
            <Icon className="w-5 h-5 text-white" />
        </div>
        <h4 className="text-lg font-bold text-gray-800 mb-1">{title}</h4>
        <p className="text-gray-600 text-sm">{description}</p>
    </motion.div>
);

// ====================================================================
// 2. Call-to-Action Banner Component
// ====================================================================

// Inside RevolutionBanner
const RevolutionBanner = () => (
    <div className="max-w-7xl mx-auto px-4 py-8">
        <div
            className="relative p-16 rounded-2xl text-center text-white overflow-hidden"
            style={{
                background: 'linear-gradient(90deg, #4CAF50 0%, #FFEB3B 100%)',
                boxShadow: '0 15px 30px rgba(0, 0, 0, 0.2)',
            }}
        >
            <h2 className="text-4xl font-extrabold mb-4">Join the Electric Revolution</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
                Be part of the change towards sustainable urban transportation. Every ride makes a difference.
            </p>

            <div className="flex justify-center space-x-4">
                <Link
                    to="/"
                    className="bg-white text-green-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-gray-100 transition duration-200"
                >
                    Start Your Journey
                </Link>

                <Link
                    to="/rentals"
                    className="bg-transparent text-white font-bold px-8 py-3 rounded-full shadow-lg hover:bg-white hover:text-green-600 transition duration-200 border-2 border-white"
                >
                    Learn More
                </Link>
            </div>
        </div>
    </div>
);


// ====================================================================
// 3. Animation Variants
// ====================================================================

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

// ====================================================================
// 4. Main About Page Component
// ====================================================================

const About = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">

            {/* About Section */}
            <div className="text-center max-w-4xl mx-auto mb-16 px-4">
                <h1 className="text-5xl font-extrabold text-gray-800 mt-10">
                    About <span className="text-green-500">ZPROO</span>
                </h1>
                <p className="mt-4 text-lg text-gray-600">
                    We’re revolutionizing urban transportation through sustainable electric mobility solutions, making clean rides accessible and affordable for everyone.
                </p>
            </div>

            {/* Our Mission */}
            <div className="max-w-4xl mx-auto px-4 mb-20">
                <div className="bg-white rounded-xl shadow-lg p-10 text-center">
                    <div className="w-16 h-16 mx-auto rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                        <Zap className="w-8 h-8 text-green-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Our Mission</h2>
                    <p className="text-gray-600 max-w-lg mx-auto">
                        To revolutionize urban transportation through sustainable electric mobility solutions
                    </p>
                </div>
            </div>

            {/* Our Values with Animation */}
            <div className="max-w-7xl mx-auto px-4 mb-12">
                <h2 className="text-5xl font-extrabold text-center text-gray-800 mb-10">
                    Our <span className="text-amber-500">Values</span>
                </h2>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <motion.div variants={cardVariants}>
                        <ValueCard
                            icon={Zap}
                            iconBgColor="bg-green-500"
                            title="Sustainability"
                            description="Committed to reducing carbon footprint through 100% electric fleet."
                        />
                    </motion.div>

                    <motion.div variants={cardVariants}>
                        <ValueCard
                            icon={Sun}
                            iconBgColor="bg-amber-500"
                            title="Transparency"
                            description="No hidden charges, clear pricing, and honest communication."
                        />
                    </motion.div>

                    <motion.div variants={cardVariants}>
                        <ValueCard
                            icon={Users}
                            iconBgColor="bg-green-500"
                            title="Customer First"
                            description="Every decision is made with customer satisfaction in mind."
                        />
                    </motion.div>

                    <motion.div variants={cardVariants}>
                        <ValueCard
                            icon={Lightbulb}
                            iconBgColor="bg-amber-500"
                            title="Innovation"
                            description="Continuously improving technology for better user experience."
                        />
                    </motion.div>
                </motion.div>
            </div>

            {/* Founders */}
            <div className="max-w-7xl mx-auto px-4 mb-20">
                <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
                    Meet Our <span className="text-green-500">Founders</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    <FounderCard
                        initials="DG"
                        bgColor="bg-green-500"
                        name="Dhanraj Garg"
                        role="Founder"
                        description="Visionary leader driving sustainable transportation"
                    />
                    <FounderCard
                        initials="RD"
                        bgColor="bg-amber-500"
                        name="Ronak Dave"
                        role="Co-Founder"
                        description="Technology expert building scalable solutions"
                    />
                </div>
            </div>

            {/* Location & Version */}
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mb-4">
                        <MapPin className="w-5 h-5 text-green-500" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Our Office</h3>
                    <p className="text-gray-600 text-sm mb-4">
                        Tech Centre, 5th Floor, Plot No. 30, 502 Phase 1, Rajiv Gandhi Infotech Park, MIDC, Hinjewadi, Pune
                    </p>
                    <div className="bg-gray-100 p-3 rounded-lg text-center text-sm text-gray-700">
                        Located in Pune's prime IT hub
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center mb-4">
                        <Calendar className="w-5 h-5 text-amber-500" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Platform Version</h3>
                    <p className="text-gray-600 text-sm mb-4">
                        Version 1.0 – zproo electric ride platform
                    </p>
                    <div className="bg-gray-100 p-3 rounded-lg text-center text-sm text-gray-700">
                        Continuously improving & evolving
                    </div>
                </div>
            </div>

            {/* Call-to-Action Banner */}
            <RevolutionBanner />

            <Footer />
        </div>
    );
};

export default About;
