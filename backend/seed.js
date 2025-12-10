const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./src/models/User');
const Employee = require('./src/models/Employee');
const Department = require('./src/models/Department');
const Leave = require('./src/models/Leave');
const Attendance = require('./src/models/Attendance');

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://nitya:nitya@cluster0.5zrie.mongodb.net/hr-management?retryWrites=true&w=majority';

const seedData = async () => {
  try {
    // Connect to MongoDB
    console.log('🔌 Connecting to MongoDB Atlas...');
    console.log(`📍 Connection String: ${MONGODB_URI.replace(/:[^:@]+@/, ':****@')}`); // Hide password
    
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    const db = mongoose.connection.db;
    const dbName = db.databaseName;
    console.log('✅ Connected to MongoDB Atlas');
    console.log(`📊 Database Name: ${dbName}`);

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Employee.deleteMany({});
    await Department.deleteMany({});
    await Leave.deleteMany({});
    await Attendance.deleteMany({});
    console.log('✅ Existing data cleared');

    // Create Departments
    console.log('📁 Creating departments...');
    const departments = await Department.insertMany([
      {
        name: 'Human Resources',
        description: 'Manages employee relations, recruitment, and HR policies',
        location: 'Building A, Floor 2',
        budget: 500000,
        isActive: true,
      },
      {
        name: 'Engineering',
        description: 'Software development and technical operations',
        location: 'Building B, Floor 3',
        budget: 2000000,
        isActive: true,
      },
      {
        name: 'Sales',
        description: 'Sales and customer relations',
        location: 'Building A, Floor 1',
        budget: 800000,
        isActive: true,
      },
      {
        name: 'Marketing',
        description: 'Marketing campaigns and brand management',
        location: 'Building A, Floor 2',
        budget: 600000,
        isActive: true,
      },
      {
        name: 'Finance',
        description: 'Financial planning and accounting',
        location: 'Building C, Floor 1',
        budget: 400000,
        isActive: true,
      },
    ]);
    console.log(`✅ Created ${departments.length} departments`);

    // Create Employees
    console.log('👥 Creating employees...');
    const employees = await Employee.insertMany([
      // HR Department
      {
        employeeId: 'EMP001',
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah.johnson@company.com',
        phone: '+1-555-0101',
        dateOfBirth: new Date('1985-05-15'),
        address: {
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA',
        },
        department: departments[0]._id, // HR
        position: 'HR Director',
        salary: 95000,
        hireDate: new Date('2020-01-15'),
        employmentType: 'full-time',
        status: 'active',
        emergencyContact: {
          name: 'John Johnson',
          relationship: 'Spouse',
          phone: '+1-555-0102',
        },
      },
      {
        employeeId: 'EMP002',
        firstName: 'Michael',
        lastName: 'Chen',
        email: 'michael.chen@company.com',
        phone: '+1-555-0201',
        dateOfBirth: new Date('1990-08-22'),
        address: {
          street: '456 Oak Ave',
          city: 'New York',
          state: 'NY',
          zipCode: '10002',
          country: 'USA',
        },
        department: departments[0]._id, // HR
        position: 'HR Manager',
        salary: 75000,
        hireDate: new Date('2021-03-10'),
        employmentType: 'full-time',
        status: 'active',
        manager: null, // Will set after creation
        emergencyContact: {
          name: 'Lisa Chen',
          relationship: 'Sister',
          phone: '+1-555-0202',
        },
      },
      // Engineering Department
      {
        employeeId: 'EMP003',
        firstName: 'David',
        lastName: 'Williams',
        email: 'david.williams@company.com',
        phone: '+1-555-0301',
        dateOfBirth: new Date('1988-03-10'),
        address: {
          street: '789 Pine Rd',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94102',
          country: 'USA',
        },
        department: departments[1]._id, // Engineering
        position: 'Engineering Manager',
        salary: 120000,
        hireDate: new Date('2019-06-01'),
        employmentType: 'full-time',
        status: 'active',
        emergencyContact: {
          name: 'Emily Williams',
          relationship: 'Wife',
          phone: '+1-555-0302',
        },
      },
      {
        employeeId: 'EMP004',
        firstName: 'Emily',
        lastName: 'Rodriguez',
        email: 'emily.rodriguez@company.com',
        phone: '+1-555-0401',
        dateOfBirth: new Date('1992-11-05'),
        address: {
          street: '321 Elm St',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94103',
          country: 'USA',
        },
        department: departments[1]._id, // Engineering
        position: 'Senior Software Engineer',
        salary: 110000,
        hireDate: new Date('2020-08-15'),
        employmentType: 'full-time',
        status: 'active',
        manager: null, // Will set after creation
        emergencyContact: {
          name: 'Carlos Rodriguez',
          relationship: 'Brother',
          phone: '+1-555-0402',
        },
      },
      {
        employeeId: 'EMP005',
        firstName: 'James',
        lastName: 'Anderson',
        email: 'james.anderson@company.com',
        phone: '+1-555-0501',
        dateOfBirth: new Date('1995-07-20'),
        address: {
          street: '654 Maple Dr',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94104',
          country: 'USA',
        },
        department: departments[1]._id, // Engineering
        position: 'Software Engineer',
        salary: 85000,
        hireDate: new Date('2022-01-10'),
        employmentType: 'full-time',
        status: 'active',
        manager: null, // Will set after creation
        emergencyContact: {
          name: 'Mary Anderson',
          relationship: 'Mother',
          phone: '+1-555-0502',
        },
      },
      // Sales Department
      {
        employeeId: 'EMP006',
        firstName: 'Jessica',
        lastName: 'Martinez',
        email: 'jessica.martinez@company.com',
        phone: '+1-555-0601',
        dateOfBirth: new Date('1987-09-12'),
        address: {
          street: '987 Cedar Ln',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90001',
          country: 'USA',
        },
        department: departments[2]._id, // Sales
        position: 'Sales Manager',
        salary: 90000,
        hireDate: new Date('2020-02-20'),
        employmentType: 'full-time',
        status: 'active',
        emergencyContact: {
          name: 'Robert Martinez',
          relationship: 'Husband',
          phone: '+1-555-0602',
        },
      },
      {
        employeeId: 'EMP007',
        firstName: 'Robert',
        lastName: 'Taylor',
        email: 'robert.taylor@company.com',
        phone: '+1-555-0701',
        dateOfBirth: new Date('1993-04-18'),
        address: {
          street: '147 Birch Way',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90002',
          country: 'USA',
        },
        department: departments[2]._id, // Sales
        position: 'Sales Representative',
        salary: 60000,
        hireDate: new Date('2021-05-05'),
        employmentType: 'full-time',
        status: 'active',
        manager: null, // Will set after creation
        emergencyContact: {
          name: 'Susan Taylor',
          relationship: 'Wife',
          phone: '+1-555-0702',
        },
      },
      // Marketing Department
      {
        employeeId: 'EMP008',
        firstName: 'Amanda',
        lastName: 'Brown',
        email: 'amanda.brown@company.com',
        phone: '+1-555-0801',
        dateOfBirth: new Date('1991-12-25'),
        address: {
          street: '258 Spruce St',
          city: 'Chicago',
          state: 'IL',
          zipCode: '60601',
          country: 'USA',
        },
        department: departments[3]._id, // Marketing
        position: 'Marketing Manager',
        salary: 88000,
        hireDate: new Date('2020-09-01'),
        employmentType: 'full-time',
        status: 'active',
        emergencyContact: {
          name: 'Thomas Brown',
          relationship: 'Father',
          phone: '+1-555-0802',
        },
      },
      // Finance Department
      {
        employeeId: 'EMP009',
        firstName: 'Christopher',
        lastName: 'Davis',
        email: 'christopher.davis@company.com',
        phone: '+1-555-0901',
        dateOfBirth: new Date('1986-06-30'),
        address: {
          street: '369 Willow Ave',
          city: 'Boston',
          state: 'MA',
          zipCode: '02101',
          country: 'USA',
        },
        department: departments[4]._id, // Finance
        position: 'Finance Manager',
        salary: 92000,
        hireDate: new Date('2019-11-15'),
        employmentType: 'full-time',
        status: 'active',
        emergencyContact: {
          name: 'Jennifer Davis',
          relationship: 'Wife',
          phone: '+1-555-0902',
        },
      },
    ]);

    // Set managers
    employees[1].manager = employees[0]._id; // Michael Chen reports to Sarah Johnson
    await employees[1].save();
    
    employees[3].manager = employees[2]._id; // Emily Rodriguez reports to David Williams
    await employees[3].save();
    
    employees[4].manager = employees[2]._id; // James Anderson reports to David Williams
    await employees[4].save();
    
    employees[6].manager = employees[5]._id; // Robert Taylor reports to Jessica Martinez
    await employees[6].save();

    // Update department managers
    departments[0].manager = employees[0]._id; // HR - Sarah Johnson
    await departments[0].save();
    
    departments[1].manager = employees[2]._id; // Engineering - David Williams
    await departments[1].save();
    
    departments[2].manager = employees[5]._id; // Sales - Jessica Martinez
    await departments[2].save();
    
    departments[3].manager = employees[7]._id; // Marketing - Amanda Brown
    await departments[3].save();
    
    departments[4].manager = employees[8]._id; // Finance - Christopher Davis
    await departments[4].save();

    console.log(`✅ Created ${employees.length} employees`);

    // Create Users
    console.log('👤 Creating users...');
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const users = await User.insertMany([
      {
        email: 'admin@company.com',
        password: hashedPassword,
        role: 'admin',
        employeeId: null,
        isActive: true,
      },
      {
        email: 'sarah.johnson@company.com',
        password: hashedPassword,
        role: 'hr',
        employeeId: employees[0]._id,
        isActive: true,
      },
      {
        email: 'michael.chen@company.com',
        password: hashedPassword,
        role: 'hr',
        employeeId: employees[1]._id,
        isActive: true,
      },
      {
        email: 'david.williams@company.com',
        password: hashedPassword,
        role: 'manager',
        employeeId: employees[2]._id,
        isActive: true,
      },
      {
        email: 'emily.rodriguez@company.com',
        password: hashedPassword,
        role: 'employee',
        employeeId: employees[3]._id,
        isActive: true,
      },
      {
        email: 'james.anderson@company.com',
        password: hashedPassword,
        role: 'employee',
        employeeId: employees[4]._id,
        isActive: true,
      },
      {
        email: 'jessica.martinez@company.com',
        password: hashedPassword,
        role: 'manager',
        employeeId: employees[5]._id,
        isActive: true,
      },
      {
        email: 'robert.taylor@company.com',
        password: hashedPassword,
        role: 'employee',
        employeeId: employees[6]._id,
        isActive: true,
      },
      {
        email: 'amanda.brown@company.com',
        password: hashedPassword,
        role: 'manager',
        employeeId: employees[7]._id,
        isActive: true,
      },
      {
        email: 'christopher.davis@company.com',
        password: hashedPassword,
        role: 'manager',
        employeeId: employees[8]._id,
        isActive: true,
      },
    ]);
    console.log(`✅ Created ${users.length} users`);

    // Create Leave Requests
    console.log('🏖️  Creating leave requests...');
    const today = new Date();
    const leaves = await Leave.insertMany([
      {
        employee: employees[3]._id, // Emily Rodriguez
        leaveType: 'vacation',
        startDate: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        endDate: new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        days: 5,
        reason: 'Family vacation',
        status: 'pending',
      },
      {
        employee: employees[4]._id, // James Anderson
        leaveType: 'sick',
        startDate: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        endDate: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        days: 2,
        reason: 'Flu',
        status: 'approved',
        approvedBy: employees[2]._id, // David Williams
        approvedAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        employee: employees[6]._id, // Robert Taylor
        leaveType: 'personal',
        startDate: new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        endDate: new Date(today.getTime() + 32 * 24 * 60 * 60 * 1000), // 32 days from now
        days: 3,
        reason: 'Personal matters',
        status: 'pending',
      },
      {
        employee: employees[3]._id, // Emily Rodriguez
        leaveType: 'vacation',
        startDate: new Date(today.getTime() - 60 * 24 * 60 * 60 * 1000), // 60 days ago
        endDate: new Date(today.getTime() - 54 * 24 * 60 * 60 * 1000), // 54 days ago
        days: 5,
        reason: 'Summer vacation',
        status: 'approved',
        approvedBy: employees[2]._id, // David Williams
        approvedAt: new Date(today.getTime() - 70 * 24 * 60 * 60 * 1000),
      },
    ]);
    console.log(`✅ Created ${leaves.length} leave requests`);

    // Create Attendance Records
    console.log('⏰ Creating attendance records...');
    const attendanceRecords = [];
    
    // Create attendance for the last 30 days for each employee
    for (let i = 0; i < employees.length; i++) {
      const employee = employees[i];
      for (let day = 0; day < 30; day++) {
        const date = new Date(today);
        date.setDate(date.getDate() - day);
        
        // Skip weekends (Saturday = 6, Sunday = 0)
        if (date.getDay() === 0 || date.getDay() === 6) {
          continue;
        }

        // Random attendance status
        const statuses = ['present', 'present', 'present', 'present', 'late', 'absent'];
        const status = statuses[Math.floor(Math.random() * statuses.length)];

        let checkIn, checkOut, hoursWorked;
        if (status === 'present' || status === 'late') {
          // Random check-in between 8:00 AM and 10:00 AM
          checkIn = new Date(date);
          checkIn.setHours(8 + Math.floor(Math.random() * 2), Math.floor(Math.random() * 60), 0);
          
          // Random check-out between 5:00 PM and 7:00 PM
          checkOut = new Date(date);
          checkOut.setHours(17 + Math.floor(Math.random() * 2), Math.floor(Math.random() * 60), 0);
          
          hoursWorked = ((checkOut - checkIn) / (1000 * 60 * 60)).toFixed(2);
        } else {
          checkIn = null;
          checkOut = null;
          hoursWorked = 0;
        }

        attendanceRecords.push({
          employee: employee._id,
          date: date,
          checkIn: checkIn,
          checkOut: checkOut,
          hoursWorked: parseFloat(hoursWorked),
          status: status,
          notes: status === 'late' ? 'Traffic delay' : status === 'absent' ? 'Sick leave' : null,
        });
      }
    }

    // Insert attendance records (handle unique index)
    let attendanceCount = 0;
    for (const record of attendanceRecords) {
      try {
        await Attendance.create(record);
        attendanceCount++;
      } catch (error) {
        // Skip duplicates (unique index on employee + date)
        if (error.code !== 11000) {
          console.error('Error creating attendance:', error.message);
        }
      }
    }
    console.log(`✅ Created ${attendanceCount} attendance records`);

    // Verify data was inserted
    console.log('\n🔍 Verifying data insertion...');
    const deptCount = await Department.countDocuments();
    const empCount = await Employee.countDocuments();
    const userCount = await User.countDocuments();
    const leaveCount = await Leave.countDocuments();
    const totalAttendanceCount = await Attendance.countDocuments();
    
    console.log('\n🎉 Sample data seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - ${departments.length} Departments (${deptCount} in database)`);
    console.log(`   - ${employees.length} Employees (${empCount} in database)`);
    console.log(`   - ${users.length} Users (${userCount} in database)`);
    console.log(`   - ${leaves.length} Leave Requests (${leaveCount} in database)`);
    console.log(`   - ${totalAttendanceCount} Attendance Records`);
    console.log(`\n📁 Database: ${dbName}`);
    console.log(`📍 Collections: departments, employees, users, leaves, attendances`);
    console.log('\n🔑 Default Password for all users: password123');
    console.log('\n👤 Test Accounts:');
    console.log('   Admin: admin@company.com');
    console.log('   HR: sarah.johnson@company.com');
    console.log('   Manager: david.williams@company.com');
    console.log('   Employee: emily.rodriguez@company.com');
    console.log('\n💡 To view data in MongoDB Atlas:');
    console.log(`   1. Go to MongoDB Atlas Dashboard`);
    console.log(`   2. Click on "Browse Collections"`);
    console.log(`   3. Select database: ${dbName}`);
    console.log(`   4. You should see: departments, employees, users, leaves, attendances`);

    await mongoose.connection.close();
    console.log('\n✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error seeding data:');
    console.error('Error Message:', error.message);
    if (error.name === 'MongoServerError') {
      console.error('MongoDB Error Code:', error.code);
    }
    if (error.stack) {
      console.error('\nStack Trace:');
      console.error(error.stack);
    }
    console.error('\n💡 Troubleshooting Tips:');
    console.error('   1. Check your MongoDB Atlas connection string');
    console.error('   2. Verify your IP is whitelisted in MongoDB Atlas');
    console.error('   3. Check your username and password are correct');
    console.error('   4. Ensure the database name is correct');
    await mongoose.connection.close().catch(() => {});
    process.exit(1);
  }
};

seedData();

