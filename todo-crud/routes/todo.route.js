import express from 'express';
import {createTodo , getTodos , updateTodo , deleteTodo} from '../controllers/todo.controller.js';

const route = express.Router();

route.get("/",(req,res)=>{
    res.send(`App is running.crud`);
});

route.get("/get", getTodos);

route.put("/update", updateTodo);

//create todo-post api
route.post('/add',createTodo);

route.delete("/delete", deleteTodo);

export default route;