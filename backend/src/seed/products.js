import dotenv from "dotenv";
import Product from "../models/Product.js";
import { connectDB } from "../config/db.js";

dotenv.config();

const products = [
  {
    name: "AeroFit Running Shoes",
    brand: "Northline",
    category: "Footwear",
    description: "Lightweight everyday running shoes with breathable knit uppers and a cushioned midsole.",
    price: 89.99,
    countInStock: 18,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    rating: 4.6,
    numReviews: 38,
    featured: true,
    features: ["Breathable knit upper", "Foam midsole", "Road-running traction"]
  },
  {
    name: "Canvas Daypack",
    brand: "Harbor Supply",
    category: "Bags",
    description: "A compact canvas backpack for daily carry, with a padded laptop sleeve and weather-resistant finish.",
    price: 64.5,
    countInStock: 11,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    rating: 4.4,
    numReviews: 22,
    featured: true,
    features: ["15-inch laptop sleeve", "Water-resistant coating", "Front quick-access pocket"]
  },
  {
    name: "Bamboo Desk Lamp",
    brand: "Forma Home",
    category: "Home Office",
    description: "Warm LED desk lamp with a bamboo base, adjustable neck, and three brightness levels.",
    price: 42,
    countInStock: 25,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    rating: 4.7,
    numReviews: 18,
    featured: false,
    features: ["Dimmable LED", "Adjustable neck", "USB powered"]
  },
  {
    name: "Everyday Ceramic Mug Set",
    brand: "Kiln & Co",
    category: "Kitchen",
    description: "A set of four stackable ceramic mugs with a matte glaze and comfortable handle.",
    price: 34.99,
    countInStock: 32,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",
    rating: 4.2,
    numReviews: 14,
    featured: false,
    features: ["Set of four", "Dishwasher safe", "Stackable design"]
  },
  {
    name: "Compact Bluetooth Speaker",
    brand: "Echo Ridge",
    category: "Electronics",
    description: "Portable Bluetooth speaker with clear mids, passive bass radiator, and splash-resistant housing.",
    price: 58,
    countInStock: 9,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80",
    rating: 4.5,
    numReviews: 31,
    featured: true,
    features: ["12-hour battery", "IPX4 splash resistance", "USB-C charging"]
  },
  {
    name: "Cotton Knit Throw",
    brand: "Loom Room",
    category: "Home",
    description: "Soft cotton throw blanket with a textured knit pattern for living rooms and bedrooms.",
    price: 49.99,
    countInStock: 16,
    image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80",
    rating: 4.3,
    numReviews: 17,
    featured: false,
    features: ["100% cotton", "Machine washable", "Textured knit"]
  },
  {
    name: "Stainless Steel Water Bottle",
    brand: "Trailmark",
    category: "Outdoor",
    description: "Insulated stainless steel bottle that keeps drinks cold through long commutes and day hikes.",
    price: 27.5,
    countInStock: 40,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80",
    rating: 4.8,
    numReviews: 45,
    featured: true,
    features: ["24-hour cold retention", "Leak-resistant lid", "Powder-coated finish"]
  },
  {
    name: "Minimal Wall Clock",
    brand: "North Wall",
    category: "Home",
    description: "Quiet quartz wall clock with a clean face, slim profile, and natural wood frame.",
    price: 38,
    countInStock: 7,
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=900&q=80",
    rating: 4.1,
    numReviews: 9,
    featured: false,
    features: ["Silent sweep movement", "Natural wood frame", "Easy wall mount"]
  }
];

const seedProducts = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);
    process.exit(0);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

seedProducts();
