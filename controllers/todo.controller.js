const TodoModel = require('../models/todo.model')

const createTodo = async (req, res, next) => {
    try {
        const createdModel = await TodoModel.create(req.body)
        res.status(201).json(createdModel)
    } catch (error) {
        next(error)
    }
} 

const getTodos = async (req, res, next) => {
    try {
        const todos = await TodoModel.find({})
        res.status(200).json(todos)
    } catch (error) {
        next(error)
    }
}  

const getTodoById = async (req, res, next) => {
    try {
        const todo = await TodoModel.findById(req.params.todoId)
        if (todo) {
            res.status(200).json(todo)
        } else {
            res.status(404).json({ message: "Todo not found" })
        }
    } catch (error) {
        next(error)
    }
}  

const updateTodo = async (req, res, next) => {
    try {
        const updatedTodo = await TodoModel.findByIdAndUpdate(
            req.params.todoId,
            req.body,
            { 
                returnDocument: 'after',
                useFindAndModify: false
            }
        )
        if (updatedTodo) {
            res.status(200).json(updatedTodo)
        } else {
            res.status(404).json({ message: "Todo not found" })
        }
    } catch (error) {
        next(error)
    }
}   

module.exports = {
    createTodo,
    getTodos,
    getTodoById,
    updateTodo
} 