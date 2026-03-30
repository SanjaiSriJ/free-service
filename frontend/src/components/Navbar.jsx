import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Settings, Search, MapPin, ChevronDown, User, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../AuthContext';

const CITIES = ['Nagpur', 'Mumbai', 'Pune', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai'];

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
    const [city, setCity] = useState('Nagpur');
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef(null);
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    // Close dropdown if clicked outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsCityDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [dropdownRef]);

    const selectCity = (selectedCity) => {
        setCity(selectedCity);
        setIsCityDropdownOpen(false);
    };

    return (
        <nav className="bg-surface sticky top-0 z-50 border-b border-border shadow-sm">
            <div className="container py-3 flex items-center justify-between gap-4">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 text-primary font-extrabold text-2xl tracking-tight shrink-0">
                    <Settings className="w-8 h-8 text-primary" />
                    <span className="hidden sm:inline text-text-main">
                        Service<span className="text-primary">On</span>Wheel
                    </span>
                    <span className="sm:hidden text-text-main ">SOW</span>
                </Link>

                {/* Desktop Layout */}
                <div className="hidden md:flex flex-1 items-center gap-4 px-8 max-w-3xl">

                    {/* City Selector Dropdown */}
                    <div className="relative" ref={dropdownRef}>
                        <button
                            onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                            className="flex items-center gap-2 bg-background text-text-main px-5 py-3 rounded-l-md border border-r-0 border-border cursor-pointer hover:bg-surface-hover transition shrink-0 h-[48px] focus:outline-none"
                        >
                            <MapPin className="w-5 h-5 text-primary" />
                            <span className="font-semibold text-sm">{city}</span>
                            <ChevronDown className={`w-4 h-4 transition-transform ${isCityDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isCityDropdownOpen && (
                            <div className="absolute top-full left-0 mt-1 w-48 bg-surface border border-border rounded-md shadow-xl py-2 z-50 animate-fade-in">
                                <div className="px-4 py-2 text-xs font-bold text-muted uppercase tracking-wider">Top Cities</div>
                                {CITIES.map(c => (
                                    <div
                                        key={c}
                                        onClick={() => selectCity(c)}
                                        className={`px-4 py-2 cursor-pointer text-sm font-medium hover:bg-primary/10 hover:text-primary transition ${city === c ? 'bg-primary/5 text-primary' : 'text-text-main'}`}
                                    >
                                        {c}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Search Bar attached to location selector */}
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && searchTerm.trim()) {
                                    navigate(`/?search=${encodeURIComponent(searchTerm)}`);
                                }
                            }}
                            placeholder="Search for 'AC Repair', 'Plumber'..."
                            className="w-full pl-4 pr-12 py-3 rounded-r-md rounded-l-none border border-border bg-surface focus:ring-0 focus:border-primary transition-all h-[48px] m-0"
                        />
                        <div 
                            onClick={() => {
                                if (searchTerm.trim()) {
                                    navigate(`/?search=${encodeURIComponent(searchTerm)}`);
                                }
                            }}
                            className="absolute right-0 top-0 h-full w-12 bg-primary rounded-r-md flex items-center justify-center cursor-pointer hover:bg-primary-hover transition"
                        >
                            <Search className="w-5 h-5 text-white" />
                        </div>
                    </div>
                </div>

                {/* Right Section */}
                <div className="hidden md:flex items-center gap-6 shrink-0">
                    <Link to="/partner" className="font-semibold text-text-main hover:text-primary transition text-sm">Become a Partner</Link>
                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link to="/dashboard" className="font-bold text-sm text-primary hover:underline flex items-center gap-1 bg-primary/5 px-3 py-1.5 rounded-md">
                                <LayoutDashboard className="w-4 h-4" /> {user.role === 'admin' ? 'Admin Panel' : 'My Bookings'}
                            </Link>
                            <div className="flex items-center gap-2 font-bold text-sm bg-surface py-2 px-4 rounded-full border border-border shadow-sm">
                                <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center">{user.name.charAt(0)}</div>
                                {user.name}
                            </div>
                            <button onClick={logout} className="text-muted hover:text-red-500 transition" title="Logout">
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="flex items-center gap-2 bg-primary/10 text-primary hover:bg-primary hover:text-white px-5 py-2.5 rounded-md font-bold transition">
                            <User className="w-4 h-4" /> Login
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-text-main rounded-md hover:bg-background"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden bg-surface border-t border-border p-4 flex flex-col gap-4 shadow-xl pb-6">
                    <div className="flex items-center gap-2 bg-background p-3 rounded-md border border-border">
                        <MapPin className="w-5 h-5 text-primary shrink-0" />
                        <select
                            className="bg-transparent border-none outline-none w-full text-text-main font-semibold"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        >
                            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search services..."
                            className="w-full pl-4 pr-12 py-3 rounded-md border border-border bg-background focus:ring-2 focus:ring-primary"
                        />
                        <Search className="w-5 h-5 text-muted absolute right-4 top-1/2 -translate-y-1/2" />
                    </div>
                    <div className="w-full h-px bg-border my-2"></div>
                    <Link to="/partner" className="font-semibold px-2 py-2 text-text-main text-center hover:text-primary">Become a Partner</Link>
                    {user ? (
                        <button onClick={logout} className="w-full bg-surface border border-border text-red-500 py-3 rounded-md font-bold shadow-sm">
                            Logout
                        </button>
                    ) : (
                        <Link to="/login" className="block w-full bg-primary text-white py-3 rounded-md font-bold shadow-md text-center">
                            Login / Register
                        </Link>
                    )}
                </div>
            )}
        </nav>
    );
}
