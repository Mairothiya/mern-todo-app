import Todo from "../models/model.js";

export const createTodo = async(req,res)=>{
    try{
        const {title,description} = req.body;
        // validation
        if(!title || title.trim()===""){
            return res.status(400).json({
                success:false,
                message:"title is required",
            })
        }
        const todo = await Todo.create({
            title,
            description,
        })
        
        return res.status(201).json({
            success:true,
            message:"Todo created successfully",
            todo,
        })
    }catch(error){
        return res.status(500).json({
            success : false,
            message : "internal server error",
            error : error.message,
        })
    }
}

export const getTodos = async (req, res) => {
    try {
        const { search } = req.query;

        let todos;

        if (search) {
            todos = await Todo.find({
                title: { $regex: search, $options: "i" }
            });
        } else {
            todos = await Todo.find();
        }

        return res.status(200).json({
            success: true,
            todos,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "internal server error",
            error: error.message,
        });
    }
};

export const updateTodo = async (req, res) => {
    try {
        const { id, title, description, iscompleted } = req.body;

        const todo = await Todo.findByIdAndUpdate(
            id,
            {
                title,
                description,
                iscompleted
            },
            { returnDocument: "after" }
        );
        console.log("Todo updated successfully");
        return res.status(200).json({
            success: true,
            message: "Todo updated successfully",
            todo
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};

export const deleteTodo = async (req, res) => {
    try {
        const { id } = req.body;

        const todo = await Todo.findByIdAndDelete(id);

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
            
        }

        console.log("Todo deleted successfully");

        return res.status(200).json({
            success: true,
            message: "Todo deleted successfully",
            todo
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
};