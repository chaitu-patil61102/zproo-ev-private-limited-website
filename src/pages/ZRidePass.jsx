import React, { useState } from "react";
import Footer from "./Footer";

const planOptions = {
    daily: [
        {
            label: "1-Day Pass",
            price: "₹50",
            details: "Unlimited rides for 24 hours",
            km: "Up to 20 km / day",
        },
        {
            label: "2-Day Pass",
            price: "₹90",
            details: "Unlimited rides for 48 hours",
            km: "Up to 40 km (20 km per day)",
        },
    ],
    weekly: [
        {
            label: "7-Day Pass",
            price: "₹300",
            details: "Unlimited rides for 7 days",
            km: "Up to 150 km / week",
        },
        {
            label: "14-Day Pass",
            price: "₹550",
            details: "Unlimited rides for 14 days",
            km: "Up to 300 km (150 km per week)",
        },
    ],
    custom: [],
};

export default function ZRidePass() {
    const [planType, setPlanType] = useState("daily");
    const [selectedPlan, setSelectedPlan] = useState("");

    const plans = planOptions[planType];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedPlan && planType !== "custom") {
            alert("Please select a plan first!");
            return;
        }
        alert(
            planType === "custom"
                ? "🚀 Custom plans coming soon!"
                : `✅ Plan booked: ${selectedPlan}`
        );
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            {/* ---------- Main Content ---------- */}
            <section className="flex-1 flex flex-col items-center justify-center px-4 py-12">
                <div className="w-full max-w-2xl">
                    {/* ---------- Heading ---------- */}
                    <div className="text-center mb-10">
                        <h1 className="text-5xl font-extrabold">
                            <span className="text-green-500">zRide Pass</span>{" "}
                            <span className="text-gray-800">Plans</span>
                        </h1>
                        <p className="text-gray-600 mt-2">
                            Choose the perfect subscription plan for your commuting needs.
                        </p>
                        <p className="text-gray-500">Save up to 33% on your rides.</p>
                    </div>

                    {/* ---------- Plan Card ---------- */}
                    <div className="bg-white shadow-lg rounded-2xl p-8">
                        <h2 className="text-2xl font-extrabold text-center text-gray-800 mb-6">
                            Choose Your <span className="text-green-500">Ride Plan</span>
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Plan Type Selection */}
                            <div>
                                <label className="block text-gray-700 font-semibold mb-2">
                                    Plan Type
                                </label>
                                <div className="flex gap-4">
                                    {["daily", "weekly", "custom"].map((type) => (
                                        <label
                                            key={type}
                                            className={`cursor-pointer flex-1 border rounded-lg py-2 text-center font-medium capitalize transition ${planType === type
                                                    ? "bg-green-500 text-white border-green-500"
                                                    : "bg-gray-50 hover:bg-gray-100"
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                name="planType"
                                                value={type}
                                                checked={planType === type}
                                                onChange={() => {
                                                    setPlanType(type);
                                                    setSelectedPlan("");
                                                }}
                                                className="hidden"
                                            />
                                            {type}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Plan Options */}
                            {planType !== "custom" ? (
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Select Plan
                                    </label>
                                    <select
                                        className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
                                        value={selectedPlan}
                                        onChange={(e) => setSelectedPlan(e.target.value)}
                                    >
                                        <option value="">-- Choose a {planType} plan --</option>
                                        {plans.map((p) => (
                                            <option key={p.label} value={p.label}>
                                                {p.label} — {p.price}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            ) : (
                                <div className="text-gray-500 text-sm bg-gray-100 p-4 rounded-lg">
                                    Custom plans coming soon 🚀
                                </div>
                            )}

                            {/* Selected Plan Details */}
                            {selectedPlan && (
                                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                    {plans
                                        .filter((p) => p.label === selectedPlan)
                                        .map((p) => (
                                            <div key={p.label}>
                                                <h3 className="font-bold text-gray-800 text-lg mb-1">
                                                    {p.label}
                                                </h3>
                                                <p className="text-gray-600">{p.details}</p>
                                                <p className="text-sm text-gray-500">{p.km}</p>
                                                <p className="text-2xl font-extrabold text-green-600 mt-2">
                                                    {p.price}
                                                </p>
                                            </div>
                                        ))}
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition"
                            >
                                {planType === "custom" ? "Notify Me" : "Purchase Plan"}
                            </button>
                        </form>
                    </div>
                </div>

                {/* ---------- How it works ---------- */}
                <div className="w-full max-w-5xl mt-16 bg-gray-100 rounded-2xl p-10">
                    <h2 className="text-2xl font-bold text-center text-gray-800 mb-10">
                        How zRide Pass Works
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="w-14 h-14 mx-auto rounded-full bg-green-500 text-white flex items-center justify-center text-lg font-bold">
                                1
                            </div>
                            <h3 className="mt-4 text-lg font-semibold">Choose Your Plan</h3>
                            <p className="text-gray-600 text-sm mt-2">
                                Select a plan that matches your travel frequency and budget.
                            </p>
                        </div>
                        <div>
                            <div className="w-14 h-14 mx-auto rounded-full bg-yellow-500 text-white flex items-center justify-center text-lg font-bold">
                                2
                            </div>
                            <h3 className="mt-4 text-lg font-semibold">Activate Pass</h3>
                            <p className="text-gray-600 text-sm mt-2">
                                Your pass activates immediately after purchase.
                            </p>
                        </div>
                        <div>
                            <div className="w-14 h-14 mx-auto rounded-full bg-green-500 text-white flex items-center justify-center text-lg font-bold">
                                3
                            </div>
                            <h3 className="mt-4 text-lg font-semibold">Enjoy Rides</h3>
                            <p className="text-gray-600 text-sm mt-2">
                                Book unlimited rides at guaranteed rates.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ---------- Footer ---------- */}
            <Footer />
        </div>
    );
}
