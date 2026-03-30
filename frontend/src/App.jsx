import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Booking from './pages/Booking';
import Partner from './pages/Partner';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import { AuthProvider, useAuth } from './AuthContext';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return null; // Wait for auth to load
    if (!user) return <Navigate to="/login" replace />;
    return children;
};

// Layout component to use auth context downstream
const AppLayout = () => {
    const { user, loading } = useAuth();

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
            {user && <Navbar />}
            <main className="flex-grow flex flex-col">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    
                    {/* Protected Routes */}
                    <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                    <Route path="/book/:serviceId" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
                    <Route path="/partner" element={<ProtectedRoute><Partner /></ProtectedRoute>} />
                    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                    <Route path="/admin" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </main>
            {user && (
                <footer className="mt-auto py-6 text-center text-gray-500 text-sm bg-white border-t border-gray-200">
                    <div className="container">
                        <p>&copy; {new Date().getFullYear()} Premium Services. All rights reserved.</p>
                    </div>
                </footer>
            )}
        </div>
    );
};

function App() {
    return (
        <AuthProvider>
            <AppLayout />
        </AuthProvider>
    );
}

export default App;
