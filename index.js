const express = require("express");
const cors = require('cors')
const app = express();
const PORT = 3000;

app.use(express.json());

let tasks = [];

//create task
app.post('/tasks', (req, res) =>{
    const  { title, description , duedate} = req.body;
    if(!title) {
    res.status(400).json({message: "Title is required"});
}
    const newTask = {
        id : Date.now(),
        title ,
        description : description || "",
        dueDate : duedate || '',
        status: 'pending',
    };
    tasks.push(newTask);
    res.status(201).json(newTask);

});

// get all task
    app.get('/tasks',(req, res)=>{
        let filtered = [...tasks];
        if( req.query.status){
            filtered = filtered.filter(task => task.status === req.query.status);

        }
        res.json(filtered);
    })
    // delete
    app.delete('/tasks/:id',(req, res )=>{
        const id = Number(req.params.id);

        const initLengeth = tasks.length;

        tasks = tasks.filter(task => task.id !== id);

        if(tasks.length === initLengeth){
            return res.status(404).json({message: "Task not found"});
        }

        res.json({message: "Task deleted successfully"});
    })


    




app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})


