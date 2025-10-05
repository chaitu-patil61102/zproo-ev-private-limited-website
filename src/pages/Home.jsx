import React from "react";
import { Bolt, Car, Users, Shield, IndianRupee, CreditCard, Key, Plane, Building2, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Footer from "./Footer";


export default function Home() {
    return (
        <>
            {/* Hero Section */}
            {/* <section className="min-h-[70vh] bg-gray-50 flex flex-col lg:flex-row items-center justify-between px-8 lg:px-20 py-16"> */}
            <section className="min-h-[70vh] bg-gray-50 flex flex-col lg:flex-row items-center justify-between px-8 lg:px-20 pt-10 lg:pt-36 py-16">

                {/* Left Section - Text */}
                <div className="max-w-xl">
                    <h1 className="text-6xl font-extrabold mb-4">
                        <span className="text-green-500">ZPROO</span> — Ride{" "}
                        <span className="block text-black">Electrified.</span>
                    </h1>
                    <p className="text-gray-600 mb-8 text-lg">
                        No Surge. No Stress. Just Clean Electric Rides.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4">
                        <Link
                            to="/zride-pass" // <-- The path to your zRide Pass page
                            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-full flex items-center gap-2 shadow-md transition transform hover:-translate-y-1"
                        >
                            <Car className="w-5 h-5" />
                            Get zRide Pass
                        </Link>

                        <Link
                            to="/book-rides" // <-- Set the path to your casual ride booking page
                            className="bg-amber-400 hover:bg-amber-500 text-black font-semibold px-6 py-3 rounded-full flex items-center gap-2 shadow-md transition transform hover:-translate-y-1"
                        >
                            <Car className="w-5 h-5" />
                            Book Casual Ride
                        </Link>

                        <Link
                            to="/rentals" // <-- The URL path for your car rental page
                            className="border-2 border-green-500 text-green-600 bg-white hover:bg-green-600 hover:text-white font-semibold px-6 py-3 rounded-full flex items-center gap-2 transition transform hover:-translate-y-1"
                        >
                            <Bolt className="w-5 h-5" />
                            Rent a Car
                        </Link>
                    </div>
                </div>

                {/* Right Section - Card */}

                <div className="relative flex justify-center items-center">
                    {/* Glowing background */}
                    <div className="absolute w-80 h-72 bg-green-400 blur-3xl opacity-30 rounded-full animate-pulse"></div>

                    {/* Car image with rounded corners */}
                    <img
                        src="https://5.imimg.com/data5/SELLER/Default/2021/1/CN/IN/BK/61679842/maruti-suzuki-swift-dzire-png-500x500.png"
                        alt="Electric Car"
                        className="relative z-10 w-110 drop-shadow-2xl rounded-2xl border border-gray-200 transform hover:scale-105 transition duration-500 hover:-translate-y-2"
                    />
                </div>
            </section>

            {/* Why Choose ZPROO Section */}
            <section className="bg-gray-100 py-12 px-8 lg:px-20 text-center">
                <h2 className="text-4xl font-extrabold mb-10">
                    Why Choose <span className="text-green-500">ZPROO?</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Card 1 */}
                    <motion.div
                        whileHover={{ x: 8 }}
                        whileTap={{ x: -8 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="bg-white p-6 rounded-2xl shadow-md text-left cursor-pointer"
                    >
                        <div className="bg-green-500 p-3 rounded-lg w-fit mb-4">
                            <Users className="text-white w-6 h-6" />
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                            Customer First Policy
                        </h3>
                        <p className="text-gray-600">
                            Your satisfaction is our top priority with 24/7 support
                        </p>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        whileHover={{ x: 8 }}
                        whileTap={{ x: -8 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="bg-white p-6 rounded-2xl shadow-md text-left cursor-pointer"
                    >
                        <div className="bg-green-500 p-3 rounded-lg w-fit mb-4">
                            <IndianRupee className="text-white w-6 h-6" />
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">No Surge Pricing</h3>
                        <p className="text-gray-600">
                            Transparent pricing with no hidden charges or surge fees
                        </p>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div
                        whileHover={{ x: 8 }}
                        whileTap={{ x: -8 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="bg-white p-6 rounded-2xl shadow-md text-left cursor-pointer"
                    >
                        <div className="bg-green-500 p-3 rounded-lg w-fit mb-4">
                            <Bolt className="text-white w-6 h-6" />
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">Company-owned EVs</h3>
                        <p className="text-gray-600">
                            Well-maintained electric vehicles for clean rides
                        </p>
                    </motion.div>

                    {/* Card 4 */}
                    <motion.div
                        whileHover={{ x: 8 }}
                        whileTap={{ x: -8 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="bg-white p-6 rounded-2xl shadow-md text-left cursor-pointer"
                    >
                        <div className="bg-green-500 p-3 rounded-lg w-fit mb-4">
                            <Shield className="text-white w-6 h-6" />
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                            Professional Drivers
                        </h3>
                        <p className="text-gray-600">
                            Trained and verified drivers for safe journeys
                        </p>
                    </motion.div>
                </div>
            </section>


            <section className="bg-white py-20 px-8 lg:px-20 text-center mb-8">
                <h2 className="text-5xl font-extrabold mb-10">
                    Our <span className="text-yellow-500">Services</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 place-items-center">
                    {/* zRide Pass */}
                    <Link to="/zride-pass">
                        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl active:shadow-md 
                      transition transform hover:-translate-y-2 active:translate-y-0 
                      cursor-pointer w-full max-w-xs text-left">
                            <div className="bg-yellow-400 p-3 rounded-lg w-fit mb-4">
                                <CreditCard className="text-white w-8 h-8" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-1">zRide Pass</h3>
                            <p className="text-gray-600 mb-4">Unlimited rides with our subscription plans</p>
                            <ul className="space-y-2 text-gray-700 text-sm">
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Daily, Weekly, Monthly plans</li>
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Up to 33% savings</li>
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Priority booking</li>
                            </ul>
                        </div>
                    </Link>

                    {/* Casual Rides */}
                    <Link to="/book-rides">
                        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl active:shadow-md 
                      transition transform hover:-translate-y-2 active:translate-y-0 
                      cursor-pointer w-full max-w-xs text-left">
                            <div className="bg-yellow-400 p-3 rounded-lg w-fit mb-4">
                                <Car className="text-white w-8 h-8" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-1">Casual Rides</h3>
                            <p className="text-gray-600 mb-4">Book rides on-demand for your daily travel</p>
                            <ul className="space-y-2 text-gray-700 text-sm">
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Private & Shared options</li>
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> No surge pricing</li>
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Professional drivers</li>
                            </ul>
                        </div>
                    </Link>

                    {/* EV Rentals */}
                    <Link to="/rentals">
                        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl active:shadow-md 
                      transition transform hover:-translate-y-2 active:translate-y-0 
                      cursor-pointer w-full max-w-xs text-left">
                            <div className="bg-yellow-400 p-3 rounded-lg w-fit mb-4">
                                <Key className="text-white w-8 h-8" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-1">EV Rentals</h3>
                            <p className="text-gray-600 mb-4">Rent electric vehicles for longer trips</p>
                            <ul className="space-y-2 text-gray-700 text-sm">
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Self-drive & with driver</li>
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Hourly, daily, weekly rates</li>
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Company-owned EVs</li>
                            </ul>
                        </div>
                    </Link>

                    {/* Airport Transfers */}
                    <Link to="/">
                        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl active:shadow-md 
                      transition transform hover:-translate-y-2 active:translate-y-0 
                      cursor-pointer w-full max-w-xs text-left">
                            <div className="bg-yellow-400 p-3 rounded-lg w-fit mb-4">
                                <Plane className="text-white w-8 h-8" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-1">Airport Transfers</h3>
                            <p className="text-gray-600 mb-4">Reliable airport pickup and drop services</p>
                            <ul className="space-y-2 text-gray-700 text-sm">
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Pre-booking available</li>
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Flight tracking</li>
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> 24/7 service</li>
                            </ul>
                        </div>
                    </Link>

                    {/* Corporate Commute */}
                    <Link to="/">
                        <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl active:shadow-md 
                      transition transform hover:-translate-y-2 active:translate-y-0 
                      cursor-pointer w-full max-w-xs text-left">
                            <div className="bg-yellow-400 p-3 rounded-lg w-fit mb-4">
                                <Building2 className="text-white w-8 h-8" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-1">Corporate Commute</h3>
                            <p className="text-gray-600 mb-4">Employee transportation solutions</p>
                            <ul className="space-y-2 text-gray-700 text-sm">
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Bulk bookings</li>
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Route optimization</li>
                                <li className="flex items-center"><Check className="text-green-500 w-5 h-5 mr-2" /> Monthly billing</li>
                            </ul>
                        </div>
                    </Link>
                </div>
            </section>

            <section className="w-full bg-gradient-to-r from-[#4CAF50] via-[#8BC34A] to-[#FFEB3B] py-20 px-4 mb-16">
                <div className="container mx-auto flex flex-col items-center text-center text-white">

                    {/* Main Heading */}
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Ready to Ride Electric?
                    </h1>

                    {/* Subheading */}
                    <p className="text-lg md:text-xl max-w-2xl mb-8">
                        Join thousands of satisfied customers who've made the switch to clean, affordable transportation.
                    </p>

                    {/* Button Group */}
                    <div className="flex flex-wrap gap-4 justify-center">

                        {/* Primary Button */}
                        <Link
                            to="/zride-pass"
                            className="bg-[#F0F0F0] text-[#33691E] font-semibold px-6 py-3 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105"
                        >
                            Get Started with eRide Pass
                        </Link>

                        {/* Secondary Button */}
                        <Link
                            to="/about"
                            className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-[#33691E] 
                             active:bg-[#33691E] active:border-[#33691E]
                              font-semibold px-6 py-3 rounded-full shadow-lg transition duration-300 ease-in-out 
                                transform hover:-translate-y-1 hover:scale-105"
                        >
                            Learn More About Us
                        </Link>

                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
