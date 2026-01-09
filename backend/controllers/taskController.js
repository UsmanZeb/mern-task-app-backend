//*********************Imports in CommonJS Format*************************/
const Task = require("../models/taskModel");

//*********************Controller Functions*******************************/
// Create Task (POST request)
// This endpoint receives task data from the client (Insomnia/Postman)
// and saves it into MongoDB
const createTask = async (req, res) =>{
    try {
        // Create a new task document using data from req.body
        const task = await Task.create(req.body);
    
        // Send the created task back as a JSON response
        res.status(200).json(task);
      } catch (error) {
        // If validation or database error occurs, send error message
        res.status(500).json({ msg: error.message });
      }
};

//Get All Tasks
const getTasks = async (req, res) =>{
    try {
    const tasks = await Task.find()
    res.status(200).json(tasks)    
  } catch (error) {
    res.status(500).json({msg: error.message})    
  }    
};

//Get a Single Task
const getTask = async (req, res) =>{   
    /*console.log(req.params);
    res.send("Get a Single Task");*/    
    try {
        const {id} = req.params;
        const task = await Task.findById(id);

        if(!task){
            return res.status(404).json(`No Task with Id: ${id}`)
        }

        res.status(200).json(task);
        
    } catch (error) {
        res.status(500).json({msg: error.message});          
    } 
};

//Delete a Task
const deleteTask = async (req,res) =>{
  try {
        const {id} = req.params;
        const task = await Task.findByIdAndDelete(id);

        if(!task){
            return res.status(404).json(`No Task with Id: ${id}`)
        }

        //res.status(200).json(task);
        res.status(200).send("Task Deleted");
        
    } catch (error) {
        res.status(500).json({msg: error.message});          
    } 
};

//Update a Task--->PUT
const updateTask = async (req, res) => {
    try {
        const {id} = req.params;
        const task = await Task.findByIdAndUpdate(
            {_id: id},
             req.body, 
             {new: true, runValidators: true},  //also make the validations to true           
        );

        if(!task){
            return res.status(404).json(`No Task with Id: ${id}`)
        }

        res.status(200).json(task)
    } catch (error) {
        res.status(500).json({msg: error.message});        
    }
};


//*********************Exports in ES6 Format*************************/
module.exports = {
    createTask,
    getTasks,  
    getTask, 
    deleteTask,
    updateTask,
}
