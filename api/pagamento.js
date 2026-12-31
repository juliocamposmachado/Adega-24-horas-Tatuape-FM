// Checkout oficial Mercado Pago da Adega (aplicação "Adega 24 Horas").
// Recebe o formData do Payment Brick oficial (Pix, cartão, saldo,
// boleto — todas as opções que o Mercado Pago oferece) e cria o
// pagamento com o Access Token que vive SÓ na variável de ambiente
// MP_ADEGA_ACCESS_TOKEN da Vercel. Nunca neste código, nunca no
// GitHub, nunca a chave da Jukebox (rádio).
const MP = 'https://api.mercadopago.com';

export default async function handler(req, res) {
  const token = process.env.MP_ADEGA_ACCESS_TOKEN;
  if (!token) return res.status(503).json({ erro: 'pagamento_nao_configurado' });
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

  if (req.method === 'POST') {
    const { codigo, valor, descricao, formData } = req.body || {};
    const v = Number(valor);
    if (!codigo || !Number.isFinite(v) || v < 0.01 || v > 10000)
      return res.status(400).json({ erro: 'valor_invalido' });
    if (!formData || !formData.payment_method_id)
      return res.status(400).json({ erro: 'formulario_invalido' });
    const corpo = {
      transaction_amount: Math.round(v * 100) / 100,
      description: (descricao || `Pedido Adega 24 Horas ${codigo}`).slice(0, 120),
      external_reference: String(codigo),
      payment_method_id: formData.payment_method_id,
      payer: {
        email: formData.payer?.email,
        ...(formData.payer?.identification ? { identification: formData.payer.identification } : {}),
      },
    };
    if (formData.token) corpo.token = formData.token;
    if (formData.installments) corpo.installments = Number(formData.installments);
    if (formData.issuer_id) corpo.issuer_id = formData.issuer_id;
    const r = await fetch(`${MP}/v1/payments`, {
      method: 'POST',
      headers: { ...headers, 'X-Idempotency-Key': `adega-${codigo}-${formData.payment_method_id}` },
      body: JSON.stringify(corpo),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(502).json({ erro: 'mercado_pago', detalhe: data?.message || r.status });
    const tx = data.point_of_interaction?.transaction_data || {};
    return res.status(200).json({
      id: data.id, status: data.status, aprovado: data.status === 'approved',
      qr_code: tx.qr_code || null, qr_base64: tx.qr_code_base64 || null,
      boleto_url: data.transaction_details?.external_resource_url || null,
    });
  }

  if (req.method === 'GET') {
    const id = String(req.query.id || '');
    if (!/^\d+$/.test(id)) return res.status(400).json({ erro: 'id_invalido' });
    const r = await fetch(`${MP}/v1/payments/${id}`, { headers });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(502).json({ erro: 'mercado_pago' });
    return res.status(200).json({
      id: data.id, status: data.status,
      aprovado: data.status === 'approved',
      valor: data.transaction_amount, codigo: data.external_reference,
    });
  }
  return res.status(405).json({ erro: 'metodo' });
}
