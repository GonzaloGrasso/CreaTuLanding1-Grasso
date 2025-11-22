import React from 'react'
import "./ItemDetail.css";

const ItemDetail = ({ id, nombre, precio, img }) => {
  return (
    <div className="contenedorDetalle">
      <div className="detalle-img">
        <img src={img} alt={nombre} />
      </div>
      <div className="detalle-info">
        <h2>{nombre}</h2>
        <h3>${precio}</h3>
        <p>Descripción del producto</p>
        <button>Agregar al carrito</button>
      </div>
    </div>
  );
};

export default ItemDetail;