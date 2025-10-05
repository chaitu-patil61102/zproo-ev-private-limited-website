// Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { RiFlashlightLine, RiCarLine, RiMailLine, RiMapPinLine } from "react-icons/ri";

const Footer = () => {
    return (
        <footer className="bg-[#0a0f1c] text-white px-8  md:px-18 py-10">
            <div className="flex flex-wrap justify-between border-b border-gray-700 pb-10 mb-6">

                {/* Brand Section */}
                <div className="w-full md:w-1/4 mb-8 md:mb-0">
                    <h2 className="text-2xl font-bold text-green-500 mb-3">zproo</h2>
                    <p className="text-sm text-gray-300 mb-4">
                        Revolutionizing urban transportation through sustainable electric
                        mobility solutions.
                    </p>
                    <div className="flex gap-3">
                        <span className="bg-green-500 text-white p-2 rounded-lg text-xl cursor-pointer">
                            <RiFlashlightLine />
                        </span>
                        <span className="bg-yellow-400 text-black p-2 rounded-lg text-xl cursor-pointer">
                            <RiCarLine />
                        </span>
                    </div>
                </div>

                {/* Services */}
                <div className="w-full md:w-1/4 mb-8 md:mb-0">
                    <h4 className="text-lg font-semibold mb-4">Services</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li><Link to="/zride-pass" className="hover:text-green-400">zRide Pass</Link></li>
                        <li><Link to="/book-rides" className="hover:text-green-400">Book Rides</Link></li>
                        <li><Link to="/rentals" className="hover:text-green-400">EV Rentals</Link></li>
                        <li><Link to="/services" className="hover:text-green-400">Airport Transfers</Link></li>
                        <li><Link to=" " className="hover:text-green-400">Corporate Commute</Link></li>
                    </ul>
                </div>

                {/* Company */}
                <div className="w-full md:w-1/4 mb-8 md:mb-0">
                    <h4 className="text-lg font-semibold mb-4">Company</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li><Link to="/about" className="hover:text-green-400">About Us</Link></li>
                        <li><Link to="/careers" className="hover:text-green-400">Careers</Link></li>
                        <li><Link to="/driver-policy" className="hover:text-green-400">Driver Policy</Link></li>
                        <li><Link to="/referral" className="hover:text-green-400">Referral Program</Link></li>
                        <li><Link to="/contact" className="hover:text-green-400">Contact</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="w-full md:w-1/4">
                    <h4 className="text-lg font-semibold mb-4">Contact</h4>
                    <p className="text-sm text-gray-300 flex items-center gap-2 mb-2">
                        <RiMailLine /> info@zproo.com
                    </p>
                    <p className="text-sm text-gray-300 flex items-center gap-2 mb-2">
                        <RiMailLine /> careers@zproo.com
                    </p>
                    <p className="text-sm text-gray-300 flex items-start gap-2 mb-3">
                        <RiMapPinLine /> Tech Centre, Hinjewadi <br /> Pune, Maharashtra
                    </p>
                    <div className="bg-[#0c2a1e] text-green-400 text-sm px-4 py-2 rounded-md inline-block">
                        🌱 100% Electric • 🚫 No Surge Pricing
                    </div>
                </div>
            </div>

            {/* Footer bottom */}
            <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-xs space-y-3 md:space-y-0">
                <p>© 2024 ZPROO. All rights reserved. Version 1.0 – Electric Ride Platform</p>
                <div className="flex space-x-4">
                    <Link to="/privacy-policy" className="hover:text-green-400">Privacy Policy</Link>
                    <Link to="/terms" className="hover:text-green-400">Terms of Service</Link>
                    <Link to="/safety" className="hover:text-green-400">Safety</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
