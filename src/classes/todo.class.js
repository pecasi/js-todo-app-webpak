
class Todo {
    /**
     * 
     * @param {Object} param0 
     * @param {String} param0.tarea tarea de la tarea a crear
     * @param {Number|String} param0.id id de la tarea a crear
     * @param {Boolean} param0.completada estado de la tarea a crear
     * @param {Date} param0.creada fecha de creación de la tarea a crear
     * @returns {Todo} Instancia de Todo creada a partir del JSON
     * @description Crea una instancia de Todo a partir de un objeto JSON, asignando cada propiedad del JSON a la propiedad correspondiente de la instancia de Todo creada
     */
    static fromJson( { tarea, id, completada, creada } ) {
        const tempTodo = new Todo( tarea );
        tempTodo.id = id;
        tempTodo.completada = completada;
        tempTodo.creada = new Date(creada);
        return tempTodo;
    }   

    constructor(tarea) {
        this.tarea = tarea;
        this.id = new Date().getTime();
        this.completada = false;
        this.creada = new Date();
    }
}

export default Todo;