export default function ProductCard({ product, onSelect }) {
  return (
    <div className="product-card" onClick={onSelect} style={{ cursor: "pointer" }}>
      <img src={product.image} alt={product.name} className="product-img" style={{ width:120, borderRadius:12, marginBottom:12 }} />
      <h3>{product.name}</h3>
      <p>{product.bio}</p>
    </div>
  );
}