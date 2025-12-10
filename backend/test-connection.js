const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://nitya:nitya@cluster0.5zrie.mongodb.net/hr-management?retryWrites=true&w=majority';

async function testConnection() {
  try {
    console.log('🔌 Testing MongoDB Atlas Connection...');
    console.log(`📍 Connection String: ${MONGODB_URI.replace(/:[^:@]+@/, ':****@')}\n`);
    
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    const db = mongoose.connection.db;
    const dbName = db.databaseName;
    
    console.log('✅ Connection Successful!');
    console.log(`📊 Database Name: ${dbName}\n`);
    
    // List all collections
    const collections = await db.listCollections().toArray();
    console.log('📁 Collections in database:');
    if (collections.length === 0) {
      console.log('   (No collections found - database is empty)');
    } else {
      collections.forEach(col => {
        console.log(`   - ${col.name}`);
      });
    }
    
    // Count documents in each collection
    console.log('\n📊 Document Counts:');
    for (const col of collections) {
      const count = await db.collection(col.name).countDocuments();
      console.log(`   ${col.name}: ${count} documents`);
    }
    
    // List databases
    const adminDb = db.admin();
    const { databases } = await adminDb.listDatabases();
    console.log('\n🗄️  Available Databases:');
    databases.forEach(db => {
      console.log(`   - ${db.name} (${(db.sizeOnDisk / 1024 / 1024).toFixed(2)} MB)`);
    });
    
    await mongoose.connection.close();
    console.log('\n✅ Test completed successfully!');
    
  } catch (error) {
    console.error('\n❌ Connection Failed!');
    console.error('Error:', error.message);
    
    if (error.name === 'MongoServerError') {
      console.error('\nMongoDB Error Details:');
      console.error('  Code:', error.code);
      console.error('  Code Name:', error.codeName);
    }
    
    if (error.message.includes('authentication')) {
      console.error('\n💡 Authentication Issue:');
      console.error('   - Check username and password');
      console.error('   - Verify user exists in MongoDB Atlas (Database Access)');
    }
    
    if (error.message.includes('IP')) {
      console.error('\n💡 IP Whitelist Issue:');
      console.error('   - Add your IP to MongoDB Atlas Network Access');
      console.error('   - Or use "Allow Access from Anywhere"');
    }
    
    process.exit(1);
  }
}

testConnection();

