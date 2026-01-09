//*********************Imports in CommonJS Format*************************/
// Import the Express framework
// Express is used to create the web server and define API routes
const express = require("express");

//Import "taskController"
const { createTask, getTasks, getTask, deleteTask, updateTask } = require("../controllers/taskController");

// Import Router
const router = express.Router();

//****************************Routes*********************************/
//These routes could be refactor by watching Viseo#21 but I am not doing this at the moment and will do accordingly
router.post("/api/tasks", createTask); 
router.get("/api/tasks", getTasks);
router.get("/api/task/:id", getTask);   //search by Id params
router.delete("/api/task/:id", deleteTask);
router.put("/api/task/:id", updateTask);
router.patch("/api/task/:id", updateTask);  //No need to create an new Arrow function as old updateTask function can be used for this purpose

//******************Export in ES6 Format***********************/
module.exports = router
