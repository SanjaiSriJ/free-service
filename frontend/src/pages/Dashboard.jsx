import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../AuthContext';
import { Users, CalendarCheck, Briefcase, LayoutDashboard, Search, CheckCircle, IndianRupee } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    
    const [bookings, setBookings] = useState([]);
    const [myBookings, setMyBookings] = useState([]);
    const [users, setUsers] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // Default tab based on role
    const [activeTab, setActiveTab] = useState(user?.role === 'admin' ? 'bookings' : 'my_bookings');

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };

                if (user.role === 'admin') {
                    const [bookingsData, usersData, appsData] = await Promise.all([
                        axios.get('http://localhost:5000/api/bookings', config),
                        axios.get('http://localhost:5000/api/users', config),
                        axios.get('http://localhost:5000/api/applications', config)
                    ]);
                    setBookings(bookingsData.data);
                    setUsers(usersData.data);
                    setApplications(appsData.data);
                } else {
                    const myBookingsData = await axios.get('http://localhost:5000/api/bookings/mybookings', config);
                    setMyBookings(myBookingsData.data);
                }
                setLoading(false);
            } catch (err) {
                console.error(err);
                setError(err.response?.data?.message || 'Failed to load data from database.');
                setLoading(false);
            }
        };

        fetchData();
    }, [user, navigate]);

    const updateBookingStatus = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/bookings/${id}/status`, { status }, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            // Update local state smoothly without reload
            setBookings(bookings.map(b => b._id === id ? { ...b, status } : b));
        } catch (err) {
            alert('Failed to update booking status.');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (error) {
        return <div className="min-h-screen flex flex-col items-center justify-center text-red-500 font-bold p-4">{error}</div>;
    }

    return (
        <div className="min-h-screen bg-background py-12">
            <div className="container px-4">
                
                {/* Header Profile / Stats Section */}
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-text-main mb-2 tracking-tight flex items-center gap-3">
                        <LayoutDashboard className="text-primary w-8 h-8" />
                        {user.role === 'admin' ? 'Admin Dashboard' : 'My Account Dashboard'}
                    </h1>
                    <p className="text-muted">
                        {user.role === 'admin' ? 'Overview of all database metrics and requests.' : `Welcome back, ${user.name}. View your activity.`}
                    </p>
                </div>

                {user.role === 'admin' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        <div className="bg-surface p-6 rounded-2xl border border-border flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                                <CalendarCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-muted uppercase tracking-wider">Total Bookings</p>
                                <h3 className="text-3xl font-extrabold text-text-main">{bookings.length}</h3>
                            </div>
                        </div>
                        <div className="bg-surface p-6 rounded-2xl border border-border flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center shrink-0">
                                <Users className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-muted uppercase tracking-wider">Registered Users</p>
                                <h3 className="text-3xl font-extrabold text-text-main">{users.length}</h3>
                            </div>
                        </div>
                        <div className="bg-surface p-6 rounded-2xl border border-border flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                <IndianRupee className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-muted uppercase tracking-wider">Total Revenue</p>
                                <h3 className="text-3xl font-extrabold text-text-main">
                                    ₹{bookings.filter(b => b.status === 'Completed' || b.status === 'Confirmed').reduce((sum, b) => sum + (b.totalAmount || 0), 0)}
                                </h3>
                            </div>
                        </div>
                    </div>
                )}

                {/* Tabs & Table Section */}
                <div className="bg-surface rounded-2xl border border-border shadow-md flex flex-col md:flex-row min-h-[500px]">
                    {/* Sidebar / Tabs */}
                    <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-border bg-background/50 p-4">
                        <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 px-2">Data Categories</h4>
                        <div className="space-y-2">
                            {user.role === 'admin' ? (
                                <>
                                    <button onClick={() => setActiveTab('bookings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm transition ${activeTab === 'bookings' ? 'bg-primary text-white shadow-glow' : 'text-text-main hover:bg-surface-hover'}`}>
                                        <CalendarCheck className="w-5 h-5" /> All Bookings
                                    </button>
                                    <button onClick={() => setActiveTab('users')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm transition ${activeTab === 'users' ? 'bg-primary text-white shadow-glow' : 'text-text-main hover:bg-surface-hover'}`}>
                                        <Users className="w-5 h-5" /> Registered Users
                                    </button>
                                    <button onClick={() => setActiveTab('applications')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm transition ${activeTab === 'applications' ? 'bg-primary text-white shadow-glow' : 'text-text-main hover:bg-surface-hover'}`}>
                                        <Briefcase className="w-5 h-5" /> Job Applications
                                    </button>
                                </>
                            ) : (
                                <button onClick={() => setActiveTab('my_bookings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm transition ${activeTab === 'my_bookings' ? 'bg-primary text-white shadow-glow' : 'text-text-main hover:bg-surface-hover'}`}>
                                    <CalendarCheck className="w-5 h-5" /> My Bookings
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Data Display */}
                    <div className="flex-1 p-6 flex flex-col">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                            <h3 className="text-xl font-bold">
                                {activeTab === 'bookings' && 'All Platform Bookings'}
                                {activeTab === 'users' && 'All Registered Users'}
                                {activeTab === 'applications' && 'Partner Job Applications'}
                                {activeTab === 'my_bookings' && 'My Service History'}
                            </h3>
                            <div className="relative w-full md:w-64">
                                <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                                <input type="text" placeholder="Search..." className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-border bg-background h-[38px] m-0" />
                            </div>
                        </div>

                        {/* Responsive Table Wrapper */}
                        <div className="overflow-x-auto border border-border rounded-xl flex-1">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-background/80 text-muted uppercase tracking-wider border-b border-border">
                                        {activeTab === 'bookings' && (
                                            <>
                                                <th className="p-4 font-bold">Customer Name</th>
                                                <th className="p-4 font-bold">Service</th>
                                                <th className="p-4 font-bold">Payment</th>
                                                <th className="p-4 font-bold">Status</th>
                                                <th className="p-4 font-bold text-right">Action</th>
                                            </>
                                        )}
                                        {activeTab === 'my_bookings' && (
                                            <>
                                                <th className="p-4 font-bold">Booking ID</th>
                                                <th className="p-4 font-bold">Service Details</th>
                                                <th className="p-4 font-bold">Payment Info</th>
                                                <th className="p-4 font-bold">Appointment</th>
                                                <th className="p-4 font-bold text-right">Status</th>
                                            </>
                                        )}
                                        {activeTab === 'users' && (
                                            <><th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Role</th><th className="p-4">Joined</th></>
                                        )}
                                        {activeTab === 'applications' && (
                                            <><th className="p-4">Applicant</th><th className="p-4">Details</th><th className="p-4">Status</th><th className="p-4 text-right">Allocate Job Slot</th></>
                                        )}
                                    </tr>
                                </thead>
                                <tbody>
                                    {/* Admin Bookings Tab */}
                                    {activeTab === 'bookings' && bookings.map(b => (
                                        <tr key={b._id} className="border-b border-border hover:bg-background/30 transition">
                                            <td className="p-4 align-top">
                                                <div className="font-bold text-text-main">{b.userName}</div>
                                                <div className="text-xs text-muted mb-1">{b.userPhone}</div>
                                                <div className="text-[11px] bg-surface border border-border rounded px-1.5 py-0.5 inline-block text-muted"><span className="font-bold">Loc:</span> {b.location || 'N/A'}</div>
                                                <div className="text-[11px] text-muted truncate max-w-[150px] mt-0.5" title={b.userAddress}>{b.userAddress}</div>
                                            </td>
                                            <td className="p-4 align-top">
                                                <div className="font-semibold">{b.serviceId?.title || 'Unknown Service'}</div>
                                                <div className="text-xs text-muted mt-1">{new Date(b.appointmentDate).toLocaleString()}</div>
                                            </td>
                                            <td className="p-4 align-top">
                                                <div className="font-extrabold text-primary mb-1">₹{b.totalAmount || 0}</div>
                                                <span className="uppercase text-[10px] font-bold border border-border bg-surface text-muted rounded px-2 py-0.5">{b.paymentMethod || 'COD'}</span>
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${b.status === 'Pending' ? 'bg-orange-500/10 text-orange-500' : 'bg-green-500/10 text-green-500'}`}>{b.status}</span>
                                            </td>
                                            <td className="p-4 text-right">
                                                {b.status === 'Pending' && (
                                                    <button onClick={() => updateBookingStatus(b._id, 'Confirmed')} className="btn-primary py-1 px-3 text-xs w-full max-w-[120px]">
                                                        Accept 
                                                    </button>
                                                )}
                                                {b.status === 'Confirmed' && (
                                                    <button onClick={() => updateBookingStatus(b._id, 'Completed')} className="bg-green-500 text-white font-bold py-1 px-3 rounded text-xs w-full max-w-[120px]">
                                                        Mark Done
                                                    </button>
                                                )}
                                                {b.status === 'Completed' && (
                                                    <span className="text-green-500 font-bold text-xs"><CheckCircle className="w-4 h-4 inline" /> Completed</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}

                                    {/* Customer My Bookings Tab */}
                                    {activeTab === 'my_bookings' && myBookings.length === 0 && (
                                        <tr><td colSpan="5" className="p-8 text-center text-muted">You have no booking history.</td></tr>
                                    )}
                                    {activeTab === 'my_bookings' && myBookings.map(b => (
                                        <tr key={b._id} className="border-b border-border hover:bg-background/30 transition">
                                            <td className="p-4 font-bold text-muted">#{b._id.toString().slice(-6).toUpperCase()}</td>
                                            <td className="p-4 font-bold">{b.serviceId?.title || 'Service Details Deleted'}</td>
                                            <td className="p-4 text-xs font-bold uppercase">{b.paymentMethod}</td>
                                            <td className="p-4 text-muted">{new Date(b.appointmentDate).toLocaleString()}</td>
                                            <td className="p-4 text-right">
                                                <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${b.status === 'Pending' ? 'bg-orange-500/10 text-orange-500' : b.status === 'Confirmed' ? 'bg-primary/10 text-primary' : 'bg-green-500/10 text-green-500'}`}>
                                                    {b.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}

                                    {/* Admin Users Tab */}
                                    {activeTab === 'users' && users.map(u => (
                                        <tr key={u._id} className="border-b border-border hover:bg-background/30">
                                            <td className="p-4 font-semibold">{u.name}</td>
                                            <td className="p-4 text-muted">{u.email}</td>
                                            <td className="p-4 text-xs font-bold uppercase">{u.role}</td>
                                            <td className="p-4 text-muted">{new Date(u.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}

                                    {/* Admin Applications Tab */}
                                    {activeTab === 'applications' && applications.map(app => (
                                        <tr key={app._id} className="border-b border-border hover:bg-background/30 transition">
                                            <td className="p-4 border-b">
                                                <div className="font-semibold">{app.fullName}</div>
                                                <div className="text-xs text-muted">{app.phone}</div>
                                            </td>
                                            <td className="p-4 border-b">
                                                <div className="font-bold">{app.category}</div>
                                                <div className="text-xs text-muted">{app.experience} years &bull; {app.city}</div>
                                            </td>
                                            <td className="p-4 border-b">
                                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${app.status === 'Pending' ? 'bg-orange-500/10 text-orange-500' : 'bg-green-500/10 text-green-500'}`}>
                                                    {app.status}
                                                </span>
                                            </td>
                                            <td className="p-4 border-b text-right">
                                                {app.status === 'Pending' ? (
                                                    <div className="flex justify-end gap-2">
                                                        <select id={`slot-${app._id}`} className="flex-1 p-1 pr-8 border border-border bg-background rounded text-xs select-none appearance-none outline-none cursor-pointer hover:border-primary max-w-[100px]">
                                                            <option value="Morning (8AM)">Morning</option>
                                                            <option value="Evening (5PM)">Evening</option>
                                                        </select>
                                                        <button onClick={async () => {
                                                            const slot = document.getElementById(`slot-${app._id}`).value;
                                                            await axios.put(`http://localhost:5000/api/applications/${app._id}/allocate`, { slot }, { headers: { Authorization: `Bearer ${user.token}` } });
                                                            window.location.reload();
                                                        }} className="btn-primary py-1 px-3 text-xs w-[70px]">Assgn</button>
                                                    </div>
                                                ) : (
                                                    <span className="text-xs font-bold text-green-600 block bg-green-50 rounded-full px-2 py-1 text-center border border-green-200 shadow-sm float-right">
                                                        Slot: {app.allocatedSlot}
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
