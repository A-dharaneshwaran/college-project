const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Department = require('./models/Department');
const Notice = require('./models/Notice');

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/academic_management');
        console.log('✅ Connected to MongoDB for seeding');

        // Clear existing data
        await User.deleteMany({});
        await Department.deleteMany({});
        await Notice.deleteMany({});

        console.log('🧹 Cleared existing data');

        // Create Departments
        const departments = await Department.insertMany([
            { name: 'Computer Science & Engineering', code: 'CSE', description: 'Study of computers and computational systems.' },
            { name: 'Electronics & Communication', code: 'ECE', description: 'Electronic devices, circuits, and communication equipment.' },
            { name: 'Mechanical Engineering', code: 'ME', description: 'Design, construction, and use of machines.' },
        ]);

        console.log(`📚 Created ${departments.length} departments`);

        // Create Users
        const users = [
            {
                name: 'Admin User',
                email: 'admin@aurora.edu.in',
                password: 'password123',
                role: 'admin'
            },
            {
                name: 'John Faculty',
                email: 'faculty@aurora.edu.in',
                password: 'password123',
                role: 'faculty',
                department: departments[0]._id
            },
            {
                name: 'Rahul Student',
                email: 'student@aurora.edu.in',
                password: 'password123',
                role: 'student',
                department: departments[0]._id
            }
        ];

        for (const user of users) {
            const newUser = new User(user);
            await newUser.save(); // This triggers the pre-save hook for password hashing
        }

        console.log(`👥 Created ${users.length} users (Admin, Faculty, Student)`);
        console.log('🔑 Password for all users is: password123');

        // Create Notices
        await Notice.insertMany([
            { title: 'Semester Exams Schedule', content: 'Final exams start from May 15th.', category: 'exam', isImportant: true },
            { title: 'Holiday Announcement', content: 'College will remain closed on Friday.', category: 'holiday' },
            { title: 'Campus Recruitment Drive', content: 'Google visiting campus next week.', category: 'placement', isImportant: true }
        ]);

        console.log('📢 Created sample notices');

        process.exit();
    } catch (error) {
        console.error('❌ Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
