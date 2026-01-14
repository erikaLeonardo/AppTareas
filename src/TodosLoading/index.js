import './TodosLoading.css';

function TodosLoading() {

    return (
        <div className="loader-backdrop">
            <div className="loader-card">
                <div className="loader-orb" />
                <p className="loader-text">Cargando tus tareas...</p>
            </div>
        </div>
    );
}

export { TodosLoading };