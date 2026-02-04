// index.js
const express = require('express');
const app = express();
const PORT = 3000;

// German learning data
const germanPhrases = {
  greetings: [
    { german: 'Hallo', english: 'Hello', pronunciation: 'HAH-loh' },
    { german: 'Guten Morgen', english: 'Good morning', pronunciation: 'GOO-ten MOR-gen' },
    { german: 'Guten Tag', english: 'Good day', pronunciation: 'GOO-ten TAHK' },
    { german: 'Guten Abend', english: 'Good evening', pronunciation: 'GOO-ten AH-bent' },
    { german: 'Gute Nacht', english: 'Good night', pronunciation: 'GOO-teh NAKHT' },
    { german: 'Tschüss', english: 'Goodbye (informal)', pronunciation: 'CHOOS' },
    { german: 'Auf Wiedersehen', english: 'Goodbye (formal)', pronunciation: 'owf VEE-der-zay-en' }
  ],
  basics: [
    { german: 'Ja', english: 'Yes', pronunciation: 'YAH' },
    { german: 'Nein', english: 'No', pronunciation: 'NINE' },
    { german: 'Bitte', english: 'Please / You\'re welcome', pronunciation: 'BIT-teh' },
    { german: 'Danke', english: 'Thank you', pronunciation: 'DAHN-keh' },
    { german: 'Entschuldigung', english: 'Excuse me / Sorry', pronunciation: 'ent-SHOOL-dee-goong' },
    { german: 'Wie geht\'s?', english: 'How are you?', pronunciation: 'vee GAYTS' },
    { german: 'Gut, danke', english: 'Good, thank you', pronunciation: 'goot DAHN-keh' }
  ],
  numbers: [
    { german: 'eins', english: 'one', pronunciation: 'EYNS' },
    { german: 'zwei', english: 'two', pronunciation: 'TSVY' },
    { german: 'drei', english: 'three', pronunciation: 'DRY' },
    { german: 'vier', english: 'four', pronunciation: 'FEER' },
    { german: 'fünf', english: 'five', pronunciation: 'FEWNF' },
    { german: 'sechs', english: 'six', pronunciation: 'ZEKS' },
    { german: 'sieben', english: 'seven', pronunciation: 'ZEE-ben' },
    { german: 'acht', english: 'eight', pronunciation: 'AHKT' },
    { german: 'neun', english: 'nine', pronunciation: 'NOYN' },
    { german: 'zehn', english: 'ten', pronunciation: 'TSAYN' }
  ],
  common: [
    { german: 'Ich heiße...', english: 'My name is...', pronunciation: 'ikh HY-seh' },
    { german: 'Wie heißen Sie?', english: 'What is your name? (formal)', pronunciation: 'vee HY-sen zee' },
    { german: 'Ich verstehe nicht', english: 'I don\'t understand', pronunciation: 'ikh fer-SHTAY-eh nikht' },
    { german: 'Sprechen Sie Englisch?', english: 'Do you speak English?', pronunciation: 'SHPREKH-en zee ENG-lish' },
    { german: 'Wo ist...?', english: 'Where is...?', pronunciation: 'voh IST' }
  ]
};

// Homepage with welcome message
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Learn German - Docker App</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            max-width: 900px;
            margin: 50px auto;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
          }
          h1 { color: #fff; text-align: center; }
          h2 { color: #ffd700; margin-top: 30px; }
          .container {
            background: rgba(255, 255, 255, 0.1);
            padding: 30px;
            border-radius: 10px;
            backdrop-filter: blur(10px);
          }
          ul { list-style: none; padding: 0; }
          li { 
            margin: 10px 0; 
            padding: 15px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 5px;
            transition: transform 0.2s;
          }
          li:hover { transform: translateX(10px); }
          .api-list { margin-top: 20px; }
          .api-list a { 
            color: #ffd700; 
            text-decoration: none;
            font-weight: bold;
          }
          .api-list a:hover { text-decoration: underline; }
          .flag { font-size: 2em; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1><span class="flag">🇩🇪</span> Welcome to German Learning App! <span class="flag">🇩🇪</span></h1>
          <h2>🚀 Dockerized Node.js Express Server - Day 7</h2>
          <p>Learn basic German phrases, numbers, and common expressions through this simple API!</p>
          
          <h2>📚 Available Endpoints:</h2>
          <ul class="api-list">
            <li><a href="/api/all">/api/all</a> - Get all German learning content</li>
            <li><a href="/api/greetings">/api/greetings</a> - Learn German greetings</li>
            <li><a href="/api/basics">/api/basics</a> - Learn basic phrases</li>
            <li><a href="/api/numbers">/api/numbers</a> - Learn numbers 1-10</li>
            <li><a href="/api/common">/api/common</a> - Learn common expressions</li>
            <li><a href="/api/random">/api/random</a> - Get a random German phrase</li>
          </ul>
        </div>
      </body>
    </html>
  `);
});

// API endpoint to get all phrases
app.get('/api/all', (req, res) => {
  res.json({
    message: 'All German learning content',
    data: germanPhrases
  });
});

// API endpoint for greetings
app.get('/api/greetings', (req, res) => {
  res.json({
    category: 'Greetings',
    phrases: germanPhrases.greetings
  });
});

// API endpoint for basics
app.get('/api/basics', (req, res) => {
  res.json({
    category: 'Basic Phrases',
    phrases: germanPhrases.basics
  });
});

// API endpoint for numbers
app.get('/api/numbers', (req, res) => {
  res.json({
    category: 'Numbers (1-10)',
    phrases: germanPhrases.numbers
  });
});

// API endpoint for common phrases
app.get('/api/common', (req, res) => {
  res.json({
    category: 'Common Expressions',
    phrases: germanPhrases.common
  });
});

// API endpoint for random phrase
app.get('/api/random', (req, res) => {
  const categories = Object.keys(germanPhrases);
  const randomCategory = categories[Math.floor(Math.random() * categories.length)];
  const phrases = germanPhrases[randomCategory];
  const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
  
  res.json({
    category: randomCategory,
    phrase: randomPhrase
  });
});

app.listen(PORT, () => {
  console.log(`✅ German Learning App is running!`);
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log(`🇩🇪 Start learning German today!`);
});
