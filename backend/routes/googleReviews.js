const express = require('express');
const axios = require('axios');
const router = express.Router();

// Cache reviews for 24 hours to avoid hitting API limits
let cachedReviews = null;
let lastFetch = null;
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

// GET Google reviews with caching
router.get('/', async (req, res) => {
  try {
    // Return cached reviews if still valid
    if (cachedReviews && lastFetch && (Date.now() - lastFetch < CACHE_DURATION)) {
      return res.json(cachedReviews);
    }

    // Fetch new reviews only once per day
    const response = await axios.get('https://api.outscraper.com/maps/reviews-v3', {
      params: {
        query: 'Kamal Automobile Workshop, Ranchi',
        limit: 10,
        language: 'en'
      },
      headers: {
        'X-API-KEY': process.env.OUTSCRAPER_API_KEY || 'YOUR_FREE_API_KEY'
      }
    });
    
    const reviews = response.data.data[0]?.reviews_data || [];
    
    // Cache the results
    cachedReviews = reviews;
    lastFetch = Date.now();
    
    res.json(reviews);
  } catch (error) {
    console.error('Error fetching Google reviews:', error);
    // Return cached reviews if API fails
    if (cachedReviews) {
      return res.json(cachedReviews);
    }
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Manual refresh endpoint (admin only)
router.post('/refresh', async (req, res) => {
  try {
    const response = await axios.get('https://api.outscraper.com/maps/reviews-v3', {
      params: {
        query: 'Kamal Automobile Workshop, Ranchi',
        limit: 10,
        language: 'en'
      },
      headers: {
        'X-API-KEY': process.env.OUTSCRAPER_API_KEY || 'YOUR_FREE_API_KEY'
      }
    });
    
    const reviews = response.data.data[0]?.reviews_data || [];
    cachedReviews = reviews;
    lastFetch = Date.now();
    
    res.json({ message: 'Reviews refreshed successfully', count: reviews.length });
  } catch (error) {
    console.error('Error refreshing reviews:', error);
    res.status(500).json({ error: 'Failed to refresh reviews' });
  }
});

module.exports = router;