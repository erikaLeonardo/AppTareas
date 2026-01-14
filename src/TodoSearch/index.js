
import React from "react";
import { TodoContext } from "../TodoContext";
function TodoSearch() {
    const {
        searchValue,
        setsearchValue,
    } = React.useContext(TodoContext)

    return (
        <section className="search">
            <div className="search__field">
                <input 
                    id="buscar" 
                    type="search" 
                    placeholder="Buscar tareas…"
                    value={searchValue}
                    onChange={(event) => {
                        setsearchValue(event.target.value);
                    }}
                />
                <label htmlFor="buscar" className="visually-hidden">Buscar tareas</label>
                <svg className="icon icon--search" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10 18a8 8 0 1 1 5.292-14.03L21 9.68 19.586 11.1l-5.71-5.71A6 6 0 1 0 10 16c1.49 0 2.857-.53 3.93-1.414l1.414 1.414A7.963 7.963 0 0 1 10 18Z"/>
                </svg>
            </div>
        </section>
    );
}

export { TodoSearch };