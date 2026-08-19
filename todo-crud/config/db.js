import mongoose from "mongoose";

export const connectDB = async () => {

    try{
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: "todo_db"
        });
        
        console.log("MongoDB connected successfully");

    }catch(error){
        console.log("error in connection");
        console.error(error.message);
        process.exit(1);
    }
};



// mongodb+srv://<db_username>:<db_password>@todo-crud.pgud6lf.mongodb.net/?appName=todo-crud
// mongodb+srv://<db_username>:amtEf2hQlbSt9Sot@todo-crud.pgud6lf.mongodb.net/?appName=todo-crudn