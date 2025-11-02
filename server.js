// Updated Tunisia Lovers Club Backend - With Premium Content!
const express = require('express');
const cors = require('cors');

const app = express();

// Let our website talk to itself
app.use(cors());
app.use(express.json());

// Temporary storage (we'll add database later)
let users = [
  {
    id: 1,
    name: "Demo Traveler", 
    email: "demo@tunisialovers.com",
    password: "demo123",
    membershipType: "Premium Explorer"
  }
];

let premiumContent = {
  guides: [
    {
      id: 1,
      title: "Secret Oasis of Chebika - Premium Guide",
      description: "EXCLUSIVE: Hidden routes and local contacts for the Chebika oasis",
      content: "This premium guide includes secret paths, local guide contacts, and hidden spots that regular tourists never find...",
      image: "resources/tunisia-4.jpg",
      category: "premium"
    },
    {
      id: 2, 
      title: "Underground Homes of Matmata - Insider Access",
      description: "PRIVATE: Access to family-owned underground homes and authentic experiences",
      content: "Get exclusive access to private underground homes and traditional Berber hospitality...",
      image: "resources/tunisia-5.jpg",
      category: "premium"
    }
  ],
  locations: [
    {
      id: 1,
      name: "Secret Beach Cove - Mediterranean Paradise",
      description: "HIDDEN: Private beach accessible only through local knowledge",
      coordinates: { lat: 36.8, lng: 10.9 },
      image: "resources/tunisia-10.jpg",
      category: "premium"
    }
  ]
};

// 🎯 ROUTE 1: Login
app.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login attempt:', email);
    
    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Member not found!' });
    }

    // Check password
    if (user.password !== password) {
      return res.status(400).json({ message: 'Wrong password!' });
    }

    // Success!
    res.json({ 
      message: 'Welcome back! 👋', 
      user: { 
        id: user.id,
        name: user.name, 
        email: user.email, 
        membershipType: user.membershipType 
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Login failed!' });
  }
});

// 🎯 ROUTE 2: Sign Up
app.post('/signup', (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log('Signup attempt:', email);
    
    // Check if user exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'Member already exists!' });
    }

    // Create new user
    const newUser = {
      id: users.length + 1,
      name,
      email,
      password,
      membershipType: "Explorer",
      joinDate: new Date().toISOString()
    };

    users.push(newUser);
    
    res.status(201).json({ 
      message: 'Welcome to Tunisia Lovers Club! 🎉',
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        membershipType: newUser.membershipType
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Signup failed!' });
  }
});

// 🎯 ROUTE 3: Get Premium Guides (Protected)
app.get('/premium/guides', (req, res) => {
  try {
    // In a real app, we'd check authentication token
    // For now, we'll just return the premium content
    console.log('Premium guides accessed');
    res.json({
      message: 'Premium guides loaded successfully!',
      guides: premiumContent.guides
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load premium guides' });
  }
});

// 🎯 ROUTE 4: Get Premium Locations (Protected) 
app.get('/premium/locations', (req, res) => {
  try {
    console.log('Premium locations accessed');
    res.json({
      message: 'Premium locations loaded successfully!',
      locations: premiumContent.locations
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load premium locations' });
  }
});

// 🎯 ROUTE 5: Check if server is working
app.get('/health', (req, res) => {
  res.json({ 
    message: '🧠 Tunisia Lovers Club brain is working!', 
    status: 'healthy',
    usersCount: users.length,
    premiumGuidesCount: premiumContent.guides.length
  });
});

// Start the brain!
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🧠 Tunisia Lovers Club brain is running on port ${PORT}`);
  console.log(`🌐 Open your browser and go to: http://localhost:5000/health`);
  console.log(`🔒 Premium content routes are ready!`);
});