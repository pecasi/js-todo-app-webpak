import Todo from "./todo.class";

class TodoList {
    /**
     * 
     * @param {object} json 
     * @returns {TodoList} Instancia de TodoList creada a partir del JSON
     * @description Crea una instancia de TodoList a partir de un objeto JSON, convirtiendo cada tarea del JSON en una instancia de Todo y agregándola a la lista de tareas de la instancia de TodoList creada
     */
    static fromJson( json ) {
        const todoList = new TodoList();
        json.forEach( item => todoList.nuevoTodo( Todo.fromJson(item) ) );
        return todoList;
    }

    constructor() {
        this.todos = this.getTodos() || [];
    }

    /**
     * 
     * @param {Todo} tarea tarea a agregar a la lista de tareas
     * @throws {Error} Si la tarea está vacía, se lanza un error
     * @return {void} 
     * @description Agrega una tarea a la lista de tareas y la guarda en el local storage
     */
    nuevoTodo(tarea) {
        if (!tarea) {
            throw new Error('La tarea no puede estar vacía');
        }

        this.todos.push(tarea);
        this.guardarLocalStorage();
    }

    /**
     * 
     * @param {Number|String} id 
     * @param {String} nuevaTarea 
     * @throws {Error} Si el id no es válido, se lanza un error
     * @throws {Error} Si la nueva tarea está vacía, se lanza un error
     * @return {void} 
     * @description Modifica una tarea de la lista de tareas y la guarda en el local storage
     */
    modificarTodo(id, nuevaTarea) {
        if (!id) {
            throw new Error('El id no puede estar vacío');
        }
        if (!nuevaTarea) {
            throw new Error('La nueva tarea no puede estar vacía');
        }

        this.todos = this.getTodos();
        id = (typeof id === 'number') ? id : parseInt(id);
        const todoIndex = this.todos.findIndex(todo => todo.id === id);

        if (todoIndex === -1) {
            throw new Error('El id no es válido');
        }

        this.todos[todoIndex].tarea = nuevaTarea;
        this.guardarLocalStorage();
    }

    /**
     * 
     * @param {String|Number} id id de la tarea a eliminar
     * @throws {Error} Si el id no es válido, se lanza un error
     * @return {void} 
     * @description Elimina una tarea de la lista de tareas y la guarda en el local storage 
     */
    eliminarTodo(id) {
        if (!id) {
            throw new Error('El id no puede estar vacío');
        }

        id = (typeof id === 'number') ? id : parseInt(id);
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.guardarLocalStorage();
    }

    /**
     * 
     * @param {String|Number} id id de la tarea a marcar
     * @throws {Error} Si el id no es válido, se lanza un error
     * @return {void} 
     * @description Marca una tarea como completada o no completada y la guarda en el local storage
     */
    marcarCompletado(id) {
        if (!id) {
            throw new Error('El id no puede estar vacío');
        }

        this.todos = this.getTodos();
        id = (typeof id === 'number') ? id : parseInt(id);
        const todoIndex = this.todos.findIndex(todo => todo.id === id);

        if (todoIndex === -1) {
            throw new Error('El id no es válido');
        }

        this.todos[todoIndex].completada = !this.todos[todoIndex].completada;
        this.guardarLocalStorage();
    }

    /**
     * 
     * @param {boolean} done valor para marcar todas las tareas como completadas o no completadas
     * @throws {Error} Si el valor está vacío, se lanza un error
     * @throws {Error} Si el valor no es un booleano, se lanza un error
     * @return {void} 
     * @description Marca todas las tareas como completadas o no completadas y las guarda en el local storage
     */
    marcarTodosCompletados(done) {
        if (done === undefined) {
            throw new Error('El valor no puede estar vacío');
        }

        if (typeof done !== 'boolean') {
            throw new Error('El valor debe ser un booleano');
        }

        for (const todo of this.todos) {
            todo.completada = done;
        }
        this.guardarLocalStorage();
    }

    /**
     * @description Elimina todas las tareas completadas de la lista de tareas y las guarda en el local storage
     * @returns {void}
     */
    borrarCompletados() {
        this.todos = this.todos.filter(todo => !todo.completada);
        this.guardarLocalStorage();
    }

    /**
     * @description Guarda la lista de tareas en el local storage
     * @returns {void}
     */
    guardarLocalStorage() {
        localStorage.setItem('todo', JSON.stringify(this.todos));
    }

    /**
     * @description Carga la lista de tareas desde el local storage
     * @returns {void}
     */
    cargarLocalStorage() {
        this.todos = (localStorage.getItem('todo')) ? JSON.parse(localStorage.getItem('todo')) : [];

        this.todos = this.todos.map( Todo.fromJson );

        this.guardarLocalStorage();
    }

    /**
     * 
     * @param {Number|String} id 
     * @returns {Todo} tarea con el id especificado
     * @throws {Error} Si el id no es válido, se lanza un error
     * @throws {Error} Si el id está vacío, se lanza un error
     * @description Devuelve la tarea con el id especificado, si no existe, lanza un error
     */
    getTodoById(id) {
        if (!id) {
            throw new Error('El id no puede estar vacío');
        }

        this.todos = this.getTodos();
        id = (typeof id === 'number') ? id : parseInt(id);
        const todoIndex = this.todos.findIndex(todo => todo.id === id);

        if (todoIndex === -1) {
            throw new Error('El id no es válido');
        }
        return this.todos[todoIndex];
    }

    /**
     * 
     * @returns {Todo[]} Lista de tareas
     * @description Devuelve la lista de tareas cargada desde el local storage
     */
    getTodos() {
        this.cargarLocalStorage(); 
        return this.todos;
    }

}

export default TodoList;