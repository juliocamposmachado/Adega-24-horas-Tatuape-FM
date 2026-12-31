// Checkout Pro do Mercado Pago da Adega (aplicação "Adega 24 Horas",
// decisão do Julio 30/12/2026): o cliente sai do site e paga no
// ambiente/app do Mercado Pago — saldo, cartão, Pix, boleto — com o
// valor já preenchido na preferência, e volta pro site. A confirmação
// é lida automaticamente da API (external_reference = código do
// pedido) e destrava WhatsApp + coleta Uber. Access Token vive SÓ na
// variável MP_ADEGA_ACCESS_TOKEN da Vercel. Nunca neste código, nunca
// no GitHub, nunca a chave da Jukebox (rádio).
const MP = 'https://api.mercadopago.com';

export default async function handler(req, res) {
  const token = process.env.MP_ADEGA_ACCESS_TOKEN;
  if (!token) return res.status(503).json({ erro: 'checkout_nao_configurado' });
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

  if (req.method === 'POST') {
    const { codigo, valor, produto, itens } = req.body || {};
    // Carrinho: vários itens, um pagamento só. Itens validados um a um;
    // produto sem preço nunca chega aqui (não entra no total).
    const lista = Array.isArray(itens) && itens.length
      ? itens.slice(0, 50).map((i) => ({
          title: String(i.title || 'Produto Adega').slice(0, 80),
          quantity: Math.min(99, Math.max(1, parseInt(i.quantity, 10) || 1)),
          currency_id: 'BRL',
          unit_price: Math.round(Number(i.unit_price) * 100) / 100,
        })).filter((i) => Number.isFinite(i.unit_price) && i.unit_price >= 0.01 && i.unit_price <= 10000)
      : null;
    const v = lista ? lista.reduce((t, i) => t + i.unit_price * i.quantity, 0) : Number(valor);
    if (!codigo || !Number.isFinite(v) || v < 0.01 || v > 10000 || (Array.isArray(itens) && itens.length && !lista.length))
      return res.status(400).json({ erro: 'valor_invalido' });
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const origem = `https://${host}`;
    const volta = `${origem}/?codigo=${encodeURIComponent(codigo)}`;
    const r = await fetch(`${MP}/checkout/preferences`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        items: lista || [{
          title: `Pedido Adega 24 Horas ${codigo}${produto ? ' - ' + String(produto).slice(0, 80) : ''}`,
          quantity: 1,
          currency_id: 'BRL',
          unit_price: Math.round(v * 100) / 100,
        }],
        external_reference: String(codigo),
        back_urls: {
          success: `${volta}&pagamento=sucesso`,
          failure: `${volta}&pagamento=falha`,
          pending: `${volta}&pagamento=pendente`,
        },
        auto_return: 'approved',
        statement_descriptor: 'ADEGA 24 HORAS',
      }),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || !data.init_point)
      return res.status(502).json({ erro: 'mercado_pago', detalhe: data?.message || r.status });
    return res.status(200).json({ id: data.id, init_point: data.init_point });
  }

  if (req.method === 'GET') {
    const codigo = String(req.query.codigo || '');
    if (!codigo) return res.status(400).json({ erro: 'codigo_invalido' });
    const r = await fetch(
      `${MP}/v1/payments/search?external_reference=${encodeURIComponent(codigo)}&sort=date_created&criteria=desc`,
      { headers },
    );
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(502).json({ erro: 'mercado_pago' });
    const lista = data.results || [];
    const aprovado = lista.find((p) => p.status === 'approved');
    const ultimo = lista[0];
    return res.status(200).json({
      aprovado: !!aprovado,
      status: aprovado ? 'approved' : (ultimo ? ultimo.status : 'sem_pagamento'),
      valor: aprovado ? aprovado.transaction_amount : null,
      codigo,
    });
  }
  return res.status(405).json({ erro: 'metodo' });
}
