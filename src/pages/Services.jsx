import React from 'react';
import { Check, Car, TrendingUp, Briefcase, Plane, Clock, MapPin, Zap, MessageSquare } from 'lucide-react';
import Footer from './Footer';

// ====================================================================
// 1. Reusable Service Card Component
// ====================================================================

const ServiceCard = ({ icon: Icon, iconBgColor, title, description, features, linkTo }) => (
    <div className="bg-white rounded-xl shadow-lg p-5 flex flex-col transition duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${iconBgColor}`}>
            <Icon className="w-6 h-6 text-white" />
        </div>

        <h3 className="text-lg font-bold text-gray-800 mb-1">{title}</h3>

        {description && <p className="text-gray-600 text-sm mb-3">{description}</p>}

        <ul className="space-y-1 mb-3 flex-grow">
            {features.map((feature, index) => (
                <li key={index} className="flex items-start text-sm text-gray-700">
                    <Check className="w-4 h-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                </li>
            ))}
        </ul>

        <a
            href={linkTo || "#"}
            className="mt-auto bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg text-center transition duration-200 shadow-md text-sm"
        >
            Learn More
        </a>
    </div>
);

// ====================================================================
// 2. Specialized Service Card Component
// ====================================================================

const SpecializedCard = ({ icon: Icon, iconBgColor, title, features, price, bookLink }) => (
    <div className="bg-white rounded-xl shadow-lg p-4 flex flex-col transition duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2 ${iconBgColor}`}>
            <Icon className="w-6 h-6 text-white" />
        </div>

        <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>

        <ul className="space-y-1 mb-2 flex-grow">
            {features.map((feature, index) => (
                <li key={index} className="flex items-start text-sm text-gray-700">
                    <Check className="w-4 h-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                </li>
            ))}
        </ul>

        <div className="mt-auto pt-2 border-t border-gray-100 flex justify-between items-center text-sm">
            {price && (
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500">Starting from</span>
                    <span className="text-base font-bold text-green-600">{price}</span>
                </div>
            )}

            <a
                href={bookLink || "#"}
                className="px-4 py-1 border-2 border-green-500 text-green-600 bg-white hover:bg-green-600 hover:text-white font-semibold rounded-lg transition duration-200 text-sm"
            >
                Book Now
            </a>
        </div>
    </div>
);

// ====================================================================
// 3. Custom Solution Banner
// ====================================================================

const CustomSolutionBanner = () => (
    <div className="max-w-7xl mx-auto px-4 py-8 mt-12">
        <div className="relative p-10 rounded-3xl text-center text-white overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #4CAF50 0%, #FFEB3B 100%)',
                boxShadow: '0 15px 20px -5px rgba(0,0,0,0.1), 0 5px 10px -5px rgba(0,0,0,0.04)'
            }}
        >
            <h2 className="text-3xl font-extrabold mb-2">Need a Custom Solution?</h2>
            <p className="text-base mb-4 max-w-2xl mx-auto">
                We create tailored transportation solutions for businesses and special requirements.
            </p>

            <div className="flex justify-center space-x-3">
                <a
                    href="#"
                    className="bg-white text-green-600 font-bold px-6 py-2 rounded-full shadow-lg hover:bg-gray-100 transition duration-200 flex items-center gap-1 text-sm"
                >
                    <MessageSquare className="w-4 h-4" />
                    Contact Sales
                </a>
                <a
                    href="#"
                    className="bg-yellow-500 text-white font-bold px-6 py-2 rounded-full shadow-lg hover:bg-yellow-600 transition duration-200 border-2 border-yellow-500 text-sm"
                >
                    Request Quote
                </a>
            </div>
        </div>
    </div>
);

// ====================================================================
// 4. Main Services Page Component
// ====================================================================

const Services = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">

            {/* OUR SERVICES SECTION */}
            <div className="text-center max-w-4xl mx-auto mb-8 px-4">
                <h2 className="text-5xl font-extrabold text-gray-800 mt-10">
                    Our <span className="text-green-500">Services</span>
                </h2>
                <p className="mt-2 text-base text-gray-600">
                    Complete electric mobility solutions for all your transportation needs. From daily commutes to corporate travel.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <ServiceCard
                    icon={TrendingUp}
                    iconBgColor="bg-green-500"
                    title="zRide Pass"
                    features={["Daily, Weekly, Monthly plans", "Up to 33% savings", "Priority booking"]}
                />

                <ServiceCard
                    icon={Car}
                    iconBgColor="bg-amber-500"
                    title="Casual Rides"
                    features={["Private & Shared options", "No surge pricing", "Professional drivers"]}
                />

                <ServiceCard
                    icon={Zap}
                    iconBgColor="bg-green-500"
                    title="EV Rentals"
                    description="Rent electric vehicles for longer trips"
                    features={["Self-drive & with driver", "Hourly, daily, weekly rates", "Company-owned EVs"]}
                />

                <ServiceCard
                    icon={Plane}
                    iconBgColor="bg-amber-500"
                    title="Airport Transfers"
                    description="Reliable airport pickup and drop services"
                    features={["Pre-booking available", "Flight tracking", "24/7 service"]}
                />

                <div className="lg:col-span-1 md:col-span-2">
                    <ServiceCard
                        icon={Briefcase}
                        iconBgColor="bg-green-500"
                        title="Corporate Commute"
                        description="Employee transportation solutions for businesses"
                        features={["Bulk bookings", "Route optimization", "Monthly billing"]}
                    />
                </div>
            </div>

            {/* SPECIALIZED SERVICES SECTION */}
            <div className="text-center max-w-4xl mx-auto mt-8 mb-8 px-4">
                <h2 className="text-5xl font-extrabold text-gray-800">
                    Specialized <span className="text-green-500">Services</span>
                </h2>
            </div>

            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <SpecializedCard
                    icon={Plane}
                    iconBgColor="bg-green-500"
                    title="Airport Pick-up"
                    features={["Pre-booking available", "Meet & greet service", "Flight delay monitoring", "24/7 availability"]}
                    price="₹499"
                />

                <SpecializedCard
                    icon={Plane}
                    iconBgColor="bg-amber-500"
                    title="Airport Drop"
                    features={["Real-time traffic updates", "Time optimization", "Luggage assistance", "Multiple pickup points"]}
                    price="₹499"
                />

                <SpecializedCard
                    icon={Briefcase}
                    iconBgColor="bg-green-500"
                    title="Corporate Commute"
                    features={["Bulk bookings", "Route optimization", "Monthly invoicing", "Dedicated support manager"]}
                    price="Custom pricing"
                />

                <SpecializedCard
                    icon={Clock}
                    iconBgColor="bg-amber-500"
                    title="Hourly Packages"
                    features={["Minimum 3 hours", "Waiting charges included", "Multiple stops allowed", "Professional chauffeur"]}
                    price="₹299/hour"
                />

                <div className="lg:col-span-1 md:col-span-2">
                    <SpecializedCard
                        icon={MapPin}
                        iconBgColor="bg-green-500"
                        title="Outstation Trips"
                        features={["Long-distance travel with electric vehicles", "One-way & round trips", "Driver allowances included", "Flexible itinerary", "Multiple vehicle options"]}
                        price="₹12/km"
                    />
                </div>
            </div>

            {/* CUSTOM SOLUTION BANNER */}
            <CustomSolutionBanner />

            <Footer />
        </div>
    );
};

export default Services;
