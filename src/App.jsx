import { useState } from 'react';
import './App.css';

import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import SearchBar from './components/SearchBar';

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);

  const addProduct = (newProduct) => {
    setProducts([
      ...products,
      {
        ...newProduct,
        id: Date.now()
      }
    ]);
  };

  const deleteProduct = (id) => {
    if (window.confirm('Deseja excluir este produto?')) {
      setProducts(
        products.filter(product => product.id !== id)
      );
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  const updateProduct = (updatedProduct) => {
    setProducts(
      products.map(product =>
        product.id === updatedProduct.id
          ? updatedProduct
          : product
      )
    );

    setEditingProduct(null);
  };

  const filteredProducts = products.filter(product =>
    product.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <header>
    <h1>TechPorto - Cadastro de Produtos</h1>
  <p>Painel premium de inventário tecnológico</p>
      </header>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <ProductForm
        addProduct={addProduct}
        updateProduct={updateProduct}
        editingProduct={editingProduct}
      />

      <ProductList
        products={filteredProducts}
        onEdit={handleEdit}
        onDelete={deleteProduct}
      />
    </div>
  );
}

export default App;