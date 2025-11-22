import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { getProductos, getProductosPorCategoria, getProductosPorCategoriaYSubcategoria  } from "../../asyncmock";
import ItemList from "../ItemList/ItemList"
import "./ItemListContainer.css"

export default function ItemListContainer() {
    const [productos, setProductos] = useState([])
    const [titulo, setTitulo] = useState("Camisetas");
    const {categoriaId, subcategoriaId } = useParams();

     useEffect(() => {
    if (categoriaId && subcategoriaId) {
      getProductosPorCategoriaYSubcategoria(categoriaId, subcategoriaId)
        .then((respuesta) => {
          setProductos(respuesta);

          let categoria = categoriaId === "actuales" ? "Camisetas actuales" : "Camisetas retro";
          let subcategoria = "";

          if (subcategoriaId === "sudamericanas") subcategoria = " – Sudamericanas";
          if (subcategoriaId === "europeas") subcategoria = " – Europeas";
          if (subcategoriaId === "selecciones") subcategoria = " – Selecciones";

          setTitulo(categoria + subcategoria);
        })
        .catch((error) => console.log(error));
    }
    else if (categoriaId) {
      getProductosPorCategoria(categoriaId)
        .then((respuesta) => {
          setProductos(respuesta);

          if (categoriaId === "actuales") setTitulo("Camisetas actuales");
          else if (categoriaId === "retro") setTitulo("Camisetas retro");
          else setTitulo("Camisetas");
        })
        .catch((error) => console.log(error));
    }
    else {
      getProductos()
        .then((respuesta) => {
          setProductos(respuesta);
          setTitulo("Camisetas");
        })
        .catch((error) => console.log(error));
    }
  }, [categoriaId, subcategoriaId]);

  return (
    <>
      <h2 className="titulo-seccion">{titulo}</h2>
      <ItemList productos={productos} />
    </>
  );
}