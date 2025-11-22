const misProductos = [
  { id: 1, nombre: "Argentina Retro Local", precio: 50000, img: "/img/argentinaRetroLocal.jpg", categoria: "retro", subcategoria: "selecciones"  },
  { id: 2, nombre: "Argentina Actual Local", precio: 70000, img: "/img/argentinaActualLocal.jpg", categoria: "actuales", subcategoria: "selecciones"  },
  { id: 3, nombre: "Boca Actual Local", precio: 70000, img: "/img/bocaActualLocal.jpg", categoria: "actuales", subcategoria: "sudamericanas"},
  { id: 4, nombre: "Boca Actual Suplente", precio: 70000, img: "/img/bocaActualSuplente.jpg", categoria: "actuales", subcategoria: "sudamericanas" },
  { id: 5, nombre: "Boca Retro Suplente", precio: 60000, img: "/img/bocaRetroSuplente.jpg", categoria: "retro", subcategoria: "sudamericanas" },
  { id: 6, nombre: "River Actual Local", precio: 70000, img: "/img/riverActualLocal.jpg", categoria: "actuales", subcategoria: "sudamericanas" },
  { id: 7, nombre: "River Actual Suplente", precio: 70000, img: "/img/riverActualSuplente.jpg", categoria: "actuales", subcategoria: "sudamericanas" },
  { id: 8, nombre: "River Retro Local", precio: 60000, img: "/img/riverRetroLocal.jpg", categoria: "retro", subcategoria: "sudamericanas"},
  { id: 9, nombre: "Brasil Retro Local", precio: 450000, img: "/img/brasilRetroLocal.jpg", categoria: "retro", subcategoria: "selecciones"},
  { id: 10, nombre: "Milan Retro Suplente", precio: 45000, img: "/img/milanRetroSuplente.jpg", categoria: "retro", subcategoria: "europeas" },
  { id: 11, nombre: "Real Madrid Actual Local", precio: 60000, img: "/img/realActualLocal.jpg", categoria: "actuales", subcategoria: "europeas" },
]

export const getProductos = () => {
        return new Promise((resolve) => {
            resolve(misProductos)
        })
}

export const getProducto = (id) => {
    return new Promise((resolve) => {
        const producto = misProductos.find(item => item.id == id)
        resolve(producto)
    })
}

export const getProductosPorCategoria = (categoria) => {
  return new Promise((resolve) => {
    const productosFiltrados = misProductos.filter(
        (item) => item.categoria === categoria
    );
    resolve(productosFiltrados);;
  });
};

export const getProductosPorCategoriaYSubcategoria = (categoria, subcategoria) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const productosFiltrados = misProductos.filter(
        (item) => item.categoria === categoria && item.subcategoria === subcategoria
      );
      resolve(productosFiltrados);
    }, 500);
  });
};