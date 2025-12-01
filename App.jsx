import React, { useState, useEffect } from "react";

export default function App() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addSold = (id) => {
    setProducts(prev =>
      prev.map(p => p.id === id && p.stock > 0
        ? { ...p, vendidos: p.vendidos + 1, stock: p.stock - 1 }
        : p
      )
    );
  };

  const addProduct = () => {
    const name = prompt("Nombre del producto:");
    const stock = Number(prompt("Stock inicial:"));
    const costo = Number(prompt("Costo por unidad:"));
    const precioVenta = Number(prompt("Precio de venta:"));
    if (!name || !stock || !costo || !precioVenta) return;

    setProducts(prev => [
      ...prev,
      { id: Date.now(), name, stock, costo, precioVenta, vendidos: 0 }
    ]);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Control de Stock</h1>

      <button onClick={addProduct}>Agregar producto</button>

      {products.map(p => {
        const gananciaUnidad = p.precioVenta - p.costo;
        const gananciaTotal = gananciaUnidad * p.vendidos;
        return (
          <div key={p.id} style={{ marginTop: 20, border: "1px solid #ccc", padding: 10 }}>
            <h2>{p.name}</h2>
            <p>Stock: {p.stock}</p>
            <p>Vendidos: {p.vendidos}</p>
            <p>Ganancia Total: ${gananciaTotal}</p>
            <button onClick={() => addSold(p.id)}>+ Vendido</button>
          </div>
        );
      })}
    </div>
  );
}
