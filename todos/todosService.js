import todoModel from "./todosModel.js";

export const createTodo = async (todo) => {
    try {
        const existingToDo= await todoModel.
        findOne({title:todo.title});
        if(existingToDo){
            throw new Error("Already a ToDo with same title exists")
        }else{
            const newToDo=await todoModel.create(todo);
            return newToDo;
        }
    } catch (error) {
        throw new Error(error.message)
    }
}

export const getAllToDos=async(page=1)=>{
    try {
        const limit=5;
        const skip=(page-1)*5;
       const pagewiseTodo= await todoModel.aggregate([
        {
            $sort:{createdAt:-1}
        },
        {$facet : {
            todos:[
                {$skip:skip},
                {$limit:limit}
                
            ],
            totalCount : [
               { $count:"count" }
            ]
        }
    }
       ])

       return {
        todos:pagewiseTodo[0].todos,
        totalRecords:pagewiseTodo[0].totalCount[0]?.count || 0,
        totalPages : Math.ceil((pagewiseTodo[0].totalCount[0]?.count || 0 )/limit),
        currentPage:page
       }
    } catch (error) {
        throw new Error(error.message)
    }  
}

export const deleteToDoById=async(id)=>{
    try {
        const deletedTodo = await todoModel.findByIdAndDelete(id);
        return deletedTodo;
    } catch (error) {
        throw new Error(error.message)
     }  
    }

   export const updateToDoById=async(id,todo)=>{
        try {
            const updatedTodo=await todoModel.findByIdAndUpdate(id,todo,{new:true});
            return updatedTodo;
        } catch (error) {
            throw new Error(error.message)
        }   
}