//*************************** CommonJS Format ********************************/
// This file uses CommonJS syntax (require / module.exports)
// which is the default module system in Node.js

// Load environment variables from the ".env" file into process.env
// This allows us to securely use sensitive data like MongoDB URI and PORT
require("dotenv").config();

// Import the Express framework
// Express is used to create the web server and define API routes
const express = require("express");

// Import the Mongoose library
// Mongoose helps us connect to MongoDB and work with schemas & models
const mongoose = require("mongoose");

//Import Task routes
const taskRoutes = require("./routes/taskRoute");

//Import CORS
const cors = require("cors");

// Create an Express application instance
// This "app" object is used to configure middleware and routes
const app = express();
 
//*********************** Middlewares********************************
// Built-in middleware to parse incoming JSON requests
// Without this, req.body would be undefined for JSON data
app.use(express.json());

// Built-in middleware to parse URL-encoded form data
// extended: false means simple key-value parsing
app.use(express.urlencoded({ extended: false }));

//CORS Middleware for Frontend
//Origin will be changed as per requirements of live deployment
//app.use(cors());  //This will accept request from any URL 
/*app.use(cors({
  //We need to configure which HTTP request from which URL can be accepted
  origin:["http://localhost:3000", "https://mern-task-app.onrender.com"]    //Note, the last URL is from Render after hosting. Adjust it according to other sites.
}));*/
app.use(cors({
  origin:["http://localhost:3000", "https://mern-task-app-frontend.netlify.app"]    //This URL was taken from frontend netlify.
}));

//Use the custom built middleware located in "./routes/taskRoute"
//Use the middleware of task endpoints
app.use(taskRoutes);

//**************** Routes ----> API Endpoints ************************
// Root route (just for testing the server)
app.get("/", (req, res) => {
  res.send("Home Page for Express");
});

//*************************Port Number******************************
// Define the port number
// Uses PORT from .env if available, otherwise defaults to 5000
const PORT = process.env.PORT || 5000;

//**************** MongoDB Connection *******************************
// Connect to MongoDB using Mongoose
// The connection string is read from the .env file
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    // Start the Express server only after MongoDB is connected
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    // Log any MongoDB connection errors
    console.log(err);
  });