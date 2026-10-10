/**
 * Smart Campus Automation — Database Seed Script (Fixed)
 * Run: node seed.js
 */
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const User          = require('./models/User');
const Student       = require('./models/Student');
const Event         = require('./models/Event');
const Room          = require('./models/Room');
const Vote          = require('./models/Vote');
const Complaint     = require('./models/Complaint');
const Leave         = require('./models/Leave');
const Booking       = require('./models/Booking');
const LostFoundItem = require('./models/LostFoundItem');

const MONGO_URI = 'mongodb://localhost:27017/smartcampus';

async function hashPw(pw) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(pw, salt);
}

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('✅  Connected to MongoDB');

  await Promise.all([
    User.deleteMany({}), Student.deleteMany({}),
    Event.deleteMany({}), Room.deleteMany({}),
    Vote.deleteMany({}), Complaint.deleteMany({}),
    Leave.deleteMany({}), Booking.deleteMany({}),
    LostFoundItem.deleteMany({}),
  ]);
  console.log('🗑️   Cleared existing data');

  // ── Users ────────────────────────────────────────────────
  const users = await User.insertMany([
    { name: 'Dr. Admin Kumar',      email: 'admin@smartcampus.edu',           password: await hashPw('Admin@123'),   role: 'admin' },
    { name: 'Prof. Ananya Sharma',  email: 'ananya.sharma@smartcampus.edu',   password: await hashPw('Faculty@123'), role: 'faculty' },
    { name: 'Prof. Rajan Mehta',    email: 'rajan.mehta@smartcampus.edu',     password: await hashPw('Faculty@123'), role: 'faculty' },
    { name: 'Arjun Patel',          email: 'arjun.patel@student.edu',         password: await hashPw('Student@123'), role: 'student' },
    { name: 'Priya Nair',           email: 'priya.nair@student.edu',          password: await hashPw('Student@123'), role: 'student' },
    { name: 'Rohan Das',            email: 'rohan.das@student.edu',           password: await hashPw('Student@123'), role: 'student' },
  ]);
  const [admin, faculty1, faculty2, student1, student2, student3] = users;
  console.log('👥  Users seeded');

  // ── Students ─────────────────────────────────────────────
  const students = await Student.insertMany([
    { name: student1.name, rollNo: 'CS2021001', email: student1.email, department: 'Computer Science',       year: 3, phone: '9876543210', address: '12 MG Road, Bangalore' },
    { name: student2.name, rollNo: 'EE2022045', email: student2.email, department: 'Electrical Engineering', year: 2, phone: '9123456789', address: '56 Park Street, Mumbai' },
    { name: student3.name, rollNo: 'ME2023012', email: student3.email, department: 'Mechanical Engineering', year: 1, phone: '9988776655', address: '78 Anna Nagar, Chennai' },
  ]);
  console.log('🎓  Students seeded');

  // ── Events ───────────────────────────────────────────────
  // Schema: title(req), description(req), date(Date req), location(req), organizer(req), capacity, registeredStudents
  await Event.insertMany([
    { title: 'Tech Symposium 2026',         description: 'Annual inter-college technology symposium with hackathon and paper presentations.',  date: new Date('2026-06-15'), location: 'Main Auditorium',    organizer: faculty1.name, capacity: 200, registeredStudents: [students[0]._id, students[1]._id] },
    { title: 'Cultural Fest — Rang De',     description: 'Annual cultural extravaganza with music, dance, drama and art competitions.',          date: new Date('2026-07-10'), location: 'Open Air Theatre',    organizer: admin.name,    capacity: 500, registeredStudents: [students[0]._id, students[1]._id, students[2]._id] },
    { title: 'Alumni Meet 2026',            description: 'Annual alumni networking meet with guest lectures from industry leaders.',             date: new Date('2026-08-20'), location: 'Conference Hall A', organizer: admin.name,    capacity: 150, registeredStudents: [] },
    { title: 'Workshop: AI & ML Basics',    description: 'Two-day hands-on workshop covering machine learning fundamentals and Python.',          date: new Date('2026-05-25'), location: 'CS Lab 1',           organizer: faculty2.name, capacity: 40,  registeredStudents: [students[2]._id] },
  ]);
  console.log('📅  Events seeded');

  // ── Rooms ────────────────────────────────────────────────
  // Schema: roomName(req), location(req), capacity(req), amenities[]
  const rooms = await Room.insertMany([
    { roomName: 'Seminar Hall A',      location: 'Block A, Ground Floor', capacity: 100, amenities: ['Projector', 'AC', 'Whiteboard'] },
    { roomName: 'Conference Room B',   location: 'Block B, 1st Floor',    capacity: 20,  amenities: ['TV Screen', 'AC', 'Video Conf'] },
    { roomName: 'CS Lab 1',            location: 'Block C, 2nd Floor',    capacity: 40,  amenities: ['Computers', 'Projector', 'AC'] },
    { roomName: 'Library Study Room',  location: 'Library Ground Floor',  capacity: 10,  amenities: ['Whiteboard', 'Quiet Zone'] },
    { roomName: 'Sports Complex Hall', location: 'Sports Block',          capacity: 200, amenities: ['Sound System', 'Stage'] },
  ]);
  console.log('🏫  Rooms seeded');

  // ── Bookings ─────────────────────────────────────────────
  // Schema: roomId(req), userId→Student(req), date(Date req), startTime(req), endTime(req), status enum
  await Booking.insertMany([
    { roomId: rooms[0]._id, userId: students[0]._id, date: new Date('2026-05-10'), startTime: '10:00', endTime: '12:00', status: 'Confirmed' },
    { roomId: rooms[2]._id, userId: students[1]._id, date: new Date('2026-05-12'), startTime: '14:00', endTime: '16:00', status: 'Confirmed' },
    { roomId: rooms[1]._id, userId: students[2]._id, date: new Date('2026-05-15'), startTime: '09:00', endTime: '11:00', status: 'Confirmed' },
    { roomId: rooms[3]._id, userId: students[0]._id, date: new Date('2026-05-20'), startTime: '15:00', endTime: '17:00', status: 'Cancelled' },
  ]);
  console.log('📋  Bookings seeded');

  // ── Votes ────────────────────────────────────────────────
  // Schema: title(req), description, options[{label(req), votes}], createdBy, isActive, expiresAt
  await Vote.insertMany([
    {
      title:       'Annual Sports Day — Best Date?',
      description: 'Vote for the best date to hold our Annual Sports Day this year.',
      options: [
        { label: 'Saturday, June 14', votes: 45 },
        { label: 'Sunday, June 15',   votes: 32 },
        { label: 'Saturday, June 21', votes: 18 },
      ],
      createdBy: admin._id, isActive: true, expiresAt: new Date('2026-05-31'),
    },
    {
      title:       'New Elective for Next Semester',
      description: 'Which new elective course would you most like to see added?',
      options: [
        { label: 'Blockchain Technology', votes: 60 },
        { label: 'Cybersecurity Basics',  votes: 55 },
        { label: 'UI/UX Design',          votes: 40 },
        { label: 'Cloud Computing',       votes: 75 },
      ],
      createdBy: faculty1._id, isActive: true, expiresAt: new Date('2026-06-15'),
    },
    {
      title:       'Canteen Menu Feedback',
      description: 'Rate your satisfaction with the current canteen menu options.',
      options: [
        { label: 'Very Satisfied', votes: 28 },
        { label: 'Satisfied',      votes: 42 },
        { label: 'Neutral',        votes: 15 },
        { label: 'Unsatisfied',    votes: 10 },
      ],
      createdBy: admin._id, isActive: true, expiresAt: new Date('2026-06-01'),
    },
  ]);
  console.log('🗳️   Votes/Polls seeded');

  // ── Complaints ───────────────────────────────────────────
  // Schema: userId, subject(req), description(req), category enum[food,hostel,academics,transport,other], status enum[open,in-progress,resolved,closed]
  await Complaint.insertMany([
    { userId: student1._id, subject: 'AC Not Working in CS Lab 1',          description: 'The air conditioner has been broken for 2 weeks. Very hot during classes and exams.',    category: 'academics',  status: 'open' },
    { userId: student2._id, subject: 'Hostel WiFi Very Slow After 8 PM',    description: 'Internet speed drops drastically after 8 PM in Block C, making it impossible to study.', category: 'hostel',     status: 'in-progress' },
    { userId: student3._id, subject: 'Reference Books Missing in Library',   description: 'Books recommended by faculty for end-semester exams are not available in the library.',   category: 'academics',  status: 'resolved' },
    { userId: faculty2._id, subject: 'Projector Broken in Conference Room B',description: 'The projector shuts down unexpectedly during presentations, disrupting classes.',          category: 'other',      status: 'open' },
    { userId: student1._id, subject: 'Canteen Food Quality Has Declined',    description: 'The food quality in the main canteen has noticeably declined over the past month.',       category: 'food',       status: 'open' },
    { userId: student2._id, subject: 'Bus Route 3 Often Late',              description: 'The campus bus on Route 3 is frequently 20-30 minutes late in the mornings.',             category: 'transport',  status: 'in-progress' },
  ]);
  console.log('📢  Complaints seeded');

  // ── Leaves ───────────────────────────────────────────────
  await Leave.insertMany([
    { userId: student1._id, name: student1.name, role: 'student', startDate: '2026-05-15', endDate: '2026-05-17', reason: 'Attending national-level coding competition at IIT Bombay.', status: 'Approved' },
    { userId: student2._id, name: student2.name, role: 'student', startDate: '2026-05-20', endDate: '2026-05-22', reason: 'Medical appointment and follow-up treatment.',                status: 'Pending' },
    { userId: faculty1._id, name: faculty1.name, role: 'faculty', startDate: '2026-05-28', endDate: '2026-05-30', reason: 'Attending International Conference on Distributed Systems.',  status: 'Approved' },
    { userId: student3._id, name: student3.name, role: 'student', startDate: '2026-06-01', endDate: '2026-06-03', reason: "Family function — sister's wedding.",                          status: 'Pending' },
    { userId: student1._id, name: student1.name, role: 'student', startDate: '2026-06-10', endDate: '2026-06-10', reason: 'University entrance exam as an invigilator.',                 status: 'Rejected' },
  ]);
  console.log('📝  Leaves seeded');

  // ── Lost & Found ─────────────────────────────────────────
  // Schema: itemName(req), category(req), description(req), type enum[Lost,Found](req), status enum[Open,Claimed], contactInfo(req), reportedBy(String req)
  await LostFoundItem.insertMany([
    { itemName: 'Blue Backpack',          category: 'Bags',        description: 'Navy blue Wildcraft backpack with laptop compartment. Lost near the canteen.',     type: 'Lost',  status: 'Open',   contactInfo: student2.email, reportedBy: student2.name },
    { itemName: 'Scientific Calculator',  category: 'Electronics', description: "Casio FX-991EX calculator found in Seminar Hall A after Thursday's lecture.",     type: 'Found', status: 'Open',   contactInfo: faculty1.email, reportedBy: faculty1.name },
    { itemName: 'Student ID Card',        category: 'Documents',   description: 'ID card for CS department student found near the library entrance.',               type: 'Found', status: 'Claimed',contactInfo: 'library@smartcampus.edu', reportedBy: 'Library Staff' },
    { itemName: 'Water Bottle',           category: 'Personal',    description: 'Blue Milton water bottle left in CS Lab 1 on Friday afternoon.',                  type: 'Lost',  status: 'Open',   contactInfo: student3.email, reportedBy: student3.name },
  ]);
  console.log('🔍  Lost & Found seeded');

  console.log('\n✨  DATABASE SEEDED SUCCESSFULLY!');
  console.log('\n🔐  LOGIN CREDENTIALS:');
  console.log('┌──────────┬────────────────────────────────────────┬──────────────┐');
  console.log('│ Role     │ Email                                  │ Password     │');
  console.log('├──────────┼────────────────────────────────────────┼──────────────┤');
  console.log('│ Admin    │ admin@smartcampus.edu                  │ Admin@123    │');
  console.log('│ Faculty  │ ananya.sharma@smartcampus.edu          │ Faculty@123  │');
  console.log('│ Faculty  │ rajan.mehta@smartcampus.edu            │ Faculty@123  │');
  console.log('│ Student  │ arjun.patel@student.edu                │ Student@123  │');
  console.log('│ Student  │ priya.nair@student.edu                 │ Student@123  │');
  console.log('│ Student  │ rohan.das@student.edu                  │ Student@123  │');
  console.log('└──────────┴────────────────────────────────────────┴──────────────┘\n');

  await mongoose.disconnect();
  console.log('🔌  Disconnected');
}

seed().catch(err => { console.error('❌  Seed failed:', err.message); process.exit(1); });
