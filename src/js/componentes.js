import { Todo, TodoList } from "../classes";
import todosFilters from '../enums/todo-filters';

const todoList = new TodoList();

//nombre referencias html
const elemenntosHtml = {
    divMain: '.main',
    divTodoList: '.todo-list',
    toggleAll: '#toggle-all',
    liTarea: 'li',
    inputToggle: 'input.toggle',
    clearCompletedBtn: '.clear-completed',
    ulFiltros: '.filters',
    anchorFiltros: '.filtro',
    newTodo: '.new-todo',
    toggleTodo: '.toggle',
    destroyTodo: '.destroy',
    editTodo: '.edit',
    editLabelTodo: 'label',
    todoCounter: '.todo-count'
} 

//referencias en el html
const divMain = document.querySelector(elemenntosHtml.divMain);
const divTodoList = document.querySelector(elemenntosHtml.divTodoList);
const toggleAll = document.querySelector(elemenntosHtml.toggleAll);
const clearCompletedBtn = document.querySelector(elemenntosHtml.clearCompletedBtn);
const ulFiltros = document.querySelector(elemenntosHtml.ulFiltros);
const filtros = document.querySelectorAll(elemenntosHtml.anchorFiltros);
const newTodo = document.querySelector(elemenntosHtml.newTodo);
const todoCounter = document.querySelector(elemenntosHtml.todoCounter);

/**
 * 
 * @param {Todo} todo tarea a crear
 * @throws {Error} Si la tarea está vacía, se lanza un error
 * @returns {HTMLElement} Elemento HTML de la tarea creada
 * @description Crea el HTML de una tarea y lo devuelve
 */
const crearTodoHtml = ( todo ) => {
    if (!todo) {
        throw new Error('La tarea no puede estar vacía');
    }

    const htmlTodo = `
    <li class="${ (todo.completada) ? 'completed' : '' }" data-id="${ todo.id }">
        <div class="view">
            <input class="toggle" type="checkbox" ${ (todo.completada) ? 'checked' : '' }>
            <label>${ todo.tarea }</label>
            <button class="destroy"></button>
        </div>
        <input class="edit" value="Create a TodoMVC template">
    </li>`;

    const div = document.createElement('div');
    div.innerHTML = htmlTodo;

    if (divMain.style.display === 'none') {
        divMain.style.display = 'block';
    }

    return div.firstElementChild;
}

/**
 * 
 * @returns {void} 
 * @description Carga la lista de tareas en el HTML y muestra u oculta el botón de eliminar tareas completadas dependiendo de si hay tareas completadas o no
 */
const cargarListaTodos = () => {
    if (todoList.todos.length > 0) {
        todoList.todos.forEach(todo => divTodoList.append(crearTodoHtml(todo)));
    } 
     
    gestionElementosHtml();
}

/**
 * 
 * @returns {void} 
 * @description Muestra u oculta el botón de eliminar tareas completadas dependiendo de si hay tareas completadas o no y actualiza el contador de tareas pendientes
 */
const gestionElementosHtml = () => {
    if (todoList.todos.length === 0) {
        divMain.style.display = 'none';
        clearCompletedBtn.style.display = 'none';
    } else {
        divMain.style.display = 'block';
        clearCompletedBtn.style.display = (todoList.todos.filter(todo => todo.completada).length === 0) ? 'none' : 'block';
    }

    todoCounter.innerHTML = `<strong>${todoList.todos.filter(todo => !todo.completada).length}</strong> ${ (todoList.todos.filter(todo => !todo.completada).length === 1) ? 
        'item' : 'items' } left`;
}

/**
 * 
 * @param {KeyboardEvent} event evento de teclado
 * @throws {Error} Si la tarea está vacía, se lanza un error
 * @throws {Error} Si la tarea ya existe, se lanza un error
 * @returns {void} 
 * @description Escucha el evento de teclado en el input de nueva tarea y crea una nueva tarea si se presiona la tecla Enter
 */
newTodo.addEventListener('keyup', (event) => {
    if (!event.target.value) {
        return;
    }

    if (event.keyCode === 13 && event.target.value.trim().length > 0) {
        if (todoList.todos.filter(todo => todo.tarea.trim().toLowerCase() === event.target.value.trim().toLowerCase()).length > 0) {
            event.target.value = '';
            return;
        }
    
        const tarea = new Todo(event.target.value);
        todoList.nuevoTodo(tarea);
        divTodoList.append(crearTodoHtml(tarea));
        event.target.value = '';
        gestionElementosHtml();
    }
});   

/**
 * 
 * @param {MouseEvent} event evento de click
 * @returns {void} 
 * @description Escucha el evento de click en la lista de tareas y marca una tarea como completada o la elimina dependiendo del elemento clickeado
 */
divTodoList.addEventListener('click', (event) => {
    let id;
    let element;

    if (event.target.classList.contains('toggle') || event.target.classList.contains('destroy')) {
        element = event.target.closest('[data-id]');

        if (!element) {
            return;
        }

        id = element.getAttribute('data-id');
    }

    if (event.target.classList.contains('toggle')) {
        todoList.marcarCompletado(id);
        element.classList.toggle('completed');
    }
    else if (event.target.classList.contains('destroy')) {
        todoList.eliminarTodo(id);
        divTodoList.removeChild(element);
    }

    if (event.target.classList.contains('destroy') || event.target.classList.contains('toggle')) {
       gestionElementosHtml();
    }
});

/**
 * 
 * @param {MouseEvent} event evento de click
 * @returns {void} 
 * @description Escucha el evento de click en el botón de marcar todas las tareas como completadas o no completadas y marca todas las tareas como completadas o no completadas dependiendo del estado del checkbox
 */
toggleAll.addEventListener('click', (event) => {
    const completado = event.target.checked;

    todoList.marcarTodosCompletados(completado);

    divTodoList.querySelectorAll(elemenntosHtml.liTarea).forEach(li => {
        if (completado) {
            li.classList.add('completed');
        } else {
            li.classList.remove('completed');
        }
    });

    divTodoList.querySelectorAll(elemenntosHtml.inputToggle).forEach(input => {
        input.checked = completado;
    });

    gestionElementosHtml();    
});

/**
 * 
 * @param {MouseEvent} event evento de click
 * @returns {void} 
 * @description Escucha el evento de doble click en una tarea y permite editarla
 */
divTodoList.addEventListener('dblclick', (event) => {
    const element = event.target.closest('[data-id]');
    if (!element) {
        return;
    }
    
    const id = element.getAttribute('data-id'); 
    const todo = todoList.getTodoById(id);

    if (!todo) {
        return;
    }

    element.classList.add('editing');
    const inputEdit = element.querySelector(elemenntosHtml.editTodo);

    inputEdit.value = todo.tarea;
    inputEdit.focus();

    /**
     * @param {KeyboardEvent} event evento de teclado
     * @throws {Error} Si la tarea está vacía, se lanza un error
     * @returns {void} 
     * @description Escucha el evento de teclado en el input de edición de tarea y modifica la tarea si se presiona la tecla Enter o cancela la edición si se presiona la tecla Escape  
     */
    inputEdit.addEventListener('keyup', (event) => {
        if (event.keyCode === 13 && event.target.value.trim().length > 0) {
            todoList.modificarTodo(id, event.target.value);
            element.querySelector(elemenntosHtml.editLabelTodo).textContent = event.target.value;
            element.classList.remove('editing');
        }

        if (event.keyCode === 27) {
            element.classList.remove('editing');
        }

    });
});

clearCompletedBtn.addEventListener('click', () => {
    todoList.borrarCompletados();

    divTodoList.querySelectorAll(elemenntosHtml.liTarea).forEach(li => {
        if (li.classList.contains('completed')) {
            divTodoList.removeChild(li);
        }
    });

    gestionElementosHtml();    
});

ulFiltros.addEventListener('click', (event) => {
    if (!event.target.text) {
        return;
    }

    if (!event.target.classList.contains('filtro')) {
        return;
    }

    filtros.forEach(filtro => filtro.classList.remove('selected'));
    event.target.classList.add('selected');

    const filtro = event.target.getAttribute('data-filter');

    divTodoList.querySelectorAll(elemenntosHtml.liTarea).forEach(li => {
        li.classList.remove('hidden');
        const completada = li.classList.contains('completed');

        switch (filtro) {
            case todosFilters.COMPLETED:
                if (!completada) {
                    li.classList.add('hidden');
                }
                break;
            case todosFilters.PENDING:
                if (completada) {
                    li.classList.add('hidden');
                }
                break;
            case todosFilters.ALL:
                // No action needed, show all
                break;
        }
    });
});

export {
    crearTodoHtml,
    cargarListaTodos
}
