function CreateTodoButton({ setOpenModal }) {
    return(
        <button 
            type="button"
            className="fab" 
            onClick={
                () => {
                    setOpenModal(state => !state);
                }
            }>
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 11V4h2v7h7v2h-7v7h-2v-7H4v-2h7Z"/>
            </svg>
        </button>
    );
}

export { CreateTodoButton };