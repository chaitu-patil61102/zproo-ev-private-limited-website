// import React from 'react';
import React, { useState, useMemo } from 'react';
import { MapPin, Send, Car, Receipt, Zap } from 'lucide-react'; // Using lucide-react for icons
import Footer from './Footer';

// Mock Data for Locations and Fare Calculation (mimicking backend)
const locations = [
    "Hinjewadi Phase 1, Pune", "Baner, Pune", "Aundh, Pune", "Kothrud, Pune",
    "Deccan, Pune", "FC Road, Pune", "Koregaon Park, Pune", "Viman Nagar, Pune",
    "Hadapsar, Pune", "Wakad, Pune", "Pimple Saudagar, Pune", "Katraj, Pune",
    "Sinhagad Road, Pune", "Warje, Pune", "Pune Airport"
];

// Mock function to calculate distance and fare
const calculateFare = (pickup, drop, rideType) => {
    if (pickup && drop) {
        // Simple mock calculation: distance is random but stable for the pair
        const seed = pickup.length + drop.length;
        const distance = (10 + (seed % 15)) + (seed % 10) / 10; // e.g., 10.0 to 24.9 km

        const ratePerKm = 16;
        let baseFare = Math.round(distance * ratePerKm);

        // Apply ride type logic
        const finalFare = rideType === 'Private' ? baseFare : Math.round(baseFare * 0.75); // Shared discount

        return { distance: distance.toFixed(1), rate: ratePerKm, fare: finalFare };
    }
    return null;
};

const BookRide = () => {
    const [pickupLocation, setPickupLocation] = useState('');
    const [dropLocation, setDropLocation] = useState('');
    const [rideType, setRideType] = useState('Private'); // 'Private' or 'Shared'

    // Calculate fare whenever relevant state changes
    const fareEstimate = useMemo(() => {
        return calculateFare(pickupLocation, dropLocation, rideType);
    }, [pickupLocation, dropLocation, rideType]);

    const handleRideTypeToggle = () => {
        setRideType(prevType => (prevType === 'Private' ? 'Shared' : 'Private'));
    };

    const isFormComplete = pickupLocation && dropLocation;

    return (
        <div className="min-h-screen bg-gray-50 pt-10">
            {/* Header Section */}
            <div className="text-center mb-12">
                <h1 className="text-5xl font-extrabold text-gray-800">
                    Book Your <span className="text-green-500">Electric</span> Ride
                </h1>
                <p className="mt-2 text-gray-600 text-lg">
                    Quick, clean, and affordable rides with no surge pricing. Choose between private or shared rides.
                </p>
            </div>

            {/* Main Content Grid */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 pb-16">

                {/* Ride Details Card */}
                <div className="bg-white p-8 rounded-xl shadow-2xl">
                    <h2 className="text-lg font-bold text-gray-800 mb-6">Ride Details</h2>

                    {/* Pickup Location Dropdown */}
                    <div className="mb-6">
                        <div className="flex items-center text-gray-700 font-medium mb-2">
                            <MapPin className="w-5 h-5 mr-2 text-green-500" />
                            Pickup Location
                        </div>
                        <select
                            value={pickupLocation}
                            onChange={(e) => setPickupLocation(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 appearance-none bg-white pr-8"
                        >
                            <option value="" disabled>Select pickup location</option>
                            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                        </select>
                    </div>

                    {/* Drop Location Dropdown */}
                    <div className="mb-8">
                        <div className="flex items-center text-gray-700 font-medium mb-2">
                            <Send className="w-5 h-5 mr-2 text-green-500 transform rotate-45" />
                            Drop Location
                        </div>
                        <select
                            value={dropLocation}
                            onChange={(e) => setDropLocation(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 appearance-none bg-white pr-8"
                        >
                            <option value="" disabled>Select drop location</option>
                            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                        </select>
                    </div>

                    {/* Ride Type Toggle */}
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Ride Type</h3>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-2">
                            <Car className="w-5 h-5 text-gray-600" />
                            <span className={`font-semibold ${rideType === 'Private' ? 'text-green-600' : 'text-gray-500'}`}>Private</span>
                        </div>

                        {/* Toggle Switch */}
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={rideType === 'Shared'}
                                onChange={handleRideTypeToggle}
                                className="sr-only peer"
                            />
                            <div
                                className="w-14 h-7 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"
                            ></div>
                        </label>

                        <div className="flex items-center gap-2">
                            <span className={`font-semibold ${rideType === 'Shared' ? 'text-green-600' : 'text-gray-500'}`}>Shared</span>
                            <Zap className="w-5 h-5 text-gray-600" />
                        </div>
                    </div>

                    {/* Ride Type Description */}
                    <p className="mt-3 text-center text-sm text-gray-600 p-3 bg-blue-50 rounded-lg">
                        {rideType === 'Private'
                            ? "Enjoy a private ride with full fare."
                            : "Share your ride and get a discounted fare."}
                    </p>

                    {/* Book Button */}
                    <button
                        onClick={() => alert(`Booking a ${rideType} ride from ${pickupLocation} to ${dropLocation}`)}
                        disabled={!isFormComplete}
                        className={`w-full mt-6 py-3 rounded-xl font-bold text-lg transition duration-200 ${isFormComplete
                            ? 'bg-green-500 hover:bg-green-600 text-white shadow-xl'
                            : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                            }`}
                    >
                        Book Ride Now
                    </button>
                </div>

                {/* Fare Estimate Card */}
                <div className="bg-white p-8 rounded-xl shadow-2xl h-fit sticky top-8">
                    <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center">
                        <Receipt className="w-5 h-5 mr-2 text-green-500" />
                        Fare Estimate
                    </h2>

                    {!fareEstimate ? (
                        <div className="text-center py-24 text-gray-500">
                            <Receipt className="w-10 h-10 mx-auto mb-4 text-gray-300" />
                            Select pickup and drop locations to see fare estimate
                        </div>
                    ) : (
                        <div>
                            {/* Estimated Fare Display */}
                            <div className="text-center p-6 bg-green-50 rounded-xl mb-4">
                                <p className="text-5xl font-extrabold text-green-600">
                                    ₹{fareEstimate.fare}
                                </p>
                                <p className="mt-1 text-gray-600">
                                    Estimated fare for {rideType.toLowerCase()} ride
                                </p>
                            </div>

                            {/* Detail Breakdown */}
                            <div className="grid grid-cols-2 gap-4 text-center border-t border-b py-4 mb-6">
                                <div>
                                    <p className="text-xs text-gray-500">Distance</p>
                                    <p className="text-lg font-semibold text-gray-800">{fareEstimate.distance} km</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Rate/km</p>
                                    <p className="text-lg font-semibold text-gray-800">₹{fareEstimate.rate}</p>
                                </div>
                            </div>

                            {/* Guarantee Bar */}
                            <div className="bg-green-500 text-white text-center font-bold py-3 rounded-lg flex items-center justify-center gap-2">
                                <Zap className="w-4 h-4" />
                                No surge pricing + No hidden charges
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </div>


    );
};

export default BookRide;
