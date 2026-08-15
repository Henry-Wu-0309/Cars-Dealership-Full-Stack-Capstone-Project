const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const cors = require('cors');
const app = express();
const port = 3030;

app.use(cors());
app.use(require('body-parser').urlencoded({ extended: false }));

const path = require('path');

// Helper to load JSON files from root or ./data directory
const loadData = (fileName) => {
  const localPath = path.join(__dirname, fileName);
  const dataPath = path.join(__dirname, 'data', fileName);
  if (fs.existsSync(localPath)) {
    return JSON.parse(fs.readFileSync(localPath, 'utf8'));
  } else if (fs.existsSync(dataPath)) {
    return JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  }
  return {};
};

const reviews_data = loadData("reviews.json");
const dealerships_data = loadData("dealerships.json");

const Reviews = require('./review');
const Dealerships = require('./dealership');

const initDatabase = async () => {
  let mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      mongoUrl = mongoServer.getUri();
      console.log('Started in-memory MongoDB at:', mongoUrl);
    } catch (e) {
      mongoUrl = "mongodb://localhost:27017/";
    }
  }
  try {
    await mongoose.connect(mongoUrl, { dbName: 'dealershipsDB' });
    console.log('Connected to MongoDB');

    if (reviews_data['reviews']) {
      await Reviews.deleteMany({});
      await Reviews.insertMany(reviews_data['reviews']);
      console.log(`Seeded ${reviews_data['reviews'].length} reviews`);
    }
    if (dealerships_data['dealerships']) {
      await Dealerships.deleteMany({});
      await Dealerships.insertMany(dealerships_data['dealerships']);
      console.log(`Seeded ${dealerships_data['dealerships'].length} dealerships`);
    }
  } catch (error) {
    console.error('Error initializing MongoDB:', error);
  }
};

initDatabase();

// Express route to home
app.get('/', async (req, res) => {
  res.send("Welcome to the Mongoose API");
});

// Express route to fetch all reviews
app.get('/fetchReviews', async (req, res) => {
  try {
    const documents = await Reviews.find();
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching documents' });
  }
});

// Express route to fetch reviews by a particular dealer
app.get('/fetchReviews/dealer/:id', async (req, res) => {
  try {
    const documents = await Reviews.find({ dealership: parseInt(req.params.id) });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching documents' });
  }
});

// Express route to fetch all dealerships
app.get('/fetchDealers', async (req, res) => {
  try {
    const documents = await Dealerships.find();
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching documents' });
  }
});

// Express route to fetch Dealers by a particular state
app.get('/fetchDealers/:state', async (req, res) => {
  try {
    const documents = await Dealerships.find({ state: req.params.state });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching documents' });
  }
});

// Express route to fetch dealer by a particular id
app.get('/fetchDealer/:id', async (req, res) => {
  try {
    const documents = await Dealerships.find({ id: parseInt(req.params.id) });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching documents' });
  }
});

// Express route to insert review
app.post('/insert_review', express.raw({ type: '*/*' }), async (req, res) => {
  try {
    let data;
    if (typeof req.body === 'string' || Buffer.isBuffer(req.body)) {
      data = JSON.parse(req.body.toString());
    } else {
      data = req.body;
    }
    const documents = await Reviews.find().sort({ id: -1 });
    let new_id = 1;
    if (documents.length > 0 && documents[0]['id']) {
      new_id = documents[0]['id'] + 1;
    }

    const review = new Reviews({
      "id": new_id,
      "name": data['name'],
      "dealership": data['dealership'],
      "review": data['review'],
      "purchase": data['purchase'],
      "purchase_date": data['purchase_date'],
      "car_make": data['car_make'],
      "car_model": data['car_model'],
      "car_year": data['car_year'],
    });

    const savedReview = await review.save();
    res.json(savedReview);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error inserting review' });
  }
});

// Start the Express server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
