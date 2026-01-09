//***************************Common JS Format********************************/
//Give a permission to our "server.js" file for accessing "dotenv" or ".env" file
const dotenv = require("dotenv").config();

// Import the Express framework (Express is a Node.js web application framework)
const express = require("express");

// Import the connectDB function so it can be used in server.js
const connectDB = require("./config/connectDB");

// Import the Mongoose library
// Mongoose is an ODM (Object Data Modeling) tool used to connect
// a Node.js / Express application with a MongoDB database
const mongoose = require("mongoose");

// Create an Express application instance
const app = express();

//Routes---->API Endpoints
app.get("/", (req, res) =>{
    res.send("Home Page for Express");
});

//Connect to the database immediately after the app
//Calling the function of "connectDB" file for database connection
//connectDB();       

// Define the port number:
// - Use the PORT value from environment variables if available (e.g., in production)
// - Otherwise, default to port 5000 (commonly used in development)
const PORT = process.env.PORT || 5000;

//**************Method#2(prefered way) For connecting to the MongoDB************** 
//Method#1 was connecting through a file called "connect.DB.js" inside "config" folder
//Here, the MongoDB connection will be established first and then server will fired 2nd 
mongoose.connect(process.env.MONGO_URI).then(() => {
  app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT}`);
  });
})
.catch((err) => console.log(err))

/*
//This technique was used for Method#1 where connection was established through a file called "connect.DB.js" inside "config" folder
//This function will connect to the database first, then start the server
const startServer = async () => {
  try {
    //1st,wait for the database to be connected first
    await connectDB();

    //2nd, start the server and make it listen for incoming requests on the defined port
    app.listen(PORT, () => {
      // Callback function that runs once the server starts successfully
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log(error);    
  }
};

//Execute the "startServer()" function
startServer();
*/



//***************************ES6 Format********************************/
// Import the Express framework using ES6 module syntax
/*import express from "express";

// Create an Express application instance
const app = express();

// Define the port number:
// - Use the PORT value from environment variables if available (e.g., in production)
// - Otherwise, default to port 5000 (commonly used in development)
const PORT = process.env.PORT || 5000;

// Start the server and make it listen for incoming requests on the defined port
app.listen(PORT, () => {
    // Callback function that runs once the server starts successfully
    console.log(`Server is running on port ${PORT}`);
});*/

/*
Note: To use ES6 import syntax in Node.js, you must either:
    ---->Add "type": "module" in your package.json,
     or
    ---->Rename the file to server.mjs
*/

