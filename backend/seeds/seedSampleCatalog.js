require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const dns = require('dns');

// Force Node.js to use public DNS servers to resolve MongoDB SRV records
dns.setServers(['8.8.8.8', '8.8.4.4']);
const mongoose = require('mongoose');
const Category = require('../models/Category');
const Product = require('../models/Product');
const { generateSKU } = require('../services/skuService');

const SAMPLE_CATEGORIES = [
  { name: 'Sparklers', displayOrder: 1, active: true },
  { name: 'Flower Pots', displayOrder: 2, active: true },
  { name: 'Ground Chakkars', displayOrder: 3, active: true },
  { name: 'Rockets & Aerials', displayOrder: 4, active: true },
  { name: 'Sound Crackers', displayOrder: 5, active: true },
  { name: 'Fancy & Sky Shots', displayOrder: 6, active: true },
  { name: 'Kids Special', displayOrder: 7, active: true },
  { name: 'Gift Boxes', displayOrder: 8, active: true },
];

const SAMPLE_PRODUCTS = [
  // Sparklers
  {
    name: '10cm Electric Sparklers',
    description: 'Bright silver electric sparklers safe and joyful for family celebrations.',
    categoryName: 'Sparklers',
    mrp: 25,
    pcs: '10 pcs',
    hsnCode: '3604',
    stock: 150,
  },
  {
    name: '15cm Colour Sparklers',
    description: 'Multi-colour festive sparklers with steady crackling glow.',
    categoryName: 'Sparklers',
    mrp: 45,
    pcs: '10 pcs',
    hsnCode: '3604',
    stock: 120,
  },
  {
    name: '30cm Gold Sparklers',
    description: 'Long-lasting golden sparklers ideal for Diwali night photos.',
    categoryName: 'Sparklers',
    mrp: 85,
    pcs: '5 pcs',
    hsnCode: '3604',
    stock: 100,
  },

  // Flower Pots
  {
    name: 'Flower Pots Small',
    description: 'Classic silver fountain flower pots for courtyard celebrations.',
    categoryName: 'Flower Pots',
    mrp: 70,
    pcs: '10 pcs',
    hsnCode: '3604',
    stock: 100,
  },
  {
    name: 'Flower Pots Big',
    description: 'Tall golden spark fountain with rich shower effect.',
    categoryName: 'Flower Pots',
    mrp: 120,
    pcs: '10 pcs',
    hsnCode: '3604',
    stock: 80,
  },
  {
    name: 'Flower Pots Special (Colour Koti)',
    description: 'Vibrant multi-colour fountain erupting with bright festive sparks.',
    categoryName: 'Flower Pots',
    mrp: 190,
    pcs: '10 pcs',
    hsnCode: '3604',
    stock: 60,
  },

  // Ground Chakkars
  {
    name: 'Ground Chakkar Big',
    description: 'Smooth-spinning ground wheel with bright golden rings.',
    categoryName: 'Ground Chakkars',
    mrp: 65,
    pcs: '10 pcs',
    hsnCode: '3604',
    stock: 110,
  },
  {
    name: 'Ground Chakkar Special',
    description: 'High-speed spinner with longer burn time and wide spark ring.',
    categoryName: 'Ground Chakkars',
    mrp: 115,
    pcs: '10 pcs',
    hsnCode: '3604',
    stock: 85,
  },
  {
    name: 'Disco Wheel',
    description: 'Colour-changing ground spinner with flickering festive light.',
    categoryName: 'Ground Chakkars',
    mrp: 95,
    pcs: '5 pcs',
    hsnCode: '3604',
    stock: 75,
  },

  // Rockets & Aerials
  {
    name: 'Baby Rocket',
    description: 'Lightweight sky rocket with crisp ascent and star burst.',
    categoryName: 'Rockets & Aerials',
    mrp: 60,
    pcs: '10 pcs',
    hsnCode: '3604',
    stock: 120,
  },
  {
    name: 'Whistling Rocket',
    description: 'High-flying rocket with whistling trail and bright burst.',
    categoryName: 'Rockets & Aerials',
    mrp: 180,
    pcs: '10 pcs',
    hsnCode: '3604',
    stock: 70,
  },
  {
    name: '2 Sound Rocket',
    description: 'Aerial rocket delivering twin thunderous bursts high in the sky.',
    categoryName: 'Rockets & Aerials',
    mrp: 210,
    pcs: '10 pcs',
    hsnCode: '3604',
    stock: 60,
  },

  // Sound Crackers
  {
    name: '2¾" Kuruvi Crackers',
    description: 'Traditional single-sound crackers for festive mornings.',
    categoryName: 'Sound Crackers',
    mrp: 20,
    pcs: '5 pcs',
    hsnCode: '3604',
    stock: 200,
  },
  {
    name: '4" Lakshmi Crackers',
    description: 'Popular loud Lakshmi crackers crafted with quality fuse.',
    categoryName: 'Sound Crackers',
    mrp: 40,
    pcs: '5 pcs',
    hsnCode: '3604',
    stock: 180,
  },
  {
    name: '1000 Wala Garland',
    description: 'Continuous rapid-fire cracker chain for grand celebrations.',
    categoryName: 'Sound Crackers',
    mrp: 450,
    pcs: '1 garland',
    hsnCode: '3604',
    stock: 40,
  },

  // Fancy & Sky Shots
  {
    name: '7 Shots Multicolour',
    description: '7-shot aerial cake firing colourful crackling stars.',
    categoryName: 'Fancy & Sky Shots',
    mrp: 140,
    pcs: '1 pc',
    hsnCode: '3604',
    stock: 70,
  },
  {
    name: '12 Shots Raider',
    description: '12 rapid aerial bursts with red, green, and gold peonies.',
    categoryName: 'Fancy & Sky Shots',
    mrp: 260,
    pcs: '1 pc',
    hsnCode: '3604',
    stock: 50,
  },
  {
    name: '30 Shots Multicolour Aerial',
    description: 'Grand 30-shot sky display lighting up the night sky.',
    categoryName: 'Fancy & Sky Shots',
    mrp: 620,
    pcs: '1 pc',
    hsnCode: '3604',
    stock: 35,
  },

  // Kids Special
  {
    name: 'Twinkling Star 1½ Feet',
    description: 'Gentle twinkling sparklers crafted for kids under supervision.',
    categoryName: 'Kids Special',
    mrp: 45,
    pcs: '10 pcs',
    hsnCode: '3604',
    stock: 130,
  },
  {
    name: 'Colour Smoke Fountain',
    description: 'Vibrant daytime colour smoke tubes for fun outdoor moments.',
    categoryName: 'Kids Special',
    mrp: 150,
    pcs: '3 pcs',
    hsnCode: '3604',
    stock: 65,
  },
  {
    name: 'Magic Pop Pop',
    description: 'No-match throw pops that crackle safely on impact.',
    categoryName: 'Kids Special',
    mrp: 35,
    pcs: '50 pcs',
    hsnCode: '3604',
    stock: 160,
  },

  // Gift Boxes
  {
    name: 'Riyan Mini Celebration Box (20 Items)',
    description: 'Curated starter gift pack with sparklers, flower pots, chakkars, and crackers.',
    categoryName: 'Gift Boxes',
    mrp: 499,
    pcs: '20 items',
    hsnCode: '3604',
    stock: 45,
  },
  {
    name: 'Riyan Family Pack (35 Items)',
    description: 'Complete family assortment covering kids items, fountains, and rockets.',
    categoryName: 'Gift Boxes',
    mrp: 999,
    pcs: '35 items',
    hsnCode: '3604',
    stock: 30,
  },
  {
    name: 'Riyan Grand Diwali Mega Box (50 Items)',
    description: 'Premium festive box featuring aerial shots, garlands, sparklers, and fancy items.',
    categoryName: 'Gift Boxes',
    mrp: 1750,
    pcs: '50 items',
    hsnCode: '3604',
    stock: 20,
  },
];

const seedSampleCatalog = async () => {
  if (!process.env.MONGODB_URI) {
    console.error('MONGODB_URI is not set in backend/.env. Please configure it before seeding.');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const categoryMap = new Map();
    let createdCategories = 0;

    for (const catData of SAMPLE_CATEGORIES) {
      let category = await Category.findOne({ name: catData.name });
      if (!category) {
        category = await Category.create(catData);
        createdCategories++;
      }
      categoryMap.set(catData.name, category._id);
    }

    let createdProducts = 0;
    for (let i = 0; i < SAMPLE_PRODUCTS.length; i++) {
      const item = SAMPLE_PRODUCTS[i];
      const existing = await Product.findOne({ name: item.name });
      if (existing) continue;

      const sku = await generateSKU();
      await Product.create({
        name: item.name,
        description: item.description,
        category: categoryMap.get(item.categoryName),
        sku,
        mrp: item.mrp,
        pcs: item.pcs,
        hsnCode: item.hsnCode,
        stock: item.stock,
        active: true,
        globalOrder: i + 1,
      });
      createdProducts++;
    }

    console.log(
      `Seed complete: ${createdCategories} categories created (${SAMPLE_CATEGORIES.length} total), ${createdProducts} products created.`
    );
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Sample catalog seed error:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  seedSampleCatalog();
}

module.exports = { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS };
