import mongoose from 'mongoose';

const wishSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
      maxlength: [50, 'Name cannot be more than 50 characters']
    },
    message: {
      type: String,
      required: [true, 'Please provide a message'],
      trim: true,
      maxlength: [500, 'Message cannot be more than 500 characters']
    }
  },
  {
    timestamps: true
  }
);

const Wish = mongoose.model('Wish', wishSchema);

export default Wish;
