
//*********Method#1(not a preferred way) for connecting to the MongoDB***********/

// Import the Mongoose library
// Mongoose is an ODM (Object Data Modeling) tool used to connect
// a Node.js / Express application with a MongoDB database
const mongoose = require("mongoose");

// Create an asynchronous function to connect to MongoDB
// This function will be executed when the server starts
const connectDB = async () => {
    try {
        // Attempt to connect to MongoDB using the connection string
        // stored in the environment variable MONGO_URI (.env file)
        const connect = await mongoose.connect(process.env.MONGO_URI);

        // Option 1 (commented):
        // Logs the MongoDB host name to confirm which database server is connected
        // console.log(`MongoDB Connected: ${connect.connection.host}`)

        // Option 2:
        // Logs a simple success message once the database connection is established
        console.log(`MongoDB Connected`);
    } catch (error) {
        // If an error occurs during the connection process,
        // log the error details for debugging purposes
        console.log(error);

        // Exit the Node.js process with a non-zero exit code (1),
        // indicating that the application failed to start properly
        // This prevents the server from running without a database connection
        process.exit(1);
    }    
};

// Export the connectDB function so it can be imported and used
// in the main server file (e.g., server.js or index.js)
module.exports = connectDB;

