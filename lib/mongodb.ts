import mongoose, { ConnectOptions, Mongoose } from 'mongoose';

/**
 * Global type extension for cached Mongoose connection
 * Prevents TypeScript errors when accessing global.mongoose
 */
interface CachedMongoose {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongoose: CachedMongoose;
}

/**
 * MongoDB URI from environment variables
 * Make sure MONGODB_URI is set in your .env.local file
 */
const MONGODB_URI: string = process.env.MONGODB_URI || '';

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable inside .env.local'
  );
}

/**
 * Mongoose connection cache object
 * Reuses the connection during development to avoid multiple connections
 */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

/**
 * Establishes a connection to MongoDB using Mongoose
 * Uses a cached connection during development to improve performance
 * and prevent hitting connection limits
 *
 * @returns {Promise<Mongoose>} Mongoose instance with active connection
 *
 * @example
 * import connectDB from '@/lib/mongodb';
 *
 * const mongoose = await connectDB();
 */
async function connectDB(): Promise<Mongoose> {
  // Return cached connection if it exists
  if (cached.conn) {
    return cached.conn;
  }

  // Return pending connection promise if already connecting
  if (cached.promise) {
    return cached.promise;
  }

  // Configure Mongoose options for optimal behavior
  const opts: ConnectOptions = {
    bufferCommands: false,
    maxPoolSize: 10,
    minPoolSize: 2,
  };

  // Create new connection promise
  cached.promise = mongoose.connect(MONGODB_URI, opts);

  try {
    // Await the connection and cache it
    cached.conn = await cached.promise;
  } catch (error) {
    // Clear promise on error to allow retry
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default connectDB;
