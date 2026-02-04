# 🇩🇪 German Learning App - Day 7 - JISHNUGEEKS

A beginner-friendly Node.js application for learning basic German phrases and vocabulary. This project is fully Dockerized so you can run it in any environment without worrying about setup.

## 📚 What You'll Learn

This app teaches you:
- **Greetings**: Common German greetings (Hallo, Guten Morgen, etc.)
- **Basic Phrases**: Essential phrases like Yes, No, Please, Thank you
- **Numbers**: German numbers from 1 to 10
- **Common Expressions**: Useful everyday phrases

## 🚀 Features

- REST API endpoints for different German learning categories
- Interactive web interface with all available endpoints
- Random phrase generator to practice
- Clean and simple JSON responses
- Fully containerized with Docker

## 🛠️ Technologies Used

- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **Docker**: Containerization platform
- **Docker Compose**: Multi-container orchestration

## 📋 Prerequisites

- Docker installed on your system
- Docker Compose installed

## 🏃 How to Run

### Using Docker Compose (Recommended)

```bash
# Build and start the container
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build

# Stop the container
docker-compose down
```

### Using Docker Commands

```bash
# Build the Docker image
docker build -t german-learning-app .

# Run the container
docker run -p 3000:3000 german-learning-app
```

## 🌐 API Endpoints

Once the app is running, visit `http://localhost:3000` in your browser.

Available endpoints:

- `GET /` - Homepage with all available endpoints
- `GET /api/all` - Get all German learning content
- `GET /api/greetings` - Learn German greetings
- `GET /api/basics` - Learn basic phrases
- `GET /api/numbers` - Learn numbers 1-10
- `GET /api/common` - Learn common expressions
- `GET /api/random` - Get a random German phrase

### Example API Response

```json
{
  "category": "Greetings",
  "phrases": [
    {
      "german": "Hallo",
      "english": "Hello",
      "pronunciation": "HAH-loh"
    },
    {
      "german": "Guten Morgen",
      "english": "Good morning",
      "pronunciation": "GOO-ten MOR-gen"
    }
  ]
}
```

## 📖 Example Usage

```bash
# Get all greetings
curl http://localhost:3000/api/greetings

# Get a random phrase
curl http://localhost:3000/api/random

# Get all content
curl http://localhost:3000/api/all
```

## 🎓 Learning Tips

1. Start with **greetings** - they're the most commonly used
2. Practice **numbers** daily - they're essential
3. Use the **random** endpoint to quiz yourself
4. Try to memorize both the German word and its pronunciation

## 🐳 Docker Learning Points

This project demonstrates:
- Creating a simple Dockerfile for a Node.js application
- Using Docker Compose for easy container management
- Exposing ports for web applications
- Building and running containerized applications

## 📝 Notes

- The app runs on port 3000 by default
- All phrases include pronunciation guides
- Data is stored in-memory (no database required)

## 🤝 Contributing

Feel free to add more German phrases, improve the UI, or enhance the API!

## 📄 License

MIT

---

**Viel Erfolg beim Deutschlernen! (Good luck learning German!)** 🇩🇪
