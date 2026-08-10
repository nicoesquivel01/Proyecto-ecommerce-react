import "../styles/productos.css"
import { Link } from "react-router-dom";


function Card({producto}) {



    return( 
    <div className="product-card">
        <h1>{producto.name}</h1>
        <p>{producto.description}</p>
        <img src={producto.imagen}/>
        <p>{producto.price} $</p>
        <Link to={"/productos/" + producto.id}> <button >Mas informacion</button></Link>
    </div>)
}

export default Card;