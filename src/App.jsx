import ItemListContainer from './componentes/ItemListContainer/ItemListContainer';
import NavBar from './componentes/NavBar/NavBar';

export default function App() {
  return (
    <>
      <NavBar />
      <ItemListContainer saludo="Bienvenido a GGSports"/>
    </>
  );
}