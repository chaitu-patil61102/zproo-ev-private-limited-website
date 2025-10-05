import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Check,
  Zap,
  Shield,
  Clock,
} from 'lucide-react';
import Footer from './Footer';
import { useNavigate } from 'react-router-dom';

// Custom colors
const customColors = {
  primary: '#10b981',
  primaryDark: '#059669',
  bgBody: '#f7f9fb',
  textDark: '#1e293b',
  textLink: 'text-green-600',
};

const InputTab = ({ icon: Icon, text, isActive, onClick }) => (
  <button
    className={`flex-1 py-2 px-4 rounded-xl font-semibold text-sm transition-colors duration-200 flex items-center justify-center space-x-2 ${isActive
      ? 'bg-white text-gray-800 shadow-sm'
      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
      }`}
    onClick={onClick}
  >
    <Icon size={16} />
    <span>{text}</span>
  </button>
);

const Login = () => {
  const [loginMode, setLoginMode] = useState('email');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  const handleSignIn = (e) => {
    e.preventDefault();
    console.log('--- SIGN IN ATTEMPT ---');
    console.log('Mode:', loginMode);
    console.log('Email:', email);
    console.log('Phone:', phone);
    console.log('Password:', password);
    console.log('Remember Me:', rememberMe);
    console.log('--- End Attempt ---');
  };

  const inputPlaceholder =
    loginMode === 'email' ? 'Enter your email' : 'Enter your phone number';
  const currentInputValue = loginMode === 'email' ? email : phone;
  const setCurrentInputValue = loginMode === 'email' ? setEmail : setPhone;

  return (
    <div
      className={`min-h-screen flex flex-col justify-between font-sans`}
      style={{
        backgroundImage: 'url("/images/login-bg.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* ===== MAIN LOGIN SECTION ===== */}
      <main className="flex flex-col items-center justify-center flex-grow p-4 bg-black/40 backdrop-blur-sm">
        {/* Header and Logo */}
        <header className="text-center mb-10">
          <div className="flex justify-center mb-3">
            <div
              className="w-12 h-12 flex items-center justify-center rounded-lg shadow-lg"
              style={{ backgroundColor: customColors.primary }}
            >
              <span className="text-white font-black text-3xl">z</span>
            </div>
            <span
              className={`text-4xl font-bold ml-2 text-white self-center`}
            >
              proo
            </span>
          </div>
          <h1 className={`text-4xl font-bold text-white mb-1`}>
            Welcome Back!
          </h1>
          <p className="text-gray-200 text-sm">
            Login to your account and start riding
          </p>
        </header>

        {/* Main Login Card */}
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 md:p-8">
          <h2
            className={`text-xl font-bold ${customColors.textDark} mb-6 text-center`}
          >
            Login to Continue
          </h2>

          {/* Email/Phone Tabs */}
          <div className="flex p-1 bg-gray-100 rounded-xl mb-6 border border-gray-200">
            <InputTab
              icon={Mail}
              text="Email"
              isActive={loginMode === 'email'}
              onClick={() => setLoginMode('email')}
            />
            <InputTab
              icon={Phone}
              text="Phone"
              isActive={loginMode === 'phone'}
              onClick={() => setLoginMode('phone')}
            />
          </div>

          <form className="space-y-4" onSubmit={handleSignIn}>
            {/* Email/Phone Input */}
            <div className="relative">
              <input
                type={loginMode === 'email' ? 'email' : 'tel'}
                placeholder={inputPlaceholder}
                value={currentInputValue}
                onChange={(e) => setCurrentInputValue(e.target.value)}
                required
                className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-300 focus:border-green-300 transition"
              />
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                {loginMode === 'email' ? <Mail size={20} /> : <Phone size={20} />}
              </div>
            </div>

            {/* Password Input */}
            <div className="relative">
              <input
                type={passwordVisible ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-300 focus:border-green-300 transition"
              />
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                <Lock size={20} />
              </div>
              <button
                type="button"
                onClick={() => setPasswordVisible(!passwordVisible)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 p-1 rounded-full"
              >
                {passwordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Checkbox and Forgot Password */}
            <div className="flex justify-between items-center text-sm mt-3">
              <label className="flex items-center space-x-2 text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                />
                <span>Remember me</span>
              </label>
              <a
                href="#"
                className={`font-semibold ${customColors.textLink} hover:text-green-700 transition`}
              >
                Forgot password?
              </a>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full py-3.5 mt-6 text-white font-bold rounded-xl shadow-lg transition duration-200 flex items-center justify-center space-x-2"
              style={{
                backgroundColor: customColors.primary,
                boxShadow: `0 4px 10px rgba(16, 185, 129, 0.4)`,
              }}
            >
              <Lock size={20} />
              <span>Login</span>
            </button>
          </form>

          {/* Separator */}
          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink mx-4 text-gray-400 text-sm">
              Or continue with
            </span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          {/* Alternative Login Options */}
          <div className="space-y-3">
            <button
              onClick={() => navigate('/')}
              className="w-full py-3 border border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition flex items-center justify-center space-x-3"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M44.5 20H24v8h11.3c-1.6 4.7-5.9 8-10.8 8c-6.8 0-12.3-5.5-12.3-12.3c0-6.8 5.5-12.3 12.3-12.3c3.1 0 5.8 1.1 8 3.3l5.7-5.7C35.9 3.2 29.5 0 24 0C10.7 0 0 10.7 0 24s10.7 24 24 24c13.3 0 24-10.7 24-24c0-1.7-.2-3.3-.5-4.9H44.5z"
                  fill="#4285F4"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <button
              onClick={() => navigate('/')}
              className="w-full py-3 border border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition flex items-center justify-center space-x-3"
            >
              <Phone size={20} className="text-green-500" />
              <span>Continue with Phone OTP</span>
            </button>
          </div>

          <p className="text-center text-sm mt-6">
            Don’t have an account?
            <a
              href="#"
              className={`font-semibold ml-1 ${customColors.textLink} hover:text-green-700 transition`}
            >
              Sign up for free
            </a>
          </p>
        </div>

        {/* Benefits Section */}
        <div className="flex justify-center space-x-8 mt-12 mb-8 text-white">
          <div className="text-center">
            <Zap size={24} className="mx-auto mb-2 text-green-400" />
            <p className="text-xs">100% Electric</p>
          </div>
          <div className="text-center">
            <Shield size={24} className="mx-auto mb-2 text-blue-400" />
            <p className="text-xs">Safe & Secure</p>
          </div>
          <div className="text-center">
            <Clock size={24} className="mx-auto mb-2 text-purple-400" />
            <p className="text-xs">Quick Booking</p>
          </div>
        </div>

        {/* Security Badge */}
        <div className="flex items-center px-4 py-2 bg-white rounded-full shadow-md border border-green-100 mt-4">
          <Check size={16} className="text-green-500 mr-2" />
          <span className="text-xs text-gray-600 font-medium">
            Your data is protected with bank-level security
          </span>
        </div>
      </main>

      {/* ===== FOOTER ===== */}
      <div className="w-full mt-12">
        <Footer />
      </div>
    </div>
  );
};

export default Login;
