import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';
import { Donation } from '../models/Donation.js';
import { Inventory } from '../models/Inventory.js';
import { Request } from '../models/Request.js';
import { Assignment } from '../models/Assignment.js';
import { AuditLog } from '../models/AuditLog.js';
import { Warehouse } from '../models/Warehouse.js';
import { generateOTP } from '../services/otpService.js';
import { logger } from './logger.js';

const seed = async () => {
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    Donation.deleteMany({}),
    Inventory.deleteMany({}),
    Request.deleteMany({}),
    Assignment.deleteMany({}),
    AuditLog.deleteMany({}),
    Warehouse.deleteMany({}),
  ]);

  const admin = new User({ phone: '9999999990', name: 'Admin User', role: 'admin', status: 'active' });
  await admin.setOTP('1234');
  await admin.save();

  const donor = new User({ phone: '9999999991', name: 'Donor One', role: 'donor', status: 'active' });
  await donor.setOTP('1234');
  await donor.save();

  const volunteer = new User({ phone: '9999999992', name: 'Volunteer One', role: 'volunteer', status: 'active' });
  await volunteer.setOTP('1234');
  await volunteer.save();

  const receiver = new User({ phone: '9999999993', name: 'Receiver One', role: 'receiver', status: 'active' });
  await receiver.setOTP('1234');
  await receiver.save();

  const warehouseUser = new User({ phone: '9999999994', name: 'Warehouse Manager', role: 'warehouse', status: 'active' });
  await warehouseUser.setOTP('1234');
  await warehouseUser.save();

  const warehouse = await Warehouse.create({
    name: 'Central Warehouse',
    location: 'City Center',
    capacity: 1000,
    manager: warehouseUser._id,
  });

  const donation = await Donation.create({
    donor: donor._id,
    volunteer: volunteer._id,
    receiver: receiver._id,
    warehouse: warehouse._id,
    foodType: 'Cooked Meals',
    quantity: '50 packs',
    expiryTime: '6 hours',
    pickupLocation: '123 Main St',
    pickupOTP: generateOTP(),
    dropOTP: generateOTP(),
    status: 'assigned',
  });

  await Inventory.create({
    donation: donation._id,
    warehouse: warehouse._id,
    foodType: donation.foodType,
    quantity: donation.quantity,
    expiryTime: donation.expiryTime,
    status: 'pending',
    source: 'Donation',
  });

  await Request.create({ donation: donation._id, receiver: receiver._id, status: 'approved' });

  await Assignment.create({
    donation: donation._id,
    volunteer: volunteer._id,
    status: 'assigned',
    pickupOTP: donation.pickupOTP,
    dropOTP: donation.dropOTP,
  });

  await AuditLog.create({
    actor: admin._id,
    action: 'seed_database',
    entityType: 'System',
    entityId: 'seed',
    metadata: { version: 1 },
  });

  logger.info('✅ Seed data inserted');
  await mongoose.connection.close();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
