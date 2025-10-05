import React from 'react';
import { CheckCircle, Car, DollarSign, Headset, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Footer from './Footer';

// --- Animation Variants ---
const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// --- Utility Components ---
const PolicyCard = ({ icon: Icon, title, items, color }) => (
    <motion.div
        className="bg-white p-6 rounded-xl shadow-md w-80 flex-shrink-0 transition duration-300 hover:shadow-xl"
        initial="hidden"
        whileInView="visible"
        whileHover={{ y: -5 }}
        viewport={{ once: true }}
        variants={fadeUp}
    >
        <div className="flex items-center mb-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${color} text-white`}>
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        </div>
        <ul className="space-y-2">
            {items.map((item, index) => (
                <li key={index} className="flex items-start text-gray-600 text-sm">
                    <ArrowRight className="w-4 h-4 text-yellow-500 mt-1 mr-2 flex-shrink-0" />
                    {item}
                </li>
            ))}
        </ul>
    </motion.div>
);

const WhyDriveCard = ({ icon: Icon, title, description, color }) => (
    <motion.div
        className="flex flex-col items-center text-center p-4 w-56"
        initial="hidden"
        whileInView="visible"
        whileHover={{ y: -6 }}
        viewport={{ once: true }}
        variants={fadeUp}
    >
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${color}`}>
            <Icon className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
    </motion.div>
);

const ProcessStep = ({ number, title, description, colorClass }) => (
    <motion.div
        className="flex flex-col items-center text-center p-3"
        initial="hidden"
        whileInView="visible"
        whileHover={{ y: -4 }}
        viewport={{ once: true }}
        variants={fadeUp}
    >
        <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 text-white font-bold ${colorClass} shadow-md`}>
            {number}
        </div>
        <h4 className="text-sm font-semibold mb-1">{title}</h4>
        <p className="text-xs text-gray-600 max-w-[120px]">{description}</p>
    </motion.div>
);

// --- Main Component ---
const DriverPolicy = () => {
    const policyData = [
        {
            icon: CheckCircle,
            title: "Requirements",
            color: "bg-green-500",
            items: [
                "Valid driving license (min 3 yrs)",
                "Clean driving record",
                "Age 23-55 yrs",
                "Police verification clearance",
            ],
        },
        {
            icon: Car,
            title: "Vehicle Standards",
            color: "bg-yellow-500",
            items: [
                "Company-provided EVs",
                "Regular maintenance included",
                "Insurance coverage",
                "GPS tracking",
            ],
        },
        {
            icon: DollarSign,
            title: "Earnings",
            color: "bg-green-500",
            items: [
                "Competitive commission",
                "Weekly payouts",
                "Bonus for ratings",
                "Peak hour incentives",
            ],
        },
        {
            icon: Headset,
            title: "Support",
            color: "bg-yellow-500",
            items: [
                "24/7 driver support",
                "Training programs",
                "Health insurance",
                "Flexible hours",
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 font-sans flex flex-col">

            {/* Header Section */}
            <section className="py-12 text-center bg-white shadow-sm">
                <h1 className="text-4xl font-bold text-[#1a3a3a] mb-3">Driver Partnership Policy</h1>
                <p className="text-sm text-gray-600 max-w-2xl mx-auto mb-8">
                    Join ZPROO as a driver partner and be part of the electric mobility revolution. Clear policies, fair earnings, and full support.
                </p>

                {/* Policy Cards Horizontal Scroll */}
                <div className="flex gap-4 overflow-x-auto px-4 py-4 scrollbar-hide">
                    {policyData.map((card, idx) => (
                        <PolicyCard
                            key={idx}
                            icon={card.icon}
                            title={card.title}
                            items={card.items}
                            color={card.color}
                        />
                    ))}
                </div>
            </section>

            {/* Why Drive Section */}
            <section className="py-12 bg-gray-100">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8">Why Drive with ZPROO?</h2>
                    <div className="flex justify-center flex-wrap gap-6">
                        <WhyDriveCard icon={Car} title="Company EVs" description="Well-maintained EVs provided" color="bg-green-500" />
                        <WhyDriveCard icon={DollarSign} title="Fair Earnings" description="Weekly payouts & bonuses" color="bg-yellow-500" />
                        <WhyDriveCard icon={CheckCircle} title="Full Coverage" description="Insurance & health benefits" color="bg-green-500" />
                        <WhyDriveCard icon={Headset} title="24/7 Support" description="Always here to assist you" color="bg-yellow-500" />
                    </div>
                </div>
            </section>

            {/* Application Process */}
            <section className="py-8 bg-white"> {/* Reduced padding for less space */}
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-6">Application Process</h2>
                    <div className="flex justify-center gap-6 flex-wrap">
                        <ProcessStep number={1} title="Apply Online" description="Submit application online" colorClass="bg-green-500" />
                        <ProcessStep number={2} title="Verification" description="Documents & background check" colorClass="bg-yellow-500" />
                        <ProcessStep number={3} title="Training" description="Complete EV training program" colorClass="bg-green-500" />
                        <ProcessStep number={4} title="Start Driving" description="Get EV & start earning" colorClass="bg-yellow-500" />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="mt-0 py-12 bg-gradient-to-r from-green-500 to-yellow-500 text-white text-center mb-10">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-2">Ready to Drive Electric?</h2>
                    <p className="text-sm mb-4">Join hundreds of drivers already earning with ZPROO's EV fleet.</p>
                    <div className="flex justify-center gap-3 mb-4">
                        <button className="py-2 px-6 bg-white text-green-600 font-bold rounded-lg hover:opacity-90 transition shadow-sm">
                            Apply Now
                        </button>
                        <button className="py-2 px-6 border border-white bg-transparent text-white font-bold rounded-lg hover:bg-white hover:text-green-600 transition shadow-sm">
                            Download Policy PDF
                        </button>
                    </div>
                </div>
            </footer>
            <Footer />
        </div>
    );
};

export default DriverPolicy;
