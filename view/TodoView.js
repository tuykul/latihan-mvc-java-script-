class TodoView{
    static message(msg){
        console.log(msg)
    }
    static show(todos){
        // console.log(todos)
        console.log("todo list:")
        todos.forEach(todo => {
            const {id, task, status} = todo
            if(status){
                console.log(`${id}. [x] ${task}`)
            }  else{
                console.log(`${id}. [ ] ${task}`)
            }
        });
    }
}

module.exports = TodoView