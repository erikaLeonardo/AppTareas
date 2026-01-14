import React from "react";
import { TodoContext } from "../TodoContext";

function TodoCounter(){
    const {
        completedTodo,
        totalTodos,
    } = React.useContext(TodoContext)
    return(
        <h2 className="app__subtitle" aria-live="polite">
            Has completado {completedTodo} de {totalTodos} TODOS
        </h2>
    );
}

export { TodoCounter }