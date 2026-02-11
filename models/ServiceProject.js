import mongoose from 'mongoose';

const serviceProjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    tagline: {
      type: String,
      trim: true,
      maxlength: 120,
      default: ''
    },
    category: {
      type: String,
      trim: true,
      maxlength: 40,
      default: 'General'
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1200,
      default: ''
    },
    tableNumber: {
      type: Number,
      min: 1,
      max: 200,
      default: null
    },
    timeLabel: {
      type: String,
      trim: true,
      maxlength: 40,
      default: ''
    },
    locationLabel: {
      type: String,
      trim: true,
      maxlength: 80,
      default: ''
    },

    // Front-end-only: this can be a CSS class like "t1", "t2", etc.
    // Later, you can replace with real uploaded image fields.
    themeClass: {
      type: String,
      trim: true,
      default: 't1'
    }
  },
  { timestamps: true }
);

export default mongoose.model('ServiceProject', serviceProjectSchema);
