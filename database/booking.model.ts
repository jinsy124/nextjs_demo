import mongoose, { Document, Schema, Model, Types } from 'mongoose';
import { IEvent, Event } from './event.model';

/**
 * Interface for Booking document type
 * Extends Mongoose Document for timestamps
 */
interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event ID is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      validate: {
        validator: (email: string) => {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(email);
        },
        message: 'Please provide a valid email address',
      },
    },
  },
  { timestamps: true }
);

// Add index on eventId for faster queries
bookingSchema.index({ eventId: 1 });

/**
 * Pre-save hook: Verify that the referenced eventId exists in the Event collection
 * Ensures referential integrity before saving the booking
 */
bookingSchema.pre('save', async function () {
  const event = await Event.findById(this.eventId);
  if (!event) {
    throw new Error(`Event with ID ${this.eventId} does not exist`);
  }
});

/**
 * Check if Booking model already exists to prevent OverwriteModelError
 */
const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>('Booking', bookingSchema);

export { Booking };
export type { IBooking };
