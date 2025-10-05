import React, { useState } from 'react';
import { Mail, Phone, Clock, MapPin, Send, User, MessageSquare, Briefcase, Truck } from 'lucide-react';
import { motion } from 'framer-motion';
import Footer from './Footer';

const Contact = () => {
    const [form, setForm] = useState({
        fullName: '',
        email: '',
        inquiryType: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", form);
        console.log("Message sent! We'll get back to you within 24 hours.");
        setForm({ fullName: '', email: '', inquiryType: '', subject: '', message: '' });
    };

    const ContactChannel = ({ icon: Icon, title, email, description, colorClass }) => (
        <motion.div
            className="flex items-start p-4 border-b border-gray-100 last:border-b-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <div className={`p-3 rounded-xl mr-4`} style={{ backgroundColor: colorClass, backgroundOpacity: 0.1 }}>
                <Icon size={20} className='text-white' />
            </div>
            <div>
                <h3 className="text-base font-semibold text-gray-800">{title}</h3>
                <a href={`mailto:${email}`} className="text-sm font-medium text-blue-600 hover:underline">
                    {email}
                </a>
                <p className="text-xs text-gray-500 mt-0.5">{description}</p>
            </div>
        </motion.div>
    );

    const iconColors = {
        'General Support': '#3b82f6',
        'Careers & HR': '#8b5cf6',
        'Driver Support': '#22c55e',
        'Business Inquiries': '#3b82f6',
    };

    const inquiryOptions = [
        "General Inquiry",
        "Booking/Ride Issue",
        "Payment/Refund Help",
        "Partnership Inquiry",
        "Feedback"
    ];

    const faqData = [
        { question: "How do I book a ride?", answer: "You can book rides through our website or by calling our support team. Choose between casual rides or get a ZRide Pass for regular commuting." },
        { question: "What are your payment options?", answer: "We accept cash, UPI, credit/debit cards, and digital wallets. All payments are secure and transparent with no hidden charges." },
        { question: "How can I become a driver partner?", answer: "Visit our Careers page or Driver Policy section to learn about requirements and benefits. Apply online and our team will guide you through the process." },
        { question: "Do you really have no surge pricing?", answer: "Yes! We maintain fixed, transparent pricing at all times. No surge during peak hours, festivals, or bad weather." },
    ];

    const FAQItem = ({ question, answer }) => (
        <motion.div
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{question}</h3>
            <p className="text-sm text-gray-600">{answer}</p>
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-[#f7f9fb] font-sans">
            <div className="max-w-6xl mx-auto space-y-10">

                {/* Header */}
                <div className="text-center pt-8 pb-4 md:pt-10 md:pb-8">
                    <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
                        Get in <span className="text-green-500">Touch</span>
                    </h1>
                    <p className="max-w-xl mx-auto mt-4 text-gray-600 text-lg">
                        Have questions about our services? Need support? Want to partner
                        with us? We'd love to hear from you and help with your electric
                        mobility needs.
                    </p>
                </div>

                {/* Contact Form + Info */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

                    {/* Form */}
                    <motion.div
                        className="bg-white p-6 md:p-10 rounded-2xl shadow-xl"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Send us a Message</h2>
                        <p className="text-gray-500 mb-6">Fill out the form below and we'll get back to you within 24 hours</p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input type="text" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full Name *" required className="w-full p-3 border rounded-xl focus:ring-blue-500" />
                                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email Address *" required className="w-full p-3 border rounded-xl focus:ring-blue-500" />
                            </div>

                            <select name="inquiryType" value={form.inquiryType} onChange={handleChange} className="w-full p-3 border rounded-xl">
                                <option value="">Select Inquiry Type</option>
                                {inquiryOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                            </select>

                            <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Subject *" required className="w-full p-3 border rounded-xl focus:ring-blue-500" />

                            <textarea name="message" value={form.message} onChange={handleChange} rows="4" placeholder="Message *" required className="w-full p-3 border rounded-xl focus:ring-blue-500"></textarea>

                            <button type="submit" className="w-full py-3.5 text-white font-semibold rounded-xl flex items-center justify-center space-x-2 transition hover:shadow-lg" style={{ background: 'linear-gradient(to right, #6366f1, #3b82f6)' }}>
                                <Send size={20} />
                                <span>Send Message</span>
                            </button>
                        </form>
                    </motion.div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        {/* Channels */}
                        <motion.div
                            className="bg-white p-6 md:p-8 rounded-2xl shadow-xl"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h2>
                            <p className="text-gray-500 mb-4">Reach out directly through these channels</p>
                            <ContactChannel icon={Mail} title="General Support" email="support@zproo.com" description="For ride bookings, account issues, and general queries" colorClass={iconColors['General Support']} />
                            <ContactChannel icon={Briefcase} title="Careers & HR" email="careers@zproo.com" description="Job applications & HR inquiries" colorClass={iconColors['Careers & HR']} />
                            <ContactChannel icon={Truck} title="Driver Support" email="drivers@zproo.com" description="Driver partners & fleet queries" colorClass={iconColors['Driver Support']} />
                            <ContactChannel icon={MessageSquare} title="Business Inquiries" email="business@zproo.com" description="Partnerships & corporate collaborations" colorClass={iconColors['Business Inquiries']} />
                        </motion.div>

                        {/* Office Info */}
                        <motion.div
                            className="bg-white p-6 md:p-8 rounded-2xl shadow-xl"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Office Information</h2>
                            <div className="space-y-4 text-gray-700 text-sm">
                                <div className="flex items-start"><MapPin size={20} className="text-red-500 mr-3" /><div><p className="font-semibold">Address</p><p>Tech Centre, 5th Floor, Plot No. 30, 502 Phase 1, Rajiv Gandhi Infotech Park, Hinjewadi, Pune</p></div></div>
                                <div className="flex items-center"><Clock size={20} className="text-yellow-500 mr-3" /><div><p className="font-semibold">Business Hours</p><p>Monday - Sunday: 6:00 AM - 11:00 PM</p></div></div>
                                <div className="flex items-center"><Phone size={20} className="text-green-500 mr-3" /><div><p className="font-semibold">Phone Support</p><p>+91-XXXXX-XXXXX</p></div></div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="pt-6 pb-10 space-y-6">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-2">Frequently Asked Questions</h2>
                    <p className="text-center text-gray-500 mb-6">Quick answers to common questions</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {faqData.map((item, index) => (
                            <FAQItem key={index} question={item.question} answer={item.answer} />
                        ))}
                    </div>

                    {/* Quick Response Box */}
                    <motion.div
                        className="bg-blue-50 p-6 rounded-2xl border border-blue-200 text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Clock size={32} className="text-blue-500 mx-auto mb-3" />
                        <h3 className="text-lg font-bold text-gray-800 mb-1">Quick Response Guaranteed</h3>
                        <p className="text-sm text-gray-600">
                            We typically respond to all inquiries within <span className="font-semibold text-blue-600">24 hours</span>. For urgent matters, please call our support line.
                        </p>
                    </motion.div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Contact;
