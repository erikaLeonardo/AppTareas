function TodoList({ children }) {
    return(
        <section className="tasks">    
            <ul className="tasklist" id="tasklist">
                {children}
            </ul>
        </section>
    )
}

export { TodoList };