import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    Zap, Snowflake, Droplets, Fan, Briefcase, Scissors, Waves, ShieldCheck, ThumbsUp, Clock, CheckCircle, Smartphone
} from 'lucide-react';

// Extensive icon mapping based on categories
const icons = {
    'Air Conditioner': <Snowflake className="w-10 h-10 text-blue-500" />,
    'Beauty Salon': <Scissors className="w-10 h-10 text-pink-500" />,
    'Refrigerator': <Snowflake className="w-10 h-10 text-indigo-400" />,
    'Plumbing': <Droplets className="w-10 h-10 text-teal-500" />,
    'Electrical': <Zap className="w-10 h-10 text-yellow-500" />,
    'Geyser': <Waves className="w-10 h-10 text-orange-500" />,
    'Cleaning': <Briefcase className="w-10 h-10 text-green-500" />,
    'Washing Machine': <CheckCircle className="w-10 h-10 text-purple-500" />,
    'Water Purifier': <Droplets className="w-10 h-10 text-cyan-500" />
};

const serviceImages = {
    'Air Conditioner': '/images/ac_repair.png',
    'Plumbing': '/images/plumber.png',
    'Beauty Salon': '/images/beauty_salon.png',
    'Cleaning': '/images/cleaning.png',
    'Refrigerator': '/images/refrigerator.png',
    'Electrical': '/images/electrical.png',
    'Geyser': '/images/geyser.png',
    'Washing Machine': '/images/washing_machine.png'
};

export default function Home() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();

    const searchQuery = new URLSearchParams(location.search).get('search') || '';

    useEffect(() => {
        axios.get('http://localhost:5000/api/services')
            .then(res => {
                setServices(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error('API Error:', err);
                // Fallback robust data
                setServices([
                    { _id: '1', title: 'Air Conditioner', category: 'Air Conditioner', price: 999 },
                    { _id: '2', title: 'Beauty Salon at Home', category: 'Beauty Salon', price: 1499 },
                    { _id: '3', title: 'Refrigerator', category: 'Refrigerator', price: 1200 },
                    { _id: '4', title: 'Plumber', category: 'Plumbing', price: 499 },
                    { _id: '5', title: 'Electrician', category: 'Electrical', price: 399 },
                    { _id: '6', title: 'Geyser', category: 'Geyser', price: 699 },
                    { _id: '7', title: 'Home Cleaning', category: 'Cleaning', price: 2499 },
                    { _id: '8', title: 'Washing Machine', category: 'Washing Machine', price: 899 },
                    { _id: '9', title: 'Water Purifier', category: 'Water Purifier', price: 599 }
                ]);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="container py-20 text-center text-xl text-muted">Loading Services...</div>;

    const filteredServices = services.filter(service => 
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        service.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="animate-fade-in">
            {/* Hero Banner Section */}
            <section className="bg-transparent relative overflow-hidden flex items-center min-h-[500px] border-b border-border/50">
                {/* Glowing Orbs for Dark Mode Glassmorphism */}
                <div className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-primary/20 blur-[120px] rounded-full pointer-events-none animate-pulse"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-96 h-96 bg-secondary/20 blur-[120px] rounded-full pointer-events-none animate-pulse" style={{ animationDelay: '2s' }}></div>
                
                <div className="absolute inset-0 opacity-5 flex text-[250px] text-primary rotate-12 justify-center items-center pointer-events-none gap-8">
                    <Snowflake /><Briefcase /><Zap />
                </div>

                <div className="container relative z-10 py-16">
                    <div className="max-w-3xl">
                        <div className="inline-block bg-secondary/10 text-secondary font-bold px-4 py-2 rounded-full mb-6">
                            Empowering Careers, Serving Communities
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                            Your Skills. <br /><span className="text-primary text-gradient">Your Income.</span>
                        </h1>
                        <p className="text-xl text-muted mb-10 font-medium">
                            Whether you need trusted home services or looking to turn your skills into a reliable job, we are here for you. Join our mission to end unemployment.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/partner" className="btn-secondary text-lg">
                                <Briefcase className="w-5 h-5" /> Get a Job Now
                            </Link>
                            <a href="#book-services" className="btn-primary text-lg">
                                Book a Service
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Categories Grid */}
            <section id="book-services" className="container py-24">
                <div className="text-center mb-14">
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-4">{searchQuery ? `Search Results for "${searchQuery}"` : "Book Trusted Services"}</h2>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
                </div>

                {filteredServices.length === 0 ? (
                    <div className="text-center py-12 text-muted">No services found. Try searching for something else.</div>
                ) : (
                    <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {filteredServices.map(service => (
                            <div
                                key={service._id}
                                onClick={() => navigate(`/book/${service._id}`, { state: { serviceData: service } })}
                                className="bg-surface border border-border rounded-2xl flex flex-col overflow-hidden text-center transition hover-lift hover:border-primary group cursor-pointer shadow-sm"
                            >
                                <div className="w-full h-56 bg-background flex items-center justify-center relative border-b border-border">
                                    {serviceImages[service.category] ? (
                                        <img src={serviceImages[service.category]} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                                    ) : (
                                        <div className="w-20 h-20 rounded-full bg-surface border border-border shadow-sm flex items-center justify-center group-hover:shadow-md group-hover:scale-110 transition duration-300">
                                            {icons[service.category] || <Zap className="w-8 h-8 text-primary" />}
                                        </div>
                                    )}
                                </div>
                                <div className="p-6 flex flex-col items-center flex-grow">
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition">{service.title}</h3>
                                    <p className="text-muted text-sm mb-4 line-clamp-2">{service.description}</p>
                                    <div className="mt-auto w-full pt-4">
                                        <button className="btn-secondary w-full text-base py-3 pointer-events-none">
                                            View Details &bull; <span className="text-primary font-bold">₹{service.price}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* How it Works Section */}
            <section className="bg-surface py-24 border-y border-border">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">How ServiceOnWheel Works</h2>
                        <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative">
                        <div className="hidden md:block absolute top-[50px] w-[60%] left-[20%] border-t-2 border-dashed border-border z-0"></div>

                        <div className="relative z-10 bg-surface/50 backdrop-blur-sm p-6 rounded-2xl border border-transparent hover:border-border transition">
                            <div className="w-20 h-20 bg-background rounded-full border border-primary/30 shadow-glow flex items-center justify-center mx-auto mb-6 text-primary">
                                <Smartphone className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">1. Book Online</h3>
                            <p className="text-muted">Choose your service and book a convenient slot directly via app or website.</p>
                        </div>

                        <div className="relative z-10 bg-surface/50 backdrop-blur-sm p-6 rounded-2xl border border-transparent hover:border-border transition">
                            <div className="w-20 h-20 bg-background rounded-full border border-secondary/30 shadow-lg flex items-center justify-center mx-auto mb-6 text-secondary">
                                <CheckCircle className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">2. We Arrange The Expert</h3>
                            <p className="text-muted">A verified background-checked professional arrives at your location.</p>
                        </div>

                        <div className="relative z-10 bg-surface/50 backdrop-blur-sm p-6 rounded-2xl border border-transparent hover:border-border transition">
                            <div className="w-20 h-20 bg-background rounded-full border border-primary/30 shadow-glow flex items-center justify-center mx-auto mb-6 text-primary">
                                <ThumbsUp className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">3. Job Done</h3>
                            <p className="text-muted">Pay securely after completion. Rate the professional based on your experience.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="container py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission: End Unemployment</h2>
                        <p className="text-muted text-lg mb-10 leading-relaxed">We aim to create thousands of independent job opportunities for skilled individuals while providing customers with reliable services.</p>

                        <ul className="space-y-8">
                            <li className="flex items-start gap-5">
                                <div className="bg-secondary/10 p-3 rounded-lg text-secondary shine-effect">
                                    <ShieldCheck className="w-8 h-8 shrink-0" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-xl mb-1">Verified Professionals</h4>
                                    <p className="text-muted mt-1">All our technicians undergo rigorous identity and background checks.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-5">
                                <div className="bg-primary/10 p-3 rounded-lg text-primary">
                                    <Clock className="w-8 h-8 shrink-0" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-xl mb-1">On Time Delivery</h4>
                                    <p className="text-muted mt-1">We respect your time and ensure professionals arrive within the time slot.</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-surface border border-border rounded-[2rem] p-10 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-primary opacity-20 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 bg-secondary opacity-15 rounded-full blur-3xl"></div>
                        <h3 className="text-2xl font-bold mb-8 relative z-10 flex items-center gap-3">
                            What Customers Say <ThumbsUp className="w-6 h-6 text-secondary" />
                        </h3>

                        <div className="space-y-6 relative z-10">
                            <div className="bg-background/80 backdrop-blur-md p-6 rounded-2xl border border-border/50 shadow-sm hover:-translate-y-1 transition duration-300">
                                <p className="italic text-muted mb-4 text-lg">"Excellent AC servicing at a very reasonable price. The technician was polite and professional."</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center font-bold text-primary">R</div>
                                    <div>
                                        <div className="font-bold">Rahul Desai</div>
                                        <div className="text-xs text-muted">Nagpur</div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-background/80 backdrop-blur-md p-6 rounded-2xl border border-border/50 shadow-sm hover:-translate-y-1 transition duration-300">
                                <p className="italic text-muted mb-4 text-lg">"Booked a plumber for an emergency leak and they arrived in 30 minutes! Highly recommended."</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center font-bold text-secondary">P</div>
                                    <div>
                                        <div className="font-bold">Priya Sharma</div>
                                        <div className="text-xs text-muted">Pune</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
