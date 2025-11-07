const payments = [
  { tipo: 'Pix', img: '/qrpix.png' },
  { tipo: 'Cartão', img: '/cartao.png' },
  { tipo: 'Dinheiro', img: '/dinheiro.png' },
];

export default function PaymentOptions({ onSelectPayment, selected }) {
  return (
    <div className="payments-list" style={{ display:'flex', gap:22, margin:'22px 0' }}>
      {payments.map((pay, idx) => (
        <div
          key={pay.tipo}
          className={`payment-card ${selected === pay.tipo ? 'selected' : ''}`}
          onClick={() => onSelectPayment(pay.tipo)}
          style={{
            background:"rgba(42,183,250,0.12)",
            flex:1,
            borderRadius:10,
            padding:16,
            cursor: "pointer",
            textAlign:"center",
            boxShadow:"0 2px 9px #2ab7fa44",
            border: selected===pay.tipo ? "2px solid #6132f5" : "2px solid transparent",
            transition:"border-color 0.15s"
          }}
        >
          <img src={pay.img} alt={pay.tipo} className="payment-img" style={{height:50, marginBottom:8, borderRadius:6, background:"#fff"}} />
          <span>{pay.tipo}</span>
        </div>
      ))}
    </div>
  );
}