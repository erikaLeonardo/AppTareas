import React from "react";
import { TodoContext } from "../TodoContext";

function TodoForm () {
    const {
        addTodo,
        setOpenModal
    } = React.useContext(TodoContext);

    const [newTodoValue, setNewTodoValue] = React.useState('');

    const onSubmit = (event) => {
        event.preventDefault();
        addTodo(newTodoValue);
        setOpenModal(false);
    };

    const onCancel = (event) => {
        setOpenModal(false);
    };

    const onChange = (event) => {
        setNewTodoValue(event.target.value);
    };

    return (
    // <form>
    //     <labe>Escribe tu nuevo TODO</labe>
    //     <textarea
    //     placeholder="Cortar cebolla"/>
    //     <div class="modal__actions">
    //         <a class="btn btn--ghost" href="#close">Cancelar</a>
    //         <button class="btn" type="submit">Guardar</button>
    //     </div>
    // </form>
    <div id="addTaskModal" class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal__backdrop" aria-hidden="true"></div>
        <div class="modal__card">
            <h2 id="modal-title">Agregar tarea</h2>
            <form class="modal__form" onSubmit={onSubmit}>
                <textarea 
                    placeholder="Cortar cebolla"
                    value={newTodoValue}
                    onChange={onChange}
                />
                <div class="modal__actions">
                    <button 
                        type="button" 
                        class="btn btn--ghost"
                        onClick={onCancel}
                    >Cancelar</button>
                    <button type="submit" class="btn">Guardar</button>
                </div>
            </form>
            <button class="modal__close" aria-label="Cerrar modal" onClick={onCancel}>×</button>
        </div>
    </div>
    );
}

export { TodoForm };