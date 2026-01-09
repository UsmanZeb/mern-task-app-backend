// Import the Mongoose library
// Mongoose is an ODM (Object Data Modeling) tool that helps
// a Node.js / Express application interact with MongoDB
const mongoose = require("mongoose");

// Create a Mongoose Schema
// A schema defines the structure (shape) of documents
// that will be stored in a MongoDB collection
const taskSchema = mongoose.Schema(
    {
        // "name" field for the task
        // This will be stored as a string in MongoDB
        name: {
            type: String, // Data type of the field
            required: [true, "Please add a task"] 
            // "required" means this field must be provided
            // If not provided, MongoDB will throw this custom error message
        },

        // "completed" field to track task status
        completed: {
            type: Boolean, // true or false value
            required: true, // This field must exist
            default: false 
            // Default value when a new task is created
            // If not provided, it will be set to false automatically
        },
    },
    {
        // Automatically adds two fields to each document:
        // createdAt → when the document was created
        // updatedAt → when the document was last updated
        timestamps: true
    }
);

// Create a Mongoose Model
// "Task" is the model name
// MongoDB will automatically create a collection named "tasks"
const Task = mongoose.model("Task", taskSchema);

// Export the Task model so it can be used in controllers and routes
module.exports = Task;
