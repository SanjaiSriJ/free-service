const mongoose = require('mongoose');
const Service = require('./models/Service');
const User = require('./models/User');
const Booking = require('./models/Booking');

const initialServices = [
    {
        title: 'Air Conditioner',
        description: 'Expert AC repair, servicing, and installation at your doorstep.',
        category: 'Air Conditioner',
        price: 999,
        imageIcon: '❄️'
    },
    {
        title: 'Beauty Salon at Home',
        description: 'Professional beauty services including waxing, facials, and manicure.',
        category: 'Beauty Salon',
        price: 1499,
        imageIcon: '💄'
    },
    {
        title: 'Refrigerator',
        description: 'Fix cooling issues, gas leaks, and door seals for all major brands.',
        category: 'Refrigerator',
        price: 1200,
        imageIcon: '🧊'
    },
    {
        title: 'Plumber',
        description: 'Fast and reliable plumbing services for leaks and installations.',
        category: 'Plumbing',
        price: 499,
        imageIcon: '🔧'
    },
    {
        title: 'Electrician',
        description: 'Expert electrical services from wiring to appliance repair.',
        category: 'Electrical',
        price: 399,
        imageIcon: '⚡'
    },
    {
        title: 'Geyser',
        description: 'Electric and Gas geyser heating issues, power issues, and installation.',
        category: 'Geyser',
        price: 699,
        imageIcon: '♨️'
    },
    {
        title: 'Home Cleaning',
        description: 'Deep cleaning for the kitchen, bathroom, sofa, and full home.',
        category: 'Cleaning',
        price: 2499,
        imageIcon: '🧹'
    },
    {
        title: 'Washing Machine',
        description: 'Repair and servicing for top-load and front-load washing machines.',
        category: 'Washing Machine',
        price: 899,
        imageIcon: '🧺'
    },
    {
        title: 'Water Purifier',
        description: 'RO repair, filter change, and installation services.',
        category: 'Water Purifier',
        price: 599,
        imageIcon: '💧'
    }
];

const runSeed = async () => {
    try {
        console.log('--- Starting Auto-Seeder ---');
        await Service.deleteMany({});
        await User.deleteMany({});
        await Booking.deleteMany({});

        const createdServices = await Service.insertMany(initialServices);
        console.log('[1/3] Services catalog seeded');

        const adminUser = await User.create({
            name: 'System Admin',
            email: 'admin@gmail.com',
            password: 'password123',
            role: 'admin'
        });

        const customerUser = await User.create({
            name: 'John Doe',
            email: 'customer@gmail.com',
            password: 'password123',
            role: 'customer'
        });
        console.log('[2/3] Admin & Customer accounts seeded');

        const mockBookings = [
            {
                userId: customerUser._id,
                serviceId: createdServices[0]._id,
                userName: 'John Doe',
                userPhone: '9876543210',
                location: 'Nagpur',
                userAddress: '123 Tech Street, Nagpur',
                appointmentDate: new Date(Date.now() + 86400000),
                status: 'Pending'
            },
            {
                userId: customerUser._id,
                serviceId: createdServices[3]._id,
                userName: 'Sarah Smith',
                userPhone: '5554443333',
                location: 'Mumbai',
                userAddress: '45 Lake View, Mumbai',
                appointmentDate: new Date(Date.now() - 86400000),
                status: 'Completed'
            }
        ];
        await Booking.insertMany(mockBookings);
        console.log('[3/3] Mock Bookings seeded');
        console.log('--- Auto-Seeding Complete ---');
    } catch (err) {
        console.error('Error seeding database:', err);
    }
};

module.exports = runSeed;
