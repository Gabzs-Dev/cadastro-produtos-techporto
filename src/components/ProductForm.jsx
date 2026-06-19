import { useState, useEffect } from 'react';

function ProductForm({
  addProduct,
  updateProduct,
  editingProduct
}) {

  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setCategory(editingProduct.category);
      setPrice(editingProduct.price);
      setStock(editingProduct.stock);
      setDescription(editingProduct.description);
    }
  }, [editingProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validações
    if (!name.trim()) {
      alert('Nome obrigatório');
      return;
    }
    if (!category) {
    alert("Selecione uma categoria válida.");
    return;
    }
    
    if (price <= 0) {
      alert('Preço deve ser maior que zero');
      return;
    }

    if (
    stock === '' ||
    isNaN(stock) ||
    Number(stock) < 0) {
    alert("Informe um estoque válido.");
    return;
    }

    const product = {
      name,
      category,
      price,
      stock,
      description
    };

    if (editingProduct) {
      updateProduct({
        ...product,
        id: editingProduct.id
      });
    } else {
      addProduct(product);
      alert('Produto cadastrado com sucesso!');
    }

    setName('');
    setCategory('');
    setPrice('');
    setStock('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Nome do Produto"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
  
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  required
>
  <option value="">Selecione uma categoria</option>
  <option value="Monitores">Monitores</option>
  <option value="Áudio">Áudio</option>
  <option value="Periféricos">Periféricos</option>
  <option value="Armazenamento">Armazenamento</option>
  <option value="Placas de Vídeo">Placas de Vídeo</option>
  <option value="Processadores">Processadores</option>
      
      </select>

      <input
        type="number"
        placeholder="Preço"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        type="number"
        placeholder="Estoque"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />

      <textarea
        placeholder="Descrição"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">
        {editingProduct ? 'Atualizar' : 'Salvar Produto'}
      </button>

    </form>
  );
}

export default ProductForm;