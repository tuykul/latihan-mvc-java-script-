const { parse } = require('path')
const { json } = require('sequelize')

const comand = process.argv[2]
const params = process.argv.slice(3)
const TodoController = require('./controller/TodoController')
const TodoView = require('./view/TodoView')

switch(comand){
    case "show":
        TodoController.show()
        break
    case "add":
        TodoController.add(params)
        break
    case "update":
        // console.log("Tampilan Update")
        TodoController.update(params)
        break 
    case "delete":
        // console.log("Tampilan Delete")
        TodoController.delete(params)
        break
    default:
        // console.log("Masukkan command yang benar")
        TodoController.message("Masukkan command yang benar")
}