const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pbl';

const AmbulanceUserSchema = new mongoose.Schema({
  unitId: String,
  password: String,
  name: String,
}, { timestamps: true });

async function main() {
  console.log('Connecting to', MONGODB_URI);
  await mongoose.connect(MONGODB_URI, { autoIndex: true });
  const AmbulanceUser = mongoose.models.AmbulanceUser || mongoose.model('AmbulanceUser', AmbulanceUserSchema);
  const users = await AmbulanceUser.find().lean();
  console.log('Found users:', users.length);
  users.forEach(u => console.log(JSON.stringify(u)));
  await mongoose.disconnect();
}

main().catch(err => {
  console.error('Error checking users:', err);
  process.exit(1);
});
