import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    brand: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    category: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1200
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    countInStock: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    },
    image: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    numReviews: {
      type: Number,
      min: 0,
      default: 0
    },
    featured: {
      type: Boolean,
      default: false
    },
    features: [
      {
        type: String,
        trim: true,
        maxlength: 140
      }
    ]
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
