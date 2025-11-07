import { useState } from 'react';
import productList from '../utils/data';
import ProductCard from '../components/ProductCard';
import PaymentOptions from '../components/PaymentOptions';
import WhatsAppImage from '../components/WhatsAppImage';

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(productList[0]);
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('');
  const [showPayment, setShowPayment] = useState(false);

  return (
    <div className="main-bg">
      <header className="header">
        <h1 className="title">Evys Lindas – Elegância Roxa & Azul</h1>
      </header>
      <section className="products-section">
        {productList.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={() => {
              setSelectedProduct(product);
              setShowPayment(true);
            }}
          />
        ))}
      </section>
      {showPayment && (
        <section className="buy-box">
          <h2>Comprar: {selectedProduct.name}</h2>
          <div>
            <label>Endereço de entrega:</label>
            <input
              className="input"
              type="text"
              value={address}
              onChange={e => setAddress(e.target.value)}
              placeholder="Digite seu endereço completo"
            />
          </div>
          <PaymentOptions
            onSelectPayment={setPayment}
            selected={payment}
          />
          {payment && (
            <div className="whatsapp-box">
              <h3>Envie o comprovante de pagamento:</h3>
              <a
                href={`https://wa.me/5511951593078?text=Comprovante+Produto+${selectedProduct.name}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppImage />
              </a>
            </div>
          )}
        </section>
      )}
      <style jsx global>{`
        body {
          margin: 0;
        }
      `}</style>
    </div>
  );
}