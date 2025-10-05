// import React, { useState, useMemo } from 'react';
// import { Car, Clock, Zap, DollarSign, CheckCircle, MapPin, Send, Receipt, Users, Calendar } from 'lucide-react';
// import Footer from './Footer';

// // ====================================================================
// // Mock Data (Based on image_9de3a2.png and image_9de3c8.png)
// // ====================================================================

// const locations = [
//     "Hinjewadi Phase 1, Pune", "Baner, Pune", "Aundh, Pune", "Kothrud, Pune",
//     "Pimple Saudagar, Pune", "Katraj, Pune", "Sinhagad Road, Pune", "Pune Airport"
// ];

// const selfDrivePlans = [
//     {
//         id: 'hourly',
//         title: 'Hourly Rental',
//         vehicle: 'Tata Nexon EV',
//         price: 199,
//         duration: 'Hour',
//         icon: Clock,
//         iconColor: 'bg-green-500',
//         details: [
//             'Minimum 3 hours',
//             'Fuel included',
//             'Insurance covered',
//         ],
//     },
//     {
//         id: 'daily',
//         title: 'Daily Rental',
//         vehicle: 'Mahindra eXUV300',
//         price: 1499,
//         duration: 'Day',
//         icon: DollarSign,
//         iconColor: 'bg-amber-500',
//         details: [
//             '24 hours usage',
//             'Free delivery & pickup',
//             '300km included',
//         ],
//         popular: true,
//     },
//     {
//         id: 'weekly',
//         title: 'Weekly Rental',
//         vehicle: 'MG ZS EV',
//         price: 8999,
//         duration: 'Week',
//         icon: Calendar,
//         iconColor: 'bg-green-500',
//         details: [
//             '7 days usage',
//             'Unlimited km',
//             'Free maintenance',
//         ],
//     },
// ];

// // Mock function for detailed rental fare calculation
// const calculateRentalFare = (planId, pickup, drop) => {
//     const plan = selfDrivePlans.find(p => p.id === planId);
//     if (!plan || !pickup || !drop) return null;

//     // Mock distance calculation for delivery/pickup fee simulation
//     const seed = pickup.length + drop.length;
//     const distance = (5 + (seed % 10)) / 10; // e.g., 0.5 to 1.5 km

//     // Add a simple mock Delivery & Pickup Fee based on distance
//     const deliveryFee = Math.round(distance * 50);

//     return {
//         basePrice: plan.price,
//         deliveryFee: deliveryFee,
//         totalFare: plan.price + deliveryFee,
//         durationText: `1 ${plan.duration}`,
//         vehicle: plan.vehicle,
//     };
// };

// // ====================================================================
// // Reusable Components
// // ====================================================================

// // Component for the individual plan cards (image_9de3a2.png)
// const RentalPlanCard = ({ plan, onSelect }) => {
//     const Icon = plan.icon;
//     return (
//         <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col h-full relative">
//             {plan.popular && (
//                 <span className="absolute top-0 right-4 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-b-lg">
//                     Popular
//                 </span>
//             )}
//             <div className={`w-10 h-10 rounded-full ${plan.iconColor} flex items-center justify-center mb-4`}>
//                 <Icon className="w-5 h-5 text-white" />
//             </div>
//             <h3 className="text-sm text-gray-500">{plan.title}</h3>
//             <h4 className="text-lg font-semibold text-gray-800 mb-4">{plan.vehicle}</h4>
//             <p className="text-4xl font-extrabold text-gray-900 mb-6">
//                 ₹{plan.price.toLocaleString()} <span className="text-lg font-medium text-gray-500">Per {plan.duration}</span>
//             </p>

//             <ul className="text-sm text-gray-600 space-y-2 flex-grow mb-6">
//                 {plan.details.map((detail, index) => (
//                     <li key={index} className="flex items-center">
//                         <CheckCircle className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" />
//                         {detail}
//                     </li>
//                 ))}
//             </ul>

//             <button
//                 onClick={() => onSelect(plan)}
//                 className={`w-full py-3 rounded-xl font-bold transition duration-200 ${plan.iconColor.includes('green') ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white'}`}
//             >
//                 Rent Now
//             </button>
//         </div>
//     );
// };

// // ====================================================================
// // Detailed Booking Form Component (Adapted from BookRide)
// // ====================================================================

// const DetailedRentalBooking = ({ selectedPlan, onBack }) => {
//     const [pickupLocation, setPickupLocation] = useState('');
//     const [dropLocation, setDropLocation] = useState('');

//     const fareEstimate = useMemo(() => {
//         return calculateRentalFare(selectedPlan.id, pickupLocation, dropLocation);
//     }, [selectedPlan.id, pickupLocation, dropLocation]);

//     const isFormComplete = pickupLocation && dropLocation;

//     return (
//         <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 px-4 pb-16">

//             {/* Plan Summary Card (Left Column) */}
//             <div className="bg-white p-6 rounded-xl shadow-2xl h-fit lg:col-span-1">
//                 <button 
//                     onClick={onBack} 
//                     className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center mb-4"
//                 >
//                     &larr; Change Plan
//                 </button>
//                 <h3 className="text-xl font-bold text-gray-800 mb-1">{selectedPlan.title}</h3>
//                 <p className="text-sm text-gray-600 mb-4">{selectedPlan.vehicle}</p>

//                 <div className="text-center p-6 bg-green-50 rounded-xl">
//                     <p className="text-4xl font-extrabold text-green-600">
//                         ₹{selectedPlan.price.toLocaleString()}
//                     </p>
//                     <p className="mt-1 text-gray-600">
//                         Base price for 1 {selectedPlan.duration}
//                     </p>
//                 </div>

//                 <ul className="mt-4 text-sm text-gray-700 space-y-2">
//                     {selectedPlan.details.map((detail, index) => (
//                         <li key={index} className="flex items-center">
//                             <CheckCircle className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" />
//                             {detail}
//                         </li>
//                     ))}
//                 </ul>
//             </div>

//             {/* Form and Fare Estimate (Right two columns) */}
//             <div className="lg:col-span-2 space-y-8">
//                 <div className="bg-white p-8 rounded-xl shadow-2xl">
//                     <h2 className="text-lg font-bold text-gray-800 mb-6">Booking Details</h2>

//                     {/* Pickup Location Dropdown */}
//                     <div className="mb-6">
//                         <div className="flex items-center text-gray-700 font-medium mb-2">
//                             <MapPin className="w-5 h-5 mr-2 text-green-500" />
//                             Pickup Location
//                         </div>
//                         <select
//                             value={pickupLocation}
//                             onChange={(e) => setPickupLocation(e.target.value)}
//                             className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 appearance-none bg-white pr-8"
//                         >
//                             <option value="" disabled>Select pickup location</option>
//                             {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
//                         </select>
//                     </div>

//                     {/* Drop Location Dropdown (For Delivery/Return) */}
//                     <div className="mb-8">
//                         <div className="flex items-center text-gray-700 font-medium mb-2">
//                             <Send className="w-5 h-5 mr-2 text-green-500 transform rotate-45" />
//                             Return/Drop Location
//                         </div>
//                         <select
//                             value={dropLocation}
//                             onChange={(e) => setDropLocation(e.target.value)}
//                             className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 appearance-none bg-white pr-8"
//                         >
//                             <option value="" disabled>Select drop location</option>
//                             {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
//                         </select>
//                     </div>
//                 </div>

//                 {/* Fare Estimate Card */}
//                 <div className="bg-white p-8 rounded-xl shadow-2xl">
//                     <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center">
//                         <Receipt className="w-5 h-5 mr-2 text-green-500" />
//                         Final Estimate
//                     </h2>

//                     {!fareEstimate ? (
//                         <div className="text-center py-12 text-gray-500">
//                             <Receipt className="w-10 h-10 mx-auto mb-4 text-gray-300" />
//                             Select pickup and return locations to finalize estimate
//                         </div>
//                     ) : (
//                         <div>
//                             <div className="space-y-3 mb-6">
//                                 <div className="flex justify-between text-gray-600">
//                                     <span>Base Rental ({fareEstimate.durationText})</span>
//                                     <span className="font-semibold">₹{fareEstimate.basePrice.toLocaleString()}</span>
//                                 </div>
//                                 <div className="flex justify-between text-gray-600">
//                                     <span>Delivery & Pickup Fee</span>
//                                     <span className="font-semibold">₹{fareEstimate.deliveryFee}</span>
//                                 </div>
//                                 <div className="flex justify-between border-t border-gray-300 pt-3 text-lg font-bold text-gray-800">
//                                     <span>Total Estimate</span>
//                                     <span className="text-green-600">₹{fareEstimate.totalFare.toLocaleString()}</span>
//                                 </div>
//                             </div>

//                             {/* Final Book Button */}
//                             <button
//                                 onClick={() => alert(`Renting ${selectedPlan.vehicle} for ${fareEstimate.durationText}. Total: ₹${fareEstimate.totalFare.toLocaleString()}`)}
//                                 disabled={!isFormComplete}
//                                 className={`w-full py-3 rounded-xl font-bold text-lg transition duration-200 ${isFormComplete
//                                     ? 'bg-green-500 hover:bg-green-600 text-white shadow-xl'
//                                     : 'bg-gray-300 text-gray-600 cursor-not-allowed'
//                                     }`}
//                             >
//                                 Confirm and Pay Now
//                             </button>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// // ====================================================================
// // Main EV Rentals Page Component
// // ====================================================================

// const Rental = () => {
//     const [mode, setMode] = useState('Self Drive'); // 'Self Drive' or 'With Driver'
//     const [selectedPlan, setSelectedPlan] = useState(null); // Stores the selected plan object

//     // If a plan is selected, render the detailed booking form
//     if (selectedPlan) {
//         return (
//             <div className="min-h-screen bg-gray-50 pt-16">
//                 <DetailedRentalBooking 
//                     selectedPlan={selectedPlan} 
//                     onBack={() => setSelectedPlan(null)} 
//                 />
//                 <Footer />
//             </div>
//         );
//     }

//     // Otherwise, render the main plan selection page
//     return (
//         <div className="min-h-screen bg-gray-50 pt-16 pb-20">
//             {/* Header Section */}
//             <div className="text-center mb-12 max-w-3xl mx-auto px-4">
//                 <h1 className="text-5xl font-extrabold text-gray-800">
//                     EV <span className="text-green-500">Rentals</span>
//                 </h1>
//                 <p className="mt-2 text-gray-600 text-lg">
//                     Rent our electric vehicles for longer trips. Choose between self-drive or with professional driver.
//                 </p>
//             </div>

//             {/* Mode Toggle (Self Drive / With Driver) */}
//             <div className="flex justify-center mb-12">
//                 <div className="bg-white p-1 rounded-full shadow-lg flex space-x-1 border border-gray-200">
//                     <button
//                         onClick={() => setMode('Self Drive')}
//                         className={`py-2 px-6 rounded-full font-semibold transition duration-200 flex items-center ${mode === 'Self Drive' ? 'bg-green-500 text-white shadow-md' : 'text-gray-600'}`}
//                     >
//                         <Car className="w-5 h-5 mr-2" /> Self Drive
//                     </button>
//                     <button
//                         onClick={() => setMode('With Driver')}
//                         className={`py-2 px-6 rounded-full font-semibold transition duration-200 flex items-center ${mode === 'With Driver' ? 'bg-green-500 text-white shadow-md' : 'text-gray-600'}`}
//                     >
//                         <Users className="w-5 h-5 mr-2" /> With Driver
//                     </button>
//                 </div>
//             </div>

//             {/* Plan Cards Grid (Visible if no plan is selected) */}
//             <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
//                 {mode === 'Self Drive' && selfDrivePlans.map((plan) => (
//                     <RentalPlanCard 
//                         key={plan.id} 
//                         plan={plan} 
//                         onSelect={setSelectedPlan} 
//                     />
//                 ))}

//                 {mode === 'With Driver' && (
//                     <div className="col-span-full text-center py-16 text-gray-500">
//                         <p className="text-xl">Driver-inclusive plans coming soon!</p>
//                         <p className="text-sm">Please select 'Self Drive' for available rentals.</p>
//                     </div>
//                 )}
//             </div>

//             <Footer />
//         </div>
//     );
// };

// export default Rental;


import React, { useState, useMemo } from 'react';
import { Car, Clock, Zap, DollarSign, CheckCircle, MapPin, Send, Receipt, Users, Calendar, Minus, Plus, Shield, Gauge } from 'lucide-react';
import Footer from './Footer';

// --- Mock Data ---
const locations = [
    "Hinjewadi Phase 1, Pune", "Baner, Pune", "Aundh, Pune", "Kothrud, Pune",
    "Pimple Saudagar, Pune", "Katraj, Pune", "Sinhagad Road, Pune", "Pune Airport"
];

const selfDrivePlans = [
    {
        id: 'hourly',
        title: 'Hourly Rental',
        vehicle: 'Tata Nexon EV',
        price: 199,
        duration: 'Hour',
        icon: Clock,
        iconColor: 'bg-green-500',
        details: [
            'Minimum 3 hours',
            'Fuel included',
            'Insurance covered',
        ],
    },
    {
        id: 'daily',
        title: 'Daily Rental',
        vehicle: 'Mahindra eXUV300',
        price: 1499,
        duration: 'Day',
        icon: DollarSign,
        iconColor: 'bg-amber-500',
        details: [
            '24 hours usage',
            'Free delivery & pickup',
            '300km included',
        ],
        popular: true,
    },
    {
        id: 'weekly',
        title: 'Weekly Rental',
        vehicle: 'MG ZS EV',
        price: 8999,
        duration: 'Week',
        icon: Calendar,
        iconColor: 'bg-green-500',
        details: [
            '7 days usage',
            'Unlimited km',
            'Free maintenance',
        ],
    },
];

// Mock function for detailed rental fare calculation
const calculateRentalFare = (planId, pickup, drop, rentalDuration, insurance, extraKm) => {
    const plan = selfDrivePlans.find(p => p.id === planId);
    if (!plan || !pickup || !drop || rentalDuration === 0) return null;

    const ratePerUnit = plan.price;
    let baseRent = ratePerUnit * rentalDuration;

    // Delivery & Pickup Fee Simulation
    const distanceSeed = pickup.length + drop.length;
    const deliveryDistance = (5 + (distanceSeed % 10)) / 10;
    const deliveryFee = Math.round(deliveryDistance * 50);

    // Add-ons calculation
    const insuranceCost = insurance === 'Premium' ? 500 : 0;
    const extraKmCost = extraKm * 50; // Mock cost: 50 Rs per extra 100km pack

    // Fees and Deposit
    const gstRate = 0.05;
    const securityDeposit = 2000;

    const subtotal = baseRent + deliveryFee + insuranceCost + extraKmCost;
    const gstAmount = Math.round(subtotal * gstRate);
    const totalFare = subtotal + gstAmount;

    return {
        baseRent: baseRent,
        deliveryFee: deliveryFee,
        insuranceCost: insuranceCost,
        extraKmCost: extraKmCost,
        subtotal: subtotal,
        gstAmount: gstAmount,
        totalFare: totalFare,
        securityDeposit: securityDeposit,
        planDuration: plan.duration,
        rentalDuration: rentalDuration
    };
};

// -----------------------------------------------------------------

// --- Reusable Components ---

const RentalPlanCard = ({ plan, onSelect }) => {
    const Icon = plan.icon;
    return (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 flex flex-col h-full relative">
            {plan.popular && (
                <span className="absolute top-0 right-4 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-b-lg">
                    Popular
                </span>
            )}
            <div className={`w-10 h-10 rounded-full ${plan.iconColor} flex items-center justify-center mb-4`}>
                <Icon className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-sm text-gray-500">{plan.title}</h3>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">{plan.vehicle}</h4>
            <p className="text-4xl font-extrabold text-gray-900 mb-6">
                ₹{plan.price.toLocaleString()} <span className="text-lg font-medium text-gray-500">Per {plan.duration}</span>
            </p>

            <ul className="text-sm text-gray-600 space-y-2 flex-grow mb-6">
                {plan.details.map((detail, index) => (
                    <li key={index} className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" />
                        {detail}
                    </li>
                ))}
            </ul>

            <button
                onClick={() => onSelect(plan)}
                className={`w-full py-3 rounded-xl font-bold transition duration-200 ${plan.iconColor.includes('green') ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-amber-500 hover:bg-amber-600 text-white'}`}
            >
                Rent Now
            </button>
        </div>
    );
};

// --- Detailed Booking Form Component ---

const DetailedRentalBooking = ({ selectedPlan, onBack }) => {
    const [pickupLocation, setPickupLocation] = useState('');
    const [dropLocation, setDropLocation] = useState('');

    // NEW STATE: Date/Time selection
    const [pickupDateTime, setPickupDateTime] = useState('');
    const [dropDateTime, setDropDateTime] = useState('');

    // NEW STATE: Add-ons
    const [insuranceOption, setInsuranceOption] = useState('Basic'); // 'Basic' or 'Premium'
    const [extraKmPacks, setExtraKmPacks] = useState(0); // Number of 100km packs

    // Mock calculation of rental duration (in units of the plan - Hour/Day/Week)
    const rentalDuration = useMemo(() => {
        if (pickupDateTime && dropDateTime) {
            const start = new Date(pickupDateTime);
            const end = new Date(dropDateTime);
            const diffMs = end - start;

            if (diffMs <= 0) return 0;

            const diffHours = diffMs / (1000 * 60 * 60);

            if (selectedPlan.duration === 'Hour') {
                return Math.ceil(diffHours);
            } else if (selectedPlan.duration === 'Day') {
                return Math.ceil(diffHours / 24);
            } else if (selectedPlan.duration === 'Week') {
                return Math.ceil(diffHours / (24 * 7));
            }
        }
        // Default minimum duration for estimation before dates are selected
        return selectedPlan.duration === 'Hour' ? 3 : 1;
    }, [pickupDateTime, dropDateTime, selectedPlan.duration]);

    const fareEstimate = useMemo(() => {
        return calculateRentalFare(
            selectedPlan.id,
            pickupLocation,
            dropLocation,
            rentalDuration,
            insuranceOption,
            extraKmPacks
        );
    }, [selectedPlan.id, pickupLocation, dropLocation, rentalDuration, insuranceOption, extraKmPacks]);

    const isFormComplete = pickupLocation && dropLocation && pickupDateTime && dropDateTime && (rentalDuration > 0);

    return (
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 px-4 pb-16">

            {/* Plan Summary & Form (Left 2 Columns) */}
            <div className="lg:col-span-2 space-y-8">

                {/* Back Button */}
                <button
                    onClick={onBack}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                >
                    &larr; Change Rental Plan
                </button>

                {/* Booking Details Form */}
                <div className="bg-white p-8 rounded-xl shadow-xl">
                    <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">
                        <MapPin className="w-5 h-5 mr-2 inline text-green-500" /> **Rental Logistics**
                    </h2>

                    {/* Pickup/Drop Location */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        {/* Pickup Location */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Location *</label>
                            <select
                                value={pickupLocation}
                                onChange={(e) => setPickupLocation(e.target.value)}
                                required
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 appearance-none bg-white pr-8"
                            >
                                <option value="" disabled>Select pickup location</option>
                                {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                            </select>
                        </div>
                        {/* Drop Location */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Return Location *</label>
                            <select
                                value={dropLocation}
                                onChange={(e) => setDropLocation(e.target.value)}
                                required
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 appearance-none bg-white pr-8"
                            >
                                <option value="" disabled>Select return location</option>
                                {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Pickup/Drop Date & Time */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        {/* Pickup Date & Time */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Date & Time *</label>
                            <input
                                type="datetime-local"
                                value={pickupDateTime}
                                onChange={(e) => setPickupDateTime(e.target.value)}
                                required
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                            />
                        </div>
                        {/* Drop Date & Time */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Return Date & Time *</label>
                            <input
                                type="datetime-local"
                                value={dropDateTime}
                                onChange={(e) => setDropDateTime(e.target.value)}
                                required
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                            />
                        </div>
                    </div>

                    {/* Add-ons Section */}
                    <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">
                        <Plus className="w-5 h-5 mr-2 inline text-green-500" /> **Add-ons & Insurance**
                    </h2>

                    {/* Insurance Toggle */}
                    <div className="mb-6 p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between">
                            <label className="text-base font-semibold text-gray-700 flex items-center">
                                <Shield className="w-5 h-5 mr-2 text-blue-500" /> Insurance Coverage
                            </label>
                            <div className="flex space-x-4">
                                <button
                                    type="button"
                                    onClick={() => setInsuranceOption('Basic')}
                                    className={`px-4 py-2 text-sm font-medium rounded-full transition ${insuranceOption === 'Basic' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                    Basic (Included)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setInsuranceOption('Premium')}
                                    className={`px-4 py-2 text-sm font-medium rounded-full transition ${insuranceOption === 'Premium' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                    Premium (+₹500)
                                </button>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Premium offers zero deductible for minor damages.</p>
                    </div>

                    {/* Extra KM Packs */}
                    <div className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between">
                            <label className="text-base font-semibold text-gray-700 flex items-center">
                                <Gauge className="w-5 h-5 mr-2 text-amber-500" /> **Extra KM Packs** (100km/pack)
                            </label>
                            <div className="flex items-center space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setExtraKmPacks(p => Math.max(0, p - 1))}
                                    disabled={extraKmPacks === 0}
                                    className="p-2 border border-gray-300 rounded-full text-gray-600 disabled:opacity-50 hover:bg-gray-100"
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="text-lg font-bold w-6 text-center">{extraKmPacks}</span>
                                <button
                                    type="button"
                                    onClick={() => setExtraKmPacks(p => p + 1)}
                                    className="p-2 border border-gray-300 rounded-full text-gray-600 hover:bg-gray-100"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">₹50 per pack. Each pack adds 100km limit.</p>
                    </div>

                </div>
            </div>

            {/* Fare Estimate Card (Right Column - Updated with details) */}
            <div className="lg:col-span-1 h-fit sticky top-8 space-y-4">

                {/* Plan Summary Block */}
                <div className="bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800">{selectedPlan.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{selectedPlan.vehicle}</p>
                    {fareEstimate && rentalDuration > 0 && (
                        <div className="text-sm font-medium text-green-600">
                            **{fareEstimate.rentalDuration} {fareEstimate.planDuration}(s)** Selected
                        </div>
                    )}
                </div>

                {/* Final Estimate Card */}
                <div className="bg-white p-6 rounded-xl shadow-2xl">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                        <Receipt className="w-5 h-5 mr-2 text-green-500" />
                        **Final Estimate**
                    </h2>

                    {!isFormComplete ? (
                        <div className="text-center py-8 text-gray-500 text-sm">
                            Please select all locations and dates to calculate the final fare.
                        </div>
                    ) : (
                        <div>
                            <div className="space-y-3 mb-6 text-sm">
                                {/* Breakdown of Costs */}
                                <div className="flex justify-between text-gray-600">
                                    <span>Base Rent ({fareEstimate.rentalDuration} {fareEstimate.planDuration}(s))</span>
                                    <span className="font-semibold">₹{fareEstimate.baseRent.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Delivery & Pickup Fee</span>
                                    <span className="font-semibold">₹{fareEstimate.deliveryFee}</span>
                                </div>
                                {fareEstimate.insuranceCost > 0 && (
                                    <div className="flex justify-between text-blue-600">
                                        <span>Premium Insurance</span>
                                        <span className="font-semibold">₹{fareEstimate.insuranceCost}</span>
                                    </div>
                                )}
                                {fareEstimate.extraKmCost > 0 && (
                                    <div className="flex justify-between text-amber-600">
                                        <span>Extra KM Packs ({extraKmPacks})</span>
                                        <span className="font-semibold">₹{fareEstimate.extraKmCost}</span>
                                    </div>
                                )}

                                <div className="flex justify-between text-gray-600 border-t border-gray-200 pt-2">
                                    <span>GST (5%)</span>
                                    <span className="font-semibold">₹{fareEstimate.gstAmount}</span>
                                </div>

                                {/* Total */}
                                <div className="flex justify-between border-t border-gray-300 pt-3 text-xl font-bold text-gray-800">
                                    <span>Amount Due Now</span>
                                    <span className="text-green-600">₹{fareEstimate.totalFare.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between pt-1 text-sm text-gray-700">
                                    <span>Refundable **Security Deposit**</span>
                                    <span className="font-semibold">₹{fareEstimate.securityDeposit.toLocaleString()}</span>
                                </div>
                            </div>

                            {/* Final Book Button */}
                            <button
                                onClick={() => alert(`Initiating payment for ${selectedPlan.title} (Total: ₹${fareEstimate.totalFare.toLocaleString()})`)}
                                className="w-full py-3 rounded-xl font-bold text-lg transition duration-200 bg-green-500 hover:bg-green-600 text-white shadow-xl"
                            >
                                Proceed to Payment
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};


// --- Main EV Rentals Page Component ---

const Rental = () => {
    const [mode, setMode] = useState('Self Drive'); // 'Self Drive' or 'With Driver'
    const [selectedPlan, setSelectedPlan] = useState(null); // Stores the selected plan object

    // If a plan is selected, render the detailed booking form
    if (selectedPlan) {
        return (
            <div className="min-h-screen bg-gray-50 pt-16">
                <DetailedRentalBooking
                    selectedPlan={selectedPlan}
                    onBack={() => setSelectedPlan(null)}
                />
                <Footer />
            </div>
        );
    }

    // Otherwise, render the main plan selection page
    return (
        // <div className="min-h-screen bg-gray-50 pt-16 pb-20">
        <div className="flex flex-col min-h-screen bg-gray-50">

            {/* Header Section */}
            <div className="text-center mb-12 max-w-3xl mx-auto px-4">
                <h1 className="text-5xl font-extrabold text-gray-800 mt-10">
                    EV <span className="text-green-500">Rentals</span>
                </h1>
                <p className="mt-2 text-gray-600 text-lg">
                    Rent our electric vehicles for longer trips. Choose between self-drive or with professional driver.
                </p>
            </div>

            {/* Mode Toggle (Self Drive / With Driver) */}
            <div className="flex justify-center mb-12">
                <div className="bg-white p-1 rounded-full shadow-lg flex space-x-1 border border-gray-200">
                    <button
                        onClick={() => setMode('Self Drive')}
                        className={`py-2 px-6 rounded-full font-semibold transition duration-200 flex items-center ${mode === 'Self Drive' ? 'bg-green-500 text-white shadow-md' : 'text-gray-600'}`}
                    >
                        <Car className="w-5 h-5 mr-2" /> Self Drive
                    </button>
                    <button
                        onClick={() => setMode('With Driver')}
                        className={`py-2 px-6 rounded-full font-semibold transition duration-200 flex items-center ${mode === 'With Driver' ? 'bg-green-500 text-white shadow-md' : 'text-gray-600'}`}
                    >
                        <Users className="w-5 h-5 mr-2" /> With Driver
                    </button>
                </div>
            </div>

            {/* Plan Cards Grid (Visible if no plan is selected) */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 pb-6">
                {mode === 'Self Drive' && selfDrivePlans.map((plan) => (
                    <RentalPlanCard
                        key={plan.id}
                        plan={plan}
                        onSelect={setSelectedPlan}
                    />
                ))}

                {mode === 'With Driver' && (
                    <div className="col-span-full text-center py-16 text-gray-500">
                        <p className="text-xl">Driver-inclusive plans coming soon!</p>
                        <p className="text-sm">Please select 'Self Drive' for available rentals.</p>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Rental;