import ItemListContainer from './componentes/ItemListContainer/ItemListContainer';
import NavBar from './componentes/NavBar/NavBar';
import { Route, Routes } from 'react-router';
import ItemDetailContainer from './componentes/ItemDetailContainer/ItemDetailContainer'

export default function App() {
  return (
    <>
      <NavBar />
    
      <Routes>
        
        {/* Todos los productos */}
        <Route path="/" element={<ItemListContainer/>}/>

        {/* Listado por categorias */}
        <Route path="/categorias/:categoriaId" element={<ItemListContainer />} />

        {/* Por subcategoría */}
        <Route path="/categorias/:categoriaId/:subcategoriaId" element={<ItemListContainer />} />

        {/* Detalle producto */}
        <Route path="/detalle/:id" element={<ItemDetailContainer />} />

        <Route path="/carrito" element={<p>Soy la pagina de carrito</p>}/>
      </Routes>
    </>
  );
}