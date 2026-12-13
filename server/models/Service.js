import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['UP', 'DOWN'],
      default: 'UP',
    },
    isSimulatedDown: {
      type: Boolean,
      default: false,
    },
    lastResponseTimeMs: {
      type: Number,
      default: 0,
    },
    lastCheckedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Service', serviceSchema);
