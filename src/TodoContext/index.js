import React from "react";
import { useLocalStorage } from "./useLocalStorage";

const TodoContext = React.createContext();

function TodoProvider({ children }) {

    // Estado para contar todos
    const {
        item: todos, 
        saveItem: saveTodos, 
        loading, 
        error,
    } = useLocalStorage('TODOS_V1', []);
    // Estado para buscar todos desde la entrada del input
    const [searchValue, setSearchValue] = React.useState(''); 
    const [openModal, setOpenModal] = React.useState(false);
    // Estados derivados
    const completedTodo = todos.filter(
        todo => !!todo.completed
    ).length;
    const totalTodos = todos.length;
      // Creando un estado derivado a partir de un estado de todos filtrando para que devuelva todas las coincidencias
    const searchedTodos = todos.filter(
        (todo) => {
        const todoText = todo.text.toLowerCase();
        const searchText = searchValue.toLowerCase();
        return todoText.includes(searchText);
        }
    );

    const addTodo = (text) => {
        const newTodos = [...todos];
        newTodos.push({
            text,
            completed: false,
        });
        saveTodos(newTodos);
    };
    
    const completeTodo = (text) => {
        // Nueva vairble es iagula a una copioa del array de todos
        const newTodos = [...todos];
        const todoIndex = newTodos.findIndex(
            (todo) => todo.text === text
        );
        newTodos[todoIndex].completed = true;
        saveTodos(newTodos);
    };
    
    const deleteTodo = (text) => {
        // Nueva vairble es iagula a una copioa del array de todos
        const newTodos = [...todos];
        const todoIndex = newTodos.findIndex(
            (todo) => todo.text === text
        );
        newTodos.splice(todoIndex, 1);
        saveTodos(newTodos);
    };

    return (
        <TodoContext.Provider value={{
            loading,
            error,
            completedTodo,
            totalTodos,
            searchValue,
            setSearchValue,
            searchedTodos,
            completeTodo,
            deleteTodo,
            openModal,
            setOpenModal,
            addTodo,
        }}>
            {children}
        </TodoContext.Provider>
    );
    
}


export { TodoContext, TodoProvider };