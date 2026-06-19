function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="card">

      <h3>{product.name}</h3>

      <p>Categoria: {product.category}</p>

      <p>Preço: R$ {product.price}</p>

      <p>Estoque: {product.stock}</p>

      <p>{product.description}</p>

      <button onClick={() => onEdit(product)}>
        Editar
      </button>

      <button onClick={() => onDelete(product.id)}>
        Excluir
      </button>

    </div>
  );
}

export default ProductCard;