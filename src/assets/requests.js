export const agregarProducto = async (producto) => {
    try {
        const respuesta = await fetch('https://681bcb236ae7c794cf6fd004.mockapi.io/productos', {
            method: "POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(producto)
        });

        if(!respuesta.ok){
            throw new Error("Error al agregar producto");
        }

        return await respuesta.json();

    } catch(error){
        throw error;
    }
}

 