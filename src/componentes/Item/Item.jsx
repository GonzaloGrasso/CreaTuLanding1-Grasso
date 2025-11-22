import React from 'react'
import "./Item.css"
import { Link } from 'react-router'

const Item = ({id, nombre, precio, img}) => {
  return (
    <div className="cardProducto" id={id}>
      <img src={img} alt={nombre} />
      <h3>{nombre}</h3>
      <p>Precio: ${precio}</p>
      <button>
        <Link to={`/detalle/${id}`}>Ver detalle</Link>
      </button>
      <button>Agregar al carrito</button>
    </div>
  )
}

export default Item