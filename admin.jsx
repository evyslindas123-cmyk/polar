import { useState } from 'react';
import productList from '../utils/data';
import ProductCard from '../components/ProductCard';
import LoginModal from '../components/LoginModal';
import PaymentOptions from '../components/PaymentOptions';

export default function AdminPanel() {
  const [isLogged, setIsLogged] = useState(false);
  const [products, setProducts] = useState(productList);
  const [payments, setPayments] = useState([
    { tipo: 'Pix', img: '/qrpix.png' },
    { tipo: 'Cartão', img: '/cartao.png' },
    { tipo: 'Dinheiro', img: '/dinheiro.png' }
  ]);
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [bio, setBio] = useState(selectedProduct.bio);

  function handleLogin(senha) {
    if (senha === 'hevelyn12%') {
      setIsLogged(true);
    } else {
      alert('Senha incorreta!');
    }
  }

  function updateProductBio(id, newBio) {
    setProducts(
      products.map(prod =>
        prod.id === id ? { ...prod, bio: newBio } : prod
      )
    );
  }

  if (!isLogged) {
    return <LoginModal onLogin={handleLogin} />;
  }

  return (
    <div className="main-bg">
      <header className="header admin">
        <h1>Painel Administrativo</h1>
      </header>
      <section>
        <h2>Produtos</h2>
        {products.map(prod => (
          <div key={prod.id} style={{ marginBottom: 30 }}>
            <ProductCard product={prod} onSelect={() => setSelectedProduct(prod)} />
            <div>
              <label>Bio do produto:</label>
              <textarea
                value={prod.bio}
                onChange={e => updateProductBio(prod.id, e.target.value)}
                className="input"
              />
              {/* Foto: poderia vir do upload local */}
            </div>
          </div>
        ))}
      </section>
      <section>
        <h2>Formas de Pagamento (QR/manual)</h2>
        {payments.map((p, i) => (
          <div key={i} className="input-payment">
            <img src={p.img} style={{ width: 90, borderRadius: 8 }} />
            <span>{p.tipo}</span>
          </div>
        ))}
        {/* Aqui iria o componente de upload manual das imagens dos métodos */}
      </section>
    </div>
  );
}