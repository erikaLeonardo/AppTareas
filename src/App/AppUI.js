import { TodoCounter } from '../TodoCounter';
import { TodoSearch } from '../TodoSearch';
import { TodoList } from '../TodoList';
import { TodoItem } from '../TodoItem';
import { TodosLoading } from '../TodosLoading';
import { TodosErrors } from '../TodosErrors';
import { EmptyTodos } from '../EmptyTodos';
import { CreateTodoButton } from '../CreateTodoButton';
import { Modal } from '../Modal';
import { TodoForm } from '../TodoForm';
import { TodoContext } from '../TodoContext';
import React from 'react';

function AppUI() {
    const {
        loading,
        error,
        searchedTodos,
        completeTodo,
        deleteTodo,
        openModal,
        setOpenModal,
    } = React.useContext(TodoContext);

    return (
        <>
            <main className='app' aria-labelledby='app-title'>
                <header className='app__header'>
                    <h1 id="app-title">Organiza tus tareas pendientes...</h1>
                    {/* Enviamos propiedades */}
                    <TodoCounter /> 
                </header>
                <TodoSearch />

                <TodoList>
                    {loading && <h3><TodosLoading /></h3>}
                    {error && <h3><TodosErrors/></h3>}
                    {(!loading && searchedTodos.lenght === 0) && <p><EmptyTodos/></p>}
                    {searchedTodos.map(todo => (
                        <TodoItem 
                        // Enviamos las props para cada componente que se va a retornar
                        key={todo.text}
                        text={todo.text}
                        completed={todo.completed}
                        // Encapsular las funciones en otra funcion para que React la puede ejecutar cuando se neceite
                        onComplete={() => completeTodo(todo.text)}
                        onDelete={() => deleteTodo(todo.text)}
                        />
                    ))}
                </TodoList>


                <CreateTodoButton setOpenModal={setOpenModal}/>

                {openModal && (
                    <Modal>
                        <TodoForm />
                    </Modal>
                )}
            </main>
        </>
    );
}

export { AppUI };