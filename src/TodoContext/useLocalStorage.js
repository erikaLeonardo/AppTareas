import React from "react";

// Custom Hook: Toda la logica para el localStorage para que App solo lo consuma
function useLocalStorage(itemName, initialValue) {
    // Estado para trabajr cualqueir contenido para localStorage
    const [item, setItem] = React.useState(initialValue);
    // Efecto de carga
    const [loading, setLoading] = React.useState(true);
    // Efecto de error
    const [error, setError] = React.useState(false);

    //Encapsulamos
    React.useEffect(() => {
        setTimeout(() => {
            try {
                const localStorageItem = localStorage.getItem(itemName);
        
                let parsedItem;
                
                if (!localStorageItem) {
                    localStorage.setItem(itemName, JSON.stringify(initialValue));
                    parsedItem = initialValue
                } else {
                    parsedItem = JSON.parse(localStorageItem);
                    setItem(parsedItem);
                }

                setLoading(false);
            } catch(error) {
                setLoading(false);
                setError(true);
            }
        }, 2000);
    }, []);


    // Funcion para guardar los todos en el estado y en localStrorage haciendo persistencia
    const saveItem = (newItem) => {
        localStorage.setItem(itemName, JSON.stringify(newItem));
        setItem(newItem);
    }

    // Si se retornan mas de dos elementos desde un custom hook,
    // es mejor retornar un array
    return {
        item, 
        saveItem, 
        loading, 
        error,
    };
}

export { useLocalStorage };

// const defaultArrays = [
//   {text: 'Aprender React.js', completed: true},
//   {text: 'Jugar ajedrez como un pro', completed: false},
//   {text: 'Obtener ingles B2', completed: false},
//   {text: 'Caminar en el agua', completed: false},
//   {text: 'Usar estados derivados', completed: true}
// ];
// localStorage.setItem('TODOS_V1', JSON.stringify(defaultArrays));
// localStorage.removeItem('TODOS_V1');