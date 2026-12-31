import React, { useEffect, useRef, useState } from 'react';
import { loadMercadoPago } from '@mercadopago/sdk-js';

// Checkout OFICIAL do Mercado Pago (Payment Brick) da aplicação
// "Adega 24 Horas": Pix, cartão, saldo e boleto — todas as opções
// que o Mercado Pago oferece, valor já preenchido, cliente só
// autoriza. A chave pública vem de VITE_MP_ADEGA_PUBLIC_KEY
// (variável da Vercel); o Access Token nunca chega ao navegador.
type Props = {
  chavePublica: string;
  valor: number;
  codigo: string;
  produto: string;
  onAprovado: () => void;
};

export const CheckoutOficial: React.FC<Props> = ({ chavePublica, valor, codigo, produto, onAprovado }) => {
  const [qr, setQr] = useState<{ qr_code: string | null; qr_base64: string | null } | null>(null);
  const [boleto, setBoleto] = useState<string | null>(null);
  const [aguardando, setAguardando] = useState(false);
  const [erro, setErro] = useState('');
  const pagamentoId = useRef<number | null>(null);
  const aprovadoRef = useRef(onAprovado);
  aprovadoRef.current = onAprovado;

  useEffect(() => {
    let brick: { unmount: () => void } | null = null;
    let cancelado = false;
    (async () => {
      try {
        await loadMercadoPago();
        const mp = new (window as any).MercadoPago(chavePublica, { locale: 'pt-BR' });
        const builder = mp.bricks();
        brick = await builder.create('payment', 'checkout-oficial-adega', {
          initialization: { amount: valor },
          customization: {
            paymentMethods: {
              creditCard: 'all',
              debitCard: 'all',
              ticket: 'all',
              bankTransfer: 'all',
              mercadoPago: 'all',
              maxInstallments: 12,
            },
          },
          callbacks: {
            onReady: () => {},
            onSubmit: ({ formData }: any) =>
              new Promise<void>(async (resolve, reject) => {
                try {
                  const r = await fetch('/api/pagamento', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      codigo, valor,
                      descricao: `Pedido Adega 24 Horas ${codigo} - ${produto}`,
                      formData,
                    }),
                  });
                  const d = await r.json().catch(() => ({}));
                  if (!r.ok) { setErro('Pagamento não aceito. Confira os dados e tente de novo.'); reject(); return; }
                  pagamentoId.current = d.id;
                  if (d.aprovado) { aprovadoRef.current(); resolve(); return; }
                  if (d.qr_code || d.qr_base64) setQr({ qr_code: d.qr_code, qr_base64: d.qr_base64 });
                  if (d.boleto_url) setBoleto(d.boleto_url);
                  setAguardando(true);
                  resolve();
                } catch {
                  setErro('Sem conexão para pagar. Tente de novo.');
                  reject();
                }
              }),
            onError: () => setErro('Erro no checkout do Mercado Pago. Recarregue e tente de novo.'),
          },
        });
        if (cancelado && brick) brick.unmount();
      } catch {
        if (!cancelado) setErro('Não deu para carregar o checkout do Mercado Pago.');
      }
    })();
    return () => { cancelado = true; brick?.unmount(); };
  }, [chavePublica, valor, codigo, produto]);

  // Confirmação lida automaticamente da API: aprovou, destrava.
  useEffect(() => {
    if (!aguardando) return;
    const t = setInterval(async () => {
      if (!pagamentoId.current) return;
      try {
        const r = await fetch(`/api/pagamento?id=${pagamentoId.current}`);
        const d = await r.json().catch(() => ({}));
        if (d.aprovado) { clearInterval(t); aprovadoRef.current(); }
      } catch { /* tenta de novo no próximo ciclo */ }
    }, 5000);
    return () => clearInterval(t);
  }, [aguardando]);

  return (
    <div className="mb-4">
      <div id="checkout-oficial-adega" />
      {qr && (
        <div className="mt-3 text-center">
          {qr.qr_base64 && <img src={`data:image/png;base64,${qr.qr_base64}`} alt="QR Code Pix" className="mx-auto w-52 h-52" />}
          {qr.qr_code && (
            <button type="button" onClick={() => navigator.clipboard?.writeText(qr.qr_code || '')} className="mt-2 w-full border border-gray-300 font-bold py-3 rounded-lg">
              Copiar código Pix
            </button>
          )}
        </div>
      )}
      {boleto && (
        <a href={boleto} target="_blank" rel="noopener noreferrer" className="mt-3 block w-full border border-gray-300 text-center font-bold py-3 rounded-lg">
          Abrir boleto
        </a>
      )}
      {aguardando && <p className="text-sm font-medium text-amber-700 mt-3">⏳ Aguardando confirmação do Mercado Pago… a liberação é automática.</p>}
      {erro && <p className="text-sm text-red-600 mt-3">{erro}</p>}
    </div>
  );
};
