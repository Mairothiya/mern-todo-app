import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema(
    {
        title :{
            type : String,
            required:[true,"title is required"]
        },
        description :{
            type : String,
            default : ""
        },
        iscompleted :{
            type : Boolean,
            default : false
        }
    },
    {timestamps:true}
);

export default mongoose.model("todo",todoSchema);