import { createTodo, deleteToDoById, getAllToDos, updateToDoById } from "./todosService.js";

export const addToDo=async(req,res)=>{
    try {

        const todo=await createTodo({...req.body,userId:req.user.id});
        
        res.status(200).json({
            success:true,
            message:"ToDo created successfully",
            data:todo,
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:"todo error adding " || error.message
        })
    }
}


export const getToDos=async(req,res)=>{
    try {
        const todos=await getAllToDos();
        res.status(200).json({
            success:true,
            message:"ToDos retrieved successfully",
            data:todos,
        })
    } catch (error) {
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}



export const deleteToDo=async(req,res)=>{
    try {
        const id=req.params.id; 
        await deleteToDoById(id);
        res.status(200).json({
            success:true,
            message:"ToDo deleted successfully",
        })
    } catch (error) {
        res.status(400).json({
            success:false,  
            message:error.message
        })
    }   
} 


export const updateToDo=async(req,res)=>{
    try {
        await updateToDoById(req.params.id,req.body);
        res.status(200).json({
            success:true,
            message:"ToDo updated successfully",
        })  
    } catch (error) {
        throw new Error(error.message)
    }
}