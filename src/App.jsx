// import './App.css'
// import Home from './pages/Home';
// import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// function App() {


//   return (
//     <Router>
//       <div className="font-sans">
//         {/* Navigation */}
//         <nav className="bg-white shadow-md fixed w-full z-50">
//           <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
//             <h1 className="text-2xl font-bold text-[#0ee941]">zproo</h1>
//             <div className="flex flex-wrap gap-4 md:gap-6 mt-2 md:mt-0">
//               <Link to="/" className="hover:text-[#0ee941] transition">Home</Link>
//               <Link to="/zride-pass" className="hover:text-[#0ee941] transition">zRide Pass</Link>
//               <Link to="/casual-rides" className="hover:text-[#0ee941] transition">Casual Rides</Link>
//               <Link to="/rentals" className="hover:text-[#0ee941] transition">Rentals</Link>
//               <Link to="/services" className="hover:text-[#0ee941] transition">Services</Link>
//               <Link to="/about" className="hover:text-[#0ee941] transition">About</Link>
//               <Link to="/contact" className="hover:text-[#0ee941] transition">Contact</Link>
//             </div>
//           </div>
//         </nav>

//         {/* Routes */}
//         <div className="pt-24">
//           {/* <Navbar /> */}
//           <Routes>
//             <Route path="/" element={<Home />} />
//             {/* <Route path="/zride-pass" element={<ZRidePassPage />} />
//             <Route path="/casual-rides" element={<CasualRidesPage />} />
//             <Route path="/rentals" element={<RentalsPage />} />
//             <Route path="/services" element={<ServicesPage />} />
//             <Route path="/about" element={<AboutPage />} />
//             <Route path="/contact" element={<ContactPage />} /> */}
//           </Routes>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;


// import './App.css'
// import Home from './pages/Home';
// import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// function App() {
//   return (
//     <Router>
//       <div className="font-sans">
//         {/* Navigation */}
//         <nav className="bg-white shadow-md fixed w-full z-50">
//           <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
//             {/* Logo */}
//             <h1 className="text-2xl font-extrabold text-green-400">zproo</h1>

//             {/* Navigation Links */}
//             <div className="hidden md:flex gap-6 items-center">
//               <Link
//                 to="/"
//                 // className="px-3 py-1 rounded-md bg-green-100 text-green-500 font-medium transition hover:bg-green-200"
//                 className="text-gray-800 font-medium hover:text-green-400 transition"
//               >
//                 Home
//               </Link>
//               <Link
//                 to="/zride-pass"
//                 className="text-gray-800 font-medium hover:text-green-400 transition"
//               >
//                 zRide Pass
//               </Link>
//               <Link
//                 to="/casual-rides"
//                 className="text-gray-800 font-medium hover:text-green-400 transition"
//               >
//                 Casual Rides
//               </Link>
//               <Link
//                 to="/rentals"
//                 className="text-gray-800 font-medium hover:text-green-400 transition"
//               >
//                 Rentals
//               </Link>
//               <Link
//                 to="/services"
//                 className="text-gray-800 font-medium hover:text-green-400 transition"
//               >
//                 Services
//               </Link>
//               <Link
//                 to="/about"
//                 className="text-gray-800 font-medium hover:text-green-400 transition"
//               >
//                 About
//               </Link>
//               <Link
//                 to="/contact"
//                 className="text-gray-800 font-medium hover:text-green-400 transition"
//               >
//                 Contact
//               </Link>
//             </div>

//             {/* Buttons */}
//             <div className="flex gap-3 items-center">
//               <button className="px-4 py-2 border border-green-400 text-green-400 rounded-md font-medium hover:bg-green-50 transition">
//                 Book Ride
//               </button>
//               <button className="px-4 py-2 bg-green-400 text-white rounded-md font-medium hover:bg-green-500 transition">
//                 Get Pass
//               </button>
//             </div>
//           </div>
//         </nav>

//         {/* Routes */}
//         <div className="pt-24">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             {/* Other pages can be added here */}
//           </Routes>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;


import './App.css'
import BookRide from './pages/BookRide';
import Home from './pages/Home';
import { Link } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Rental from './pages/Rental';
import ZRidePass from './pages/ZRidePass';
import Careers from './pages/Careers';
import DriverPolicy from './pages/DriverPolicy';
import ReferralProgram from './pages/ReferralProgram';
import Login from './pages/Login';


function App() {
  return (
    <Router>
      <div className="font-sans">
        {/* Navigation */}
        {/* <nav className="bg-white shadow-md fixed w-full z-50"> */}
        <nav className="bg-white shadow-md fixed w-full z-50 h-20 lg:h-23 pt-3">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
            {/* Logo */}
            {/* <h1 className="text-2xl font-extrabold text-green-400">zproo</h1> */}
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent tracking-wide">
              zproo
            </h1>

            {/* Navigation Links */}
            <div className="hidden md:flex gap-6 items-center">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md font-medium transition ${isActive
                    ? 'bg-green-100 text-green-500'
                    : 'text-gray-800 hover:text-green-400'
                  }`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/zride-pass"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md font-medium transition ${isActive
                    ? 'bg-green-100 text-green-500'
                    : 'text-gray-800 hover:text-green-400'
                  }`
                }
              >
                zRide Pass
              </NavLink>
              <NavLink
                to="/book-rides"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md font-medium transition ${isActive
                    ? 'bg-green-100 text-green-500'
                    : 'text-gray-800 hover:text-green-400'
                  }`
                }
              >
                Book Ride
              </NavLink>
              <NavLink
                to="/rentals"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md font-medium transition ${isActive
                    ? 'bg-green-100 text-green-500'
                    : 'text-gray-800 hover:text-green-400'
                  }`
                }
              >
                Rentals
              </NavLink>
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md font-medium transition ${isActive
                    ? 'bg-green-100 text-green-500'
                    : 'text-gray-800 hover:text-green-400'
                  }`
                }
              >
                Services
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md font-medium transition ${isActive
                    ? 'bg-green-100 text-green-500'
                    : 'text-gray-800 hover:text-green-400'
                  }`
                }
              >
                About
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md font-medium transition ${isActive
                    ? 'bg-green-100 text-green-500'
                    : 'text-gray-800 hover:text-green-400'
                  }`
                }
              >
                Contact
              </NavLink>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 items-center">

              <Link
                to="/login" // <-- Path to the zRide Pass page
                className="px-4 py-2 border border-green-400 text-green-400 rounded-md font-medium hover:bg-green-50 transition"
              >
                Login
              </Link>

              <Link
                to="/book-rides" // <-- Path to the casual rides page
                className="px-4 py-2 border border-green-400 text-green-400 rounded-md font-medium hover:bg-green-50 transition"
              >
                Book Ride
              </Link>


              <Link
                to="/zride-pass" // <-- Path to the zRide Pass page
                className="px-4 py-2 bg-green-400 text-white rounded-md font-medium hover:bg-green-500 transition"
              >
                Get Pass
              </Link>
            </div>
          </div>
        </nav>

        {/* Routes */}
        <div className="pt-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book-rides" element={<BookRide />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/rentals" element={<Rental />} />
            <Route path="/zride-pass" element={<ZRidePass />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/driver-policy" element={<DriverPolicy />} />
            <Route path="/referral" element={<ReferralProgram />} />
            <Route path="/login" element={<Login />} />

            <Route path="*" element={<div>404 Not Found</div>} />
            {/* Other pages */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
