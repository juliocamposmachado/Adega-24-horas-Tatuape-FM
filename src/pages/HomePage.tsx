import React, { useState, useMemo, useEffect } from 'react';
import { useSearchStore } from '../store/searchStore';
import { Product, ProductCategory } from '../types/Product';
import capaAdega from '../capaadegaradio.jpg';


// Cardápio atualizado em 28/12/2026 a partir do cardápio do iFood da Adega.
// Preços do iFood lidos em 30/12/2026. Vinhos Santa Carolina fora do site por ordem do Julio. Tabacaria sem preço no iFood: "Preço a confirmar".
const productCategories: ProductCategory[] = [
  {
    id: 'destaques',
    name: 'Destaques',
    products: [
      {
        id: 'produto-teste-2-reais',
        name: 'Produto Teste — R$ 2,00',
        price: 2,
        description: 'TESTE do ciclo de pagamento — não é produto de venda',
        imageUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="%23111"/><text x="300" y="190" font-family="Arial" font-size="72" font-weight="bold" fill="%23ffd400" text-anchor="middle">TESTE</text><text x="300" y="270" font-family="Arial" font-size="56" fill="%23fff" text-anchor="middle">R$ 2,00</text></svg>',
        category: 'Destaques',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'destaque-cerveja-budweiser-lata-269ml',
        name: 'Cerveja Budweiser Lata 269ml',
        price: 7.58,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210192219_1mxwwj2iup1.jpg',
        category: 'Destaques',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'destaque-cerveja-imperio-puro-malte-pilsen-269ml',
        name: 'Cerveja Império Puro Malte Pilsen 269ml',
        price: 4.78,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202601051727_t5zqsmbinz7.png',
        category: 'Destaques',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'destaque-cerveja-lager-duplo-malte-brahma-269ml',
        name: 'Cerveja Lager Duplo Malte Brahma 269ml',
        price: 5.58,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202505210929_er9yxh5l69e.png',
        category: 'Destaques',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'destaque-cerveja-stella-artois-269ml',
        name: 'Cerveja Stella Artois 269ml',
        price: 9.18,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202305121010_qfxinvnou4g.jpg',
        category: 'Destaques',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'destaque-coca-cola-2l',
        name: 'Coca Cola 2l',
        price: 25.18,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202605011855_t1v6l7l0tzb.jpeg',
        category: 'Destaques',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'destaque-energetico-baly-maca-verde-2l',
        name: 'Energético Baly Maçã Verde 2l',
        price: 19.74,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202611281618_spskr8ha38j.png',
        category: 'Destaques',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'destaque-fanta-laranja-2l',
        name: 'Fanta Laranja 2l',
        price: 19.78,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210192237_sk0kydwy7k.jpg',
        category: 'Destaques',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'destaque-heineken-lata-269-ml',
        name: 'Heineken Lata 269 Ml',
        price: 5.14,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202401300900_pre537n3v3j.png',
        category: 'Destaques',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'destaque-skol-269ml',
        name: 'Skol 269ml',
        price: 5.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202410291843_86b3d97cvsp.jpeg',
        category: 'Destaques',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'destaque-whisky-red-label-1l',
        name: 'Whisky Red Label 1l',
        price: 199.82,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210190125_l5a387ocqmc.jpg',
        category: 'Destaques',
        inStock: true,
        isAlcoholic: true
      },
    ]
  },
  {
    id: 'cervejas',
    name: 'Cervejas',
    products: [
      {
        id: 'cerveja-amstel-lata-269-ml',
        name: 'Cerveja Amstel Lata 269 Ml',
        price: 5.78,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202602121831_iwvu894o66.png',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'cerveja-original-lata-269ml',
        name: 'Cerveja Original Lata 269ml',
        price: 6.41,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202511241231_1ui34u79znd.jpeg',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'cerveja-pilsen-puro-malte-unfiltered-eisenbahn-350ml',
        name: 'Cerveja Pilsen Puro Malte Unfiltered Eisenbahn 350ml',
        price: 9.51,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202512310909_0s9fy8xmmc1l.png',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'heineken-lata-269-ml',
        name: 'Heineken Lata 269 Ml',
        price: 5.14,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202401300900_pre537n3v3j.png',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'skol-269ml',
        name: 'Skol 269ml',
        price: 5.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202410291843_86b3d97cvsp.jpeg',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'cerveja-budweiser-lata-269ml',
        name: 'Cerveja Budweiser Lata 269ml',
        price: 7.58,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210192219_1mxwwj2iup1.jpg',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'cerveja-stella-artois-269ml',
        name: 'Cerveja Stella Artois 269ml',
        price: 9.18,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202305121010_qfxinvnou4g.jpg',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'cerveja-lager-duplo-malte-brahma-269ml',
        name: 'Cerveja Lager Duplo Malte Brahma 269ml',
        price: 5.58,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202505210929_er9yxh5l69e.png',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'cerveja-importada-estrella-galicia-269ml-fardo-12un',
        name: 'Cerveja Importada Estrella Galicia 269ml Fardo 12un',
        price: 96.72,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202310101338_82zpcnrhovy.jpg',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'amstel-350ml',
        name: 'Amstel 350ml',
        price: 4.08,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202606302043_ysre1wfg3s.png',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'cerveja-budweiser-350ml',
        name: 'Cerveja Budweiser 350ml',
        price: 8.88,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210192219_1837zl6pk18.jpg',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'cerveja-imperio-puro-malte-pilsen-269ml',
        name: 'Cerveja Império Puro Malte Pilsen 269ml',
        price: 4.78,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202601051727_t5zqsmbinz7.png',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'cerveja-itaipava-350ml',
        name: 'Cerveja Itaipava 350ml',
        price: 5.40,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202602061754_5k2rz7u7392.jpeg',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'cerveja-skol-lata-350ml',
        name: 'Cerveja Skol Lata 350ml',
        price: 6.38,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210182204_4w4y0uue66c.jpg',
        category: 'Cervejas',
        inStock: true,
        isAlcoholic: true
      },
    ]
  },
  {
    id: 'refrigerantes',
    name: 'Refrigerantes',
    products: [
      {
        id: 'refrigerante-dolly-guarana-2l',
        name: 'Refrigerante Dolly Guaraná 2l',
        price: 10.58,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210190038_rm1yer1nsn.jpg',
        category: 'Refrigerantes',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'coca-cola-2l',
        name: 'Coca Cola 2l',
        price: 25.18,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202605011855_t1v6l7l0tzb.jpeg',
        category: 'Refrigerantes',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'fanta-laranja-2l',
        name: 'Fanta Laranja 2l',
        price: 19.78,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210192237_sk0kydwy7k.jpg',
        category: 'Refrigerantes',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'coca-cola-pet-200ml',
        name: 'Coca-Cola Pet 200ml',
        price: 4.78,
        description: 'Entrega 24 horas',
        imageUrl: capaAdega,
        category: 'Refrigerantes',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'refrigerante-guarana-antarctica-2l',
        name: 'Refrigerante Guaraná Antarctica 2l',
        price: 20.18,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202511181304_mgpfg7o79zc.png',
        category: 'Refrigerantes',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'coca-cola-1-5l',
        name: 'Coca Cola 1,5l',
        price: 15.98,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202511291220_gdeky08gvpp.png',
        category: 'Refrigerantes',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'refrigerante-coca-cola-2-5l',
        name: 'Refrigerante Coca Cola 2,5l',
        price: 27.98,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202404031101_ggiwp7se77i.png',
        category: 'Refrigerantes',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'fanta-laranja-2l-retornavel',
        name: 'Fanta Laranja 2l Retornável',
        price: 17.22,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202307060812_jslpr7vkt8g.jpg',
        category: 'Refrigerantes',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'fanta-uva-2l',
        name: 'Fanta Uva 2l',
        price: 17.22,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210200009_pughp0pxjwn.jpg',
        category: 'Refrigerantes',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'refrigerante-sabor-limao-sprite-2l',
        name: 'Refrigerante Sabor Limão Sprite 2l',
        price: 17.22,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202408061635_eimfm91u7vq.png',
        category: 'Refrigerantes',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'suco-de-maracuja-maguary-fruit-shoot',
        name: 'Suco De Maracujá Maguary Fruit Shoot',
        price: 2.98,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202408092241_y76q62sq0w8.jpeg',
        category: 'Refrigerantes',
        inStock: true,
        isAlcoholic: false
      },
    ]
  },
  {
    id: 'energeticos',
    name: 'Energéticos',
    products: [
      {
        id: 'energetico-baly-maca-verde-2l',
        name: 'Energético Baly Maçã Verde 2l',
        price: 19.74,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202611281618_spskr8ha38j.png',
        category: 'Energéticos',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'energetico-baly-sabor-tropical-2-l',
        name: 'Energético Baly Sabor Tropical 2 L',
        price: 19.99,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202510132001_aitlk2jb17k.png',
        category: 'Energéticos',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'energetico-tradicional-baly-2l',
        name: 'Energético Tradicional Baly 2l',
        price: 19.99,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202305190948_0qdp4letz0b.jpg',
        category: 'Energéticos',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'energetico-vibe-melancia-2l',
        name: 'Energético Vibe Melancia 2l',
        price: 17.98,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202604071917_3hhh7lb2yni.jpeg',
        category: 'Energéticos',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'energetico-vibe-pessego-e-morango-2l',
        name: 'Energético Vibe Pêssego e Morango 2l',
        price: 16.98,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/7240887e-98ba-45e3-a55a-2ad2667f82a2/202608261712_7HAD_i.jpg',
        category: 'Energéticos',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'energetico-vibe-tradicional-2l',
        name: 'Energético Vibe Tradicional 2l',
        price: 17.98,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202510171342_t6i4v6kra3o.jpeg',
        category: 'Energéticos',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'red-bull-energy-drink-250ml',
        name: 'Red Bull Energy Drink 250ml',
        price: 17.98,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202503032000_0w6lz7twxas.png',
        category: 'Energéticos',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'energetico-furioso-tropical-250-ml',
        name: 'Energético Furioso Tropical 250 Ml',
        price: 5.98,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202505281436_fbg1gucrcv.png',
        category: 'Energéticos',
        inStock: true,
        isAlcoholic: false
      },
    ]
  },
  {
    id: 'cachaca',
    name: 'Cachaça',
    products: [
      {
        id: 'cachaca-pitu-original-350ml',
        name: 'Cachaça Pitu Original 350ml',
        price: 12.42,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210182337_tnni7nxspo7.jpg',
        category: 'Cachaça',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'cachaca-velho-barreiro-garrafa-910ml',
        name: 'Cachaça Velho Barreiro Garrafa 910ml',
        price: 29.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210180248_pfbmaojl1r.jpg',
        category: 'Cachaça',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'aguardente-51-965ml',
        name: 'Aguardente 51 965ml',
        price: 27.18,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202505270945_2k9ido0adlk.png',
        category: 'Cachaça',
        inStock: true,
        isAlcoholic: true
      },
    ]
  },
  {
    id: 'gin',
    name: 'Gin',
    products: [
      {
        id: 'gin-brasileiro-apogee-negroni-1l',
        name: 'Gin Brasileiro Apogee Negroni 1l',
        price: 101.26,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202211091212_rh55gss6rgr.jpg',
        category: 'Gin',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'gin-eternity-tropical-900ml',
        name: 'Gin Eternity Tropical 900ml',
        price: 45.99,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202603082304_eklj1d7s5u9.jpeg',
        category: 'Gin',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'gin-rocks-1l',
        name: 'Gin Rocks 1l',
        price: 79.74,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202512160645_f48rhg3dbjs.png',
        category: 'Gin',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'gin-seagers-980ml',
        name: 'Gin Seagers 980ml',
        price: 91.98,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210200052_zrpe8xchln.jpg',
        category: 'Gin',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'gin-brasileiro-apogee-citrus-london-dry-1l',
        name: 'Gin Brasileiro Apogee Citrus London Dry 1l',
        price: 99.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202211091210_tf37lijjxxr.jpg',
        category: 'Gin',
        inStock: true,
        isAlcoholic: true
      },
    ]
  },
  {
    id: 'tequila',
    name: 'Tequila',
    products: [
      {
        id: 'tequila-tequiloka-silver-1-litro',
        name: 'Tequila Tequiloka Silver 1 Litro',
        price: 38.50,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210180547_p3v1rbz3pze.jpg',
        category: 'Tequila',
        inStock: true,
        isAlcoholic: true
      },
    ]
  },
  {
    id: 'whisky',
    name: 'Whisky',
    products: [
      {
        id: 'whisky-bells-blended-scotch-garrafa-700ml',
        name: 'Whisky Bells Blended Scotch Garrafa 700ml',
        price: 105.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202307060014_kvet3kcolre.jpg',
        category: 'Whisky',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'whisky-black-e-white-1-litro',
        name: 'Whisky Black e White 1 Litro',
        price: 189.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210190016_812hrglh5hx.jpg',
        category: 'Whisky',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'whisky-master-gold-900ml',
        name: 'Whisky Master Gold 900ml',
        price: 31.48,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202304171947_5bbiriq46qv.jpg',
        category: 'Whisky',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'whisky-natu-nobilis-1l',
        name: 'Whisky Natu Nobilis 1l',
        price: 83.44,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210192136_9kfj7af5hrc.jpg',
        category: 'Whisky',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'whisky-red-label-1l',
        name: 'Whisky Red Label 1l',
        price: 199.82,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210190125_l5a387ocqmc.jpg',
        category: 'Whisky',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'whisky-white-horse-1l',
        name: 'Whisky White Horse 1l',
        price: 169.60,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210180409_hl89qxe95js.jpg',
        category: 'Whisky',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'whisky-gold-cockland-995ml',
        name: 'Whisky Gold Cockland 995ml',
        price: 96.58,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202211231526_qttkzutoxk9.jpg',
        category: 'Whisky',
        inStock: true,
        isAlcoholic: true
      },
    ]
  },
  {
    id: 'destilado',
    name: 'Destilado',
    products: [
      {
        id: 'catuaba-selvagem-garrafa-1l',
        name: 'Catuaba Selvagem Garrafa 1l',
        price: 40.00,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210180017_4av33z3ziet.jpg',
        category: 'Destilado',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'coquetel-alcoolico-canelinha-da-roca-900ml',
        name: 'Coquetel Alcoólico Canelinha da Roça 900ml',
        price: 28.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202408011410_azow1a26tpl.png',
        category: 'Destilado',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'passport-honey-670ml',
        name: 'Passport Honey 670ml',
        price: 127.34,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202306232246_t2rocdqzqll.jpg',
        category: 'Destilado',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'rum-montilla-carta-cristal-1l',
        name: 'Rum Montilla Carta Cristal 1l',
        price: 49.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202307060859_heietxf1p5t.jpg',
        category: 'Destilado',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vermouth-bianco-cortezano-900ml',
        name: 'Vermouth Bianco Cortezano 900ml',
        price: 59.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210200505_1bi9mfwy8ov.jpg',
        category: 'Destilado',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'conhaque-de-gengibre-domus-900ml',
        name: 'Conhaque de Gengibre Domus 900ml',
        price: 39.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202612091903_x50t6slhrb.png',
        category: 'Destilado',
        inStock: true,
        isAlcoholic: true
      },
    ]
  },
  {
    id: 'vodka',
    name: 'Vodka',
    products: [
      {
        id: 'vodka-askov-900ml',
        name: 'Vodka Askov 900ml',
        price: 32.94,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210192253_y6qogpknatk.jpg',
        category: 'Vodka',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vodka-smirnoff-garrafa-600ml',
        name: 'Vodka Smirnoff Garrafa 600ml',
        price: 53.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210180238_3sco9r5t4q8.jpg',
        category: 'Vodka',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vodka-skyy-980ml',
        name: 'Vodka Skyy 980ml',
        price: 90.00,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202308171456_zwgjfazchva.jpg',
        category: 'Vodka',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vodka-orloff-1l',
        name: 'Vodka Orloff 1l',
        price: 59.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202506270826_txxblbb47dh.png',
        category: 'Vodka',
        inStock: true,
        isAlcoholic: true
      },
    ]
  },
  {
    id: 'vinhos',
    name: 'Vinhos',
    products: [
      {
        id: 'vinho-tinto-suave-olaria-750ml',
        name: 'Vinho Tinto Suave Olaria 750ml',
        price: 97.10,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210190347_5gsaylkqxm.jpg',
        category: 'Vinhos',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vinho-tinto-chalise-suave-garrafa-750ml',
        name: 'Vinho Tinto Chalise Suave Garrafa 750ml',
        price: 23.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210180744_3kww51839f4.jpg',
        category: 'Vinhos',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vinho-tinto-seco-chalise-750ml',
        name: 'Vinho Tinto Seco Chalise 750ml',
        price: 23.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202212051425_e8wjipfrt9m.jpg',
        category: 'Vinhos',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vinho-branco-chalise-seco-garrafa-750ml',
        name: 'Vinho Branco Chalise Seco Garrafa 750ml',
        price: 23.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202510042212_0h372xip7qbc.png',
        category: 'Vinhos',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vinho-tinto-seco-goes-tradicao-750ml',
        name: 'Vinho Tinto Seco Góes Tradição 750ml',
        price: 49.98,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202505211018_ehm2e64qcua.png',
        category: 'Vinhos',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vinho-tinto-catafesta-suave-750ml',
        name: 'Vinho Tinto Catafesta Suave 750ml',
        price: 33.98,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202403270934_1zrocscdyn.jpeg',
        category: 'Vinhos',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vinho-pata-negra-oro-tempranillo-750ml',
        name: 'Vinho Pata Negra Oro Tempranillo 750ml',
        price: 85.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202504081331_xw7zpb3gku.jpeg',
        category: 'Vinhos',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vinho-argentino-toro-centenario-malbec-tinto-meio-seco-750ml',
        name: 'Vinho Argentino Toro Centenario Malbec Tinto Meio Seco 750ml',
        price: 56.94,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202504190907_dious83q1iu.jpeg',
        category: 'Vinhos',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vinho-chileno-reservado-rose-paso-los-valles-750ml',
        name: 'Vinho Chileno Reservado Rosé Paso Los Valles 750ml',
        price: 57.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210200104_uzkpsvc0ib8.jpg',
        category: 'Vinhos',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vinho-chileno-chilano-chardonnay-branco-seco-750ml',
        name: 'Vinho Chileno Chilano Chardonnay Branco Seco 750ml',
        price: 61.06,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210190545_fbpiyelf2a.jpg',
        category: 'Vinhos',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'vinho-tinto-seco-casa-rodrigues-1l',
        name: 'Vinho Tinto Seco Casa Rodrigues 1L',
        price: 37.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: capaAdega,
        category: 'Vinhos',
        inStock: true,
        isAlcoholic: true
      },
      {
        id: 'sidra-celebrate-cereser-660ml',
        name: 'Sidra Celebrate Cereser 660ml',
        price: 19.80,
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210200022_l6066r0ex1a.jpg',
        category: 'Vinhos',
        inStock: true,
        isAlcoholic: true
      },
    ]
  },
  {
    id: 'agua',
    name: 'Água',
    products: [
      {
        id: 'agua-de-coco-sococo-maracuja-200ml',
        name: 'Água de Coco Sococo Maracujá 200ml',
        price: 1.98,
        description: 'Entrega 24 horas',
        imageUrl: capaAdega,
        category: 'Água',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'agua-mineral-sem-gas-petropolis-1-5l',
        name: 'Água Mineral sem Gás Petrópolis 1,5l',
        price: 5.38,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210202312_4qcqrqcjvjv.jpg',
        category: 'Água',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'sococo-200ml-tangerina-agua-coco',
        name: 'Sococo 200ml Tangerina Água Coco',
        price: 1.98,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210190411_anmnl420krv.jpg',
        category: 'Água',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'minalba-agua-com-gas-510ml',
        name: 'Minalba Água Com Gás 510ml',
        price: 3.98,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202510031837_ckuv31ctryv.jpeg',
        category: 'Água',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'agua-crystal-com-gas-500ml',
        name: 'Água Crystal com Gás 500ml',
        price: 3.98,
        description: 'Entrega 24 horas',
        imageUrl: 'https://static.ifood-static.com.br/image/upload/t_medium/pratos/820af392-002c-47b1-bfae-d7ef31743c7f/202210192309_7zkynyxpe27.jpg',
        category: 'Água',
        inStock: true,
        isAlcoholic: false
      },
      {
        id: 'agua-de-coco-sococo-integral-200ml',
        name: 'Água de Coco Sococo Integral 200ml',
        price: 4.98,
        description: 'Entrega 24 horas',
        imageUrl: capaAdega,
        category: 'Água',
        inStock: true,
        isAlcoholic: false
      },
    ]
  },
  {
    id: 'tabacaria',
    name: 'Tabacaria',
    products: [
      // Cigarros
      {
        id: 'marlboro',
        name: 'Marlboro',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://www.ciggiesworld.ch/wp-content/uploads/2017/07/Marlboro-Red-Premium-Class-Cigarette.jpg',
        category: 'Tabacaria',
        volume: 'Maço',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'lucky-strike',
        name: 'Lucky Strike',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://cigarretetabacaria.com/wp-content/uploads/2023/03/cigarro-lucky-strike-original-blue-box-248927.jpg',
        category: 'Tabacaria',
        volume: 'Maço',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'camel',
        name: 'Camel',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://www.lgatacado.com.br/wp-content/uploads/sites/3994/2023/08/Story-Neon-Moderno-Oferta-de-Produto-17-1.png',
        category: 'Tabacaria',
        volume: 'Maço',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'benson-hedges',
        name: 'Benson & Hedges',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://tpackss.globaltobaccocontrol.org/sites/default/files/styles/500x500/public/2023-11/MEX_MEC_L3_02_003_0_0_2_2.jpg?itok=vAX4otvL',
        category: 'Tabacaria',
        volume: 'Maço',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'hollywood',
        name: 'Hollywood',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://i.pinimg.com/originals/1f/e6/0a/1fe60aad0273e1af182beb2bdd076c10.jpg',
        category: 'Tabacaria',
        volume: 'Maço',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'gudang-garam',
        name: 'Gudang Garam',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://th.bing.com/th/id/R.f1b3cc4504576cf88ce891a35339e64b?rik=Fa5PlTc26rmuww&riu=http%3a%2f%2fmacbeese.com%2fwp-content%2fuploads%2f2014%2f05%2fgduang-garam-professional.jpg&ehk=Mmyr4adFHufT3neZs0cdLi50ig%2bpkDCbNe8Hix4P288%3d&risl=&pid=ImgRaw&r=0',
        category: 'Tabacaria',
        volume: 'Maço',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      // Essências de Narguile
      {
        id: 'essencia-ziggy-berry',
        name: 'Essência Ziggy Berry',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://cdn.awsli.com.br/800x800/1798/1798617/produto/220393374/essencia-ziggy-h-wsiebce1y2.jpg',
        category: 'Narguile',
        volume: 'Unidade',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'essencia-ziggy-menta',
        name: 'Essência Ziggy Menta',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://cdn.awsli.com.br/800x800/1798/1798617/produto/221741077/essencia-ziggy-h-p4ktouwya8.png',
        category: 'Narguile',
        volume: 'Unidade',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'essencia-ziggy-uva',
        name: 'Essência Ziggy Uva',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://cdn.awsli.com.br/300x300/861/861234/produto/26351252099945f72cb.jpg',
        category: 'Narguile',
        volume: 'Unidade',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'essencia-ziggy-tropical',
        name: 'Essência Ziggy Tropical',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://images.tcdn.com.br/img/img_prod/693228/essencia_ziggy_50g_tropical_mix_de_frutas_tropicais_2915_1_9c3e3ec8012c450bdc68523b406f8229.jpg',
        category: 'Narguile',
        volume: 'Unidade',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'essencia-ziggy-maca',
        name: 'Essência Ziggy Maçã',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://tse4.mm.bing.net/th/id/OIP.Zrp2_smwQ9S5anNoAUeHvQHaJ4?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
        category: 'Narguile',
        volume: 'Unidade',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'essencia-ziggy-limao',
        name: 'Essência Ziggy Limão',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://cdn.awsli.com.br/800x800/1798/1798617/produto/220599755/essencia-ziggy-f-y82qn6i0gw.jpg',
        category: 'Narguile',
        volume: 'Unidade',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'rosh-clover',
        name: 'Rosh Clover',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://cdn.awsli.com.br/2500x2500/1798/1798617/produto/229392460/mudan-tabacaria-ym45ybu6iz.JPG',
        category: 'Narguile',
        volume: 'Unidade',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'folha-aluminio-asterisco',
        name: 'Folha de Alumínio para Narguile - Asterisco (caixinha)',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://http2.mlstatic.com/D_NQ_NP_978713-MLB82776496720_032025-O.webp',
        category: 'Narguile',
        volume: 'Caixinha',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'carvao-stork',
        name: 'Carvão Stork, fibra coco 1kg',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://tse2.mm.bing.net/th/id/OIP.UHVuM7uLPt0w5hbbO3DeZQHaEN?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
        category: 'Tabacaria',
        volume: '1kg',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      // Acessórios para fumar
      {
        id: 'dichavador-beizze',
        name: 'Dichavadores Trituradores marca Beizze',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://m.media-amazon.com/images/I/51gYzpmuOKL._AC_SL1200_.jpg',
        category: 'Tabacaria',
        volume: 'Unidade',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'seda-zomo',
        name: 'Seda Zomo Seda Natural Brown King Size',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://m.media-amazon.com/images/I/61uZ2x7Tq7L._AC_SL1148_.jpg',
        category: 'Tabacaria',
        volume: 'Unidade',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      },
      {
        id: 'isqueiro-pedra',
        name: 'Isqueiro Pedra',
        description: 'Produto para maiores de 18 anos',
        imageUrl: 'https://m.media-amazon.com/images/I/41Xlxx2SDUL._AC_SY300_SX300_QL70_ML2_.jpg',
        category: 'Tabacaria',
        volume: 'Unidade',
        inStock: true,
        isAlcoholic: false,
        isTabacco: true
      }
    ]
  }
];

export const HomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('destaques');
  const searchQuery = useSearchStore(state => state.query);

  // Cadastro só na hora de pedir: abre ao clicar em "Pedir pelo WhatsApp",
  // guarda os dados no aparelho do cliente e manda tudo junto na mensagem.
  // Carrinho (Julio, 30/12/2026): vários produtos e quantidades, um
  // total só, um pagamento só, uma coleta só. Antes cada produto era
  // um pedido — dez produtos, dez motoboys.
  type ItemCarrinho = { produto: Product; quantidade: number };
  const chaveProduto = (pr: Product) => pr.name.trim().toLowerCase();
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>(() => {
    try { return JSON.parse(localStorage.getItem('adegaCarrinho') || '[]'); } catch { return []; }
  });
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  useEffect(() => { localStorage.setItem('adegaCarrinho', JSON.stringify(carrinho)); }, [carrinho]);
  const adicionar = (pr: Product) => setCarrinho(c => {
    const ex = c.find(i => chaveProduto(i.produto) === chaveProduto(pr));
    return ex ? c.map(i => i === ex ? { ...i, quantidade: i.quantidade + 1 } : i)
              : [...c, { produto: pr, quantidade: 1 }];
  });
  const mudarQtd = (pr: Product, delta: number) => setCarrinho(c =>
    c.map(i => chaveProduto(i.produto) === chaveProduto(pr) ? { ...i, quantidade: i.quantidade + delta } : i)
     .filter(i => i.quantidade > 0));
  const qtdNoCarrinho = (pr: Product) => carrinho.find(i => chaveProduto(i.produto) === chaveProduto(pr))?.quantidade || 0;
  const itensComPreco = carrinho.filter(i => typeof i.produto.price === 'number');
  const itensSemPreco = carrinho.filter(i => typeof i.produto.price !== 'number');
  const totalCarrinho = Math.round(itensComPreco.reduce((t, i) => t + (i.produto.price || 0) * i.quantidade, 0) * 100) / 100;
  const totalItens = carrinho.reduce((t, i) => t + i.quantidade, 0);
  const temRestrito = carrinho.some(i => i.produto.isAlcoholic || i.produto.isTabacco);
  const fmt = (v: number) => v.toFixed(2).replace('.', ',');
  const [pedidoAberto, setPedidoAberto] = useState(false);
  const [form, setForm] = useState(() => {
    try {
      return { nome: '', whatsapp: '', entrega: 'entrega', rua: '', numero: '', bairro: '', cep: '', complemento: '', referencia: '', quantidade: '1', observacao: '', maior18: false,
        ...JSON.parse(localStorage.getItem('adegaCliente') || '{}') };
    } catch {
      return { nome: '', whatsapp: '', entrega: 'entrega', rua: '', numero: '', bairro: '', cep: '', complemento: '', referencia: '', quantidade: '1', observacao: '', maior18: false };
    }
  });
  const [localizacao, setLocalizacao] = useState('');
  const [erroForm, setErroForm] = useState('');
  // Trava do Pix (Julio, 30/12/2026): enquanto o Pix não for confirmado,
  // NÃO aparece botão de WhatsApp nem botão de recolha Uber. Os dois só
  // abrem depois da confirmação. Hoje a confirmação é manual (a Adega
  // confirma o recebimento e o cliente libera aqui); o Pix automático
  // ainda falta: chave Pix da Adega + servidor gerando QR e confirmando
  // por webhook. Sem chave inventada e sem a chave da Jukebox (da rádio).
  // Recolha Uber: rota já preenchida, engenharia provada no aparelho do
  // Julio em 30/12/2026, sem API.
  const [etapaPix, setEtapaPix] = useState<{ produto: string; itens?: { title: string; quantity: number; unit_price: number }[]; destino: string; coords: string; mensagem: string; entrega: boolean; codigo: string; total: number | null } | null>(null);
  const [pixConfirmado, setPixConfirmado] = useState(false);
  // Pix real (aplicação "Adega 24 Horas"): QR gerado pelo servidor
  // (/api/pix, chave só na variável de ambiente da Vercel) e trava
  // liberando sozinha quando o Mercado Pago aprova. Enquanto a chave
  // não estiver na Vercel, o servidor responde 503 e vale a
  // confirmação manual atual — nada quebra.
  // Checkout Pro (Julio, 30/12/2026): cliente paga no ambiente/app do
  // Mercado Pago (saldo, cartão, Pix, boleto), valor preenchido na
  // preferência, e volta pro site. Pedido guardado no aparelho antes
  // de sair; na volta, a confirmação é lida da API e destrava sozinha.
  const [checkoutEstado, setCheckoutEstado] = useState<'pronto' | 'indo' | 'aguardando' | 'manual' | 'erro'>('pronto');
  const [checkoutErro, setCheckoutErro] = useState('');

  const pagarNoMercadoPago = async () => {
    if (!etapaPix || !etapaPix.total) return;
    setCheckoutEstado('indo'); setCheckoutErro('');
    try {
      localStorage.setItem('adega-pedido-pendente', JSON.stringify(etapaPix));
      const r = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ codigo: etapaPix.codigo, valor: etapaPix.total, produto: etapaPix.produto, itens: etapaPix.itens }) });
      const d = await r.json().catch(() => ({}));
      if (r.status === 503) { setCheckoutEstado('manual'); setCheckoutErro('Checkout ainda não ligado — vale a confirmação manual abaixo.'); return; }
      if (!r.ok || !d.init_point) { setCheckoutEstado('erro'); setCheckoutErro('Não deu para abrir o Mercado Pago. Tente de novo.'); return; }
      window.location.href = d.init_point;
    } catch { setCheckoutEstado('erro'); setCheckoutErro('Sem conexão para abrir o Mercado Pago. Tente de novo.'); }
  };

  // Volta do Mercado Pago: restaura o pedido guardado e lê a confirmação.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (!q.get('pagamento')) return;
    try {
      const salvo = localStorage.getItem('adega-pedido-pendente');
      if (salvo) {
        const pedido = JSON.parse(salvo);
        if (pedido.codigo === q.get('codigo')) {
          setEtapaPix(pedido);
          setCheckoutEstado('aguardando');
        }
      }
    } catch { /* pedido não restaurado */ }
    window.history.replaceState({}, '', window.location.pathname);
  }, []);

  useEffect(() => {
    if (!etapaPix || pixConfirmado || checkoutEstado !== 'aguardando') return;
    const ler = async () => {
      try {
        const r = await fetch(`/api/checkout?codigo=${encodeURIComponent(etapaPix.codigo)}`);
        const d = await r.json().catch(() => ({}));
        if (d.aprovado) {
          setPixConfirmado(true);
          setCarrinho([]);
          localStorage.removeItem('adega-pedido-pendente');
        }
      } catch { /* tenta de novo no próximo ciclo */ }
    };
    ler();
    const t = setInterval(ler, 5000);
    return () => clearInterval(t);
  }, [etapaPix, pixConfirmado, checkoutEstado]);

  const urlUber = (destino: string, coords: string) => {
    const p = new URLSearchParams();
    p.set('action', 'setPickup');
    // Recolha: endereço público da Adega (o mesmo do cadastro público do site).
    p.set('pickup[latitude]', '-23.5505');
    p.set('pickup[longitude]', '-46.5705');
    p.set('pickup[nickname]', 'Adega 24 Horas Rádio Tatuapé FM');
    p.set('pickup[formatted_address]', 'Rua Dante Pellacani, 92 - Vila Regente Feijó, São Paulo - SP, 03334-070');
    const m = coords.match(/q=(-?[\d.]+),(-?[\d.]+)/);
    if (m) {
      p.set('dropoff[latitude]', m[1]);
      p.set('dropoff[longitude]', m[2]);
    }
    p.set('dropoff[nickname]', 'Destino do cliente');
    p.set('dropoff[formatted_address]', destino);
    return `https://m.uber.com/ul/?${p.toString()}`;
  };

  const campo = (nome: string, valor: string | boolean) =>
    setForm((f: typeof form) => ({ ...f, [nome]: valor }));

  const usarLocalizacao = () => {
    if (!navigator.geolocation) { setErroForm('Este aparelho não oferece localização.'); return; }
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocalizacao(`https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`),
      () => setErroForm('Localização não permitida — sem problema, o endereço escrito basta.'),
      { timeout: 10000 }
    );
  };

  const enviarPedido = (e: React.FormEvent) => {
    e.preventDefault();
    if (!carrinho.length) return;
    if (!form.nome.trim() || !form.whatsapp.trim()) { setErroForm('Preencha seu nome e seu WhatsApp.'); return; }
    if (form.entrega === 'entrega' && (!form.rua.trim() || !form.numero.trim() || !form.bairro.trim())) {
      setErroForm('Para entrega, preencha rua, número e bairro.'); return;
    }
    if (temRestrito && !form.maior18) {
      setErroForm('Confirme que você tem 18 anos ou mais.'); return;
    }
    localStorage.setItem('adegaCliente', JSON.stringify(form));
    const codigo = Math.random().toString(36).slice(2, 8).toUpperCase();
    const linhas = [
      'Quero pedir na Adega 24 Horas:',
      ...carrinho.map(i => typeof i.produto.price === 'number'
        ? `${i.quantidade}x ${i.produto.name} — R$ ${fmt(i.produto.price * i.quantidade)}`
        : `${i.quantidade}x ${i.produto.name} — preço a confirmar com a Adega (NÃO incluído no total pago)`),
      ...(totalCarrinho > 0 ? [`Total pago no Mercado Pago: R$ ${fmt(totalCarrinho)}`] : []),
      '',
      `Nome: ${form.nome}`,
      `WhatsApp: ${form.whatsapp}`,
    ];
    if (form.entrega === 'entrega') {
      linhas.push(`Entrega: ${form.rua}, ${form.numero}${form.complemento ? ' - ' + form.complemento : ''} - ${form.bairro}${form.cep ? ' - CEP ' + form.cep : ''}`);
      if (form.referencia) linhas.push(`Referência: ${form.referencia}`);
    } else {
      linhas.push('Vou retirar na Adega.');
    }
    if (localizacao) linhas.push(`Minha localização: ${localizacao}`);
    if (form.observacao) linhas.push(`Observação: ${form.observacao}`);
    if (form.entrega === 'entrega') linhas.push('Vou pedir a recolha pelo Uber aqui pelo site.');
    linhas.push(`Código do pedido: ${codigo}`);
    linhas.push('Pagamento confirmado pelo Mercado Pago.');
    setPixConfirmado(false); setCheckoutEstado('pronto'); setCheckoutErro('');
    setEtapaPix({
      produto: carrinho.map(i => `${i.quantidade}x ${i.produto.name}`).join(', '),
      itens: itensComPreco.map(i => ({ title: i.produto.name.slice(0, 80), quantity: i.quantidade, unit_price: i.produto.price || 0 })),
      destino: form.entrega === 'entrega'
        ? `${form.rua}, ${form.numero}${form.complemento ? ' - ' + form.complemento : ''} - ${form.bairro}, São Paulo - SP${form.cep ? ', ' + form.cep : ''}`
        : 'Retirada na Adega',
      coords: localizacao,
      mensagem: linhas.join('\n'),
      entrega: form.entrega === 'entrega',
      codigo,
      total: totalCarrinho > 0 ? totalCarrinho : null,
    });
    setPedidoAberto(false);
    setCarrinhoAberto(false);
  };

  const allCategories = useMemo(() => {
    const allProducts = productCategories.filter(category => category.id !== 'destaques').flatMap(category => category.products);
    return [
      ...productCategories,
      {
        id: 'todos',
        name: 'Todos',
        products: allProducts
      }
    ];
  }, []);

  const filteredProducts = useMemo(() => {
    const categoryProducts = allCategories.find(cat => cat.id === selectedCategory)?.products || [];
    
    if (!searchQuery) return categoryProducts;

    const normalizedQuery = searchQuery.toLowerCase().trim();
    return categoryProducts.filter(product => {
      const searchableText = `${product.name} ${product.description} ${product.category}`.toLowerCase();
      return searchableText.includes(normalizedQuery);
    });
  }, [selectedCategory, searchQuery, allCategories]);

  if (searchQuery && filteredProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4 text-gray-100">Nenhum produto encontrado</h2>
        <p className="text-gray-300">
          Não encontramos produtos correspondentes à sua busca: "{searchQuery}"
        </p>
      </div>
    );
  }

  return (
    <div>
      <section className="my-20 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-6xl font-extrabold text-red-900 mb-12 text-center">
          Bem-vindo à Adega Rádio Tatuapé FM
        </h1>
        <div className="bg-red-900 text-white rounded-xl shadow-lg p-12 mb-20 text-center">
          <h2 className="text-4xl font-bold mb-8">🌟 Entrega 24 Horas!</h2>
          <p className="text-2xl font-medium">
            As melhores bebidas da região com entrega em toda São Paulo.
          </p>
        </div>
      </section>

      <section>
        <div className="flex overflow-x-auto pb-4 mb-6 gap-4">
          {allCategories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                selectedCategory === category.id
                  ? 'bg-red-900 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-60 overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className={`w-full h-full ${product.isTabacco ? 'object-contain p-4 bg-white' : 'object-cover'} transform hover:scale-105 transition-transform duration-300`}
                />
                {!product.inStock && (
                  <div className="absolute top-0 right-0 bg-red-600 text-white px-3 py-1 rounded-bl-lg">
                    Esgotado
                  </div>
                )}
                {product.temperature === 'gelada' && (
                  <div className="absolute top-0 left-0 bg-blue-600 text-white px-3 py-1 rounded-br-lg">
                    Gelada
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{product.name}</h3>
                <p className="text-gray-600 mb-2">{product.description}</p>
                {product.volume && (
                  <p className="text-sm text-gray-500 mb-4">{product.volume}</p>
                )}
                {typeof product.price === 'number' ? (
                  <p className="text-2xl font-bold text-gray-900 mb-3">R$ {product.price.toFixed(2).replace('.', ',')}</p>
                ) : (
                  <p className="text-sm font-medium text-amber-700 mb-3">Preço a confirmar com a Adega</p>
                )}
                <div className="flex items-center justify-end gap-2">
                  {qtdNoCarrinho(product) > 0 ? (
                    <div className="flex items-center gap-2">
                      <button onClick={() => mudarQtd(product, -1)} className="w-10 h-10 rounded-lg bg-gray-200 text-gray-900 text-xl font-bold" aria-label="Tirar um">−</button>
                      <span className="font-bold text-gray-900 min-w-6 text-center">{qtdNoCarrinho(product)} no carrinho</span>
                      <button onClick={() => mudarQtd(product, 1)} className="w-10 h-10 rounded-lg bg-green-600 text-white text-xl font-bold" aria-label="Adicionar mais um">+</button>
                    </div>
                  ) : (
                    <button
                      onClick={() => adicionar(product)}
                      className="px-4 py-2 rounded-lg transition inline-block text-center bg-green-600 text-white hover:bg-green-700 font-medium"
                    >
                      Adicionar ao carrinho
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {totalItens > 0 && !carrinhoAberto && !pedidoAberto && !etapaPix && (
        <button onClick={() => setCarrinhoAberto(true)} className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:w-96 z-40 bg-green-600 text-white text-lg font-bold py-4 rounded-xl shadow-2xl hover:bg-green-700">
          🛒 Carrinho: {totalItens} {totalItens === 1 ? 'item' : 'itens'}{totalCarrinho > 0 ? ` • R$ ${fmt(totalCarrinho)}` : ''} — Ver carrinho
        </button>
      )}

      {carrinhoAberto && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-end md:items-center justify-center p-0 md:p-4" onClick={() => setCarrinhoAberto(false)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-white text-gray-900 w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-t-2xl md:rounded-2xl p-5">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="text-xl font-bold">🛒 Seu carrinho</h3>
              <button type="button" onClick={() => setCarrinhoAberto(false)} className="text-2xl leading-none px-2" aria-label="Fechar">×</button>
            </div>
            {carrinho.length === 0 && <p className="text-gray-600">Carrinho vazio.</p>}
            {carrinho.map(i => (
              <div key={chaveProduto(i.produto)} className="flex items-center justify-between gap-3 border-b border-gray-200 py-3">
                <div className="flex-1">
                  <p className="font-medium">{i.produto.name}</p>
                  {typeof i.produto.price === 'number'
                    ? <p className="text-sm text-gray-600">R$ {fmt(i.produto.price)} cada — <strong>R$ {fmt(i.produto.price * i.quantidade)}</strong></p>
                    : <p className="text-sm font-medium text-amber-700">Preço a confirmar com a Adega — não entra no total pago</p>}
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => mudarQtd(i.produto, -1)} className="w-9 h-9 rounded-lg bg-gray-200 font-bold text-lg" aria-label="Tirar um">−</button>
                  <span className="font-bold min-w-6 text-center">{i.quantidade}</span>
                  <button onClick={() => mudarQtd(i.produto, 1)} className="w-9 h-9 rounded-lg bg-green-600 text-white font-bold text-lg" aria-label="Adicionar mais um">+</button>
                </div>
              </div>
            ))}
            {itensSemPreco.length > 0 && (
              <p className="text-sm text-amber-700 font-medium mt-3">Item sem preço (tabacaria) vai na mensagem para a Adega confirmar o preço — ele NÃO é cobrado neste pagamento.</p>
            )}
            <p className="text-xl font-bold mt-4 mb-4">Total: R$ {fmt(totalCarrinho)}</p>
            <button type="button" disabled={!carrinho.length} onClick={() => { setErroForm(''); setCarrinhoAberto(false); setPedidoAberto(true); }} className="w-full bg-green-600 text-white text-lg font-bold py-4 rounded-lg hover:bg-green-700 disabled:opacity-50">
              Continuar pedido — um pagamento só
            </button>
            <button type="button" onClick={() => setCarrinhoAberto(false)} className="w-full mt-3 py-3 rounded-lg border border-gray-300 font-medium">Continuar comprando</button>
          </div>
        </div>
      )}

      {pedidoAberto && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-end md:items-center justify-center p-0 md:p-4" onClick={() => setPedidoAberto(false)}>
          <form
            onSubmit={enviarPedido}
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-gray-900 w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-t-2xl md:rounded-2xl p-5"
          >
            <div className="flex items-start justify-between gap-3 mb-1">
              <h3 className="text-xl font-bold">Seu pedido</h3>
              <button type="button" onClick={() => setPedidoAberto(false)} className="text-2xl leading-none px-2" aria-label="Fechar">×</button>
            </div>
            <div className="mb-3">
              {carrinho.map(i => (
                <p key={chaveProduto(i.produto)} className="font-medium">{i.quantidade}x {i.produto.name}{typeof i.produto.price === 'number' ? ` — R$ ${fmt(i.produto.price * i.quantidade)}` : ' — preço a confirmar'}</p>
              ))}
              <p className="text-lg font-bold mt-2">Total: R$ {fmt(totalCarrinho)}</p>
            </div>
            <p className="text-sm text-gray-500 mb-4">Preencha uma vez — fica guardado no seu aparelho para o próximo pedido. Depois vem o pagamento no Mercado Pago: o envio pelo WhatsApp e a recolha só liberam com o pagamento confirmado.</p>
            <label className="block text-sm font-medium mb-3">Seu nome *
              <input value={form.nome} onChange={(e) => campo('nome', e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2" autoComplete="name" />
            </label>
            <label className="block text-sm font-medium mb-3">Seu WhatsApp *
              <input value={form.whatsapp} onChange={(e) => campo('whatsapp', e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2" autoComplete="tel" inputMode="tel" placeholder="(11) 99999-9999" />
            </label>

            <div className="flex gap-4 mb-3 text-sm font-medium">
              <label className="flex items-center gap-2">
                <input type="radio" name="entrega" checked={form.entrega === 'entrega'} onChange={() => campo('entrega', 'entrega')} /> Entrega
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="entrega" checked={form.entrega === 'retirada'} onChange={() => campo('entrega', 'retirada')} /> Vou retirar
              </label>
            </div>

            {form.entrega === 'entrega' && (
              <>
                <label className="block text-sm font-medium mb-3">Rua *
                  <input value={form.rua} onChange={(e) => campo('rua', e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2" autoComplete="street-address" />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-sm font-medium mb-3">Número *
                    <input value={form.numero} onChange={(e) => campo('numero', e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2" />
                  </label>
                  <label className="block text-sm font-medium mb-3">CEP
                    <input value={form.cep} onChange={(e) => campo('cep', e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2" autoComplete="postal-code" inputMode="numeric" />
                  </label>
                </div>
                <label className="block text-sm font-medium mb-3">Bairro *
                  <input value={form.bairro} onChange={(e) => campo('bairro', e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2" />
                </label>
                <label className="block text-sm font-medium mb-3">Complemento
                  <input value={form.complemento} onChange={(e) => campo('complemento', e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2" placeholder="Apartamento, bloco, casa dos fundos..." />
                </label>
                <label className="block text-sm font-medium mb-3">Ponto de referência
                  <input value={form.referencia} onChange={(e) => campo('referencia', e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2" />
                </label>
                <button type="button" onClick={usarLocalizacao} className="mb-3 px-4 py-2 rounded-lg border border-green-600 text-green-700 font-medium">
                  {localizacao ? 'Localização anexada ✓' : 'Anexar minha localização (se permitir)'}
                </button>
              </>
            )}

            <label className="block text-sm font-medium mb-3">Observação
              <textarea value={form.observacao} onChange={(e) => campo('observacao', e.target.value)} className="mt-1 w-full border rounded-lg px-3 py-2" rows={2} placeholder="Gelada, troco para quanto, forma de pagamento..." />
            </label>

            {temRestrito && (
              <label className="flex items-center gap-2 text-sm font-medium mb-3">
                <input type="checkbox" checked={form.maior18} onChange={(e) => campo('maior18', e.target.checked)} />
                Tenho 18 anos ou mais
              </label>
            )}

            {erroForm && <p className="text-red-700 font-medium mb-3">{erroForm}</p>}

            <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700">
              Continuar para o pagamento
            </button>
          </form>
        </div>
      )}

      {etapaPix && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-end md:items-center justify-center p-0 md:p-4" onClick={() => setEtapaPix(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-gray-900 w-full max-w-lg rounded-t-2xl md:rounded-2xl p-5"
          >
            <div className="flex items-start justify-between gap-3 mb-1">
              <h3 className="text-xl font-bold">{pixConfirmado ? 'Pagamento confirmado ✓' : 'Pagamento — Mercado Pago'}</h3>
              <button type="button" onClick={() => setEtapaPix(null)} className="text-2xl leading-none px-2" aria-label="Fechar">×</button>
            </div>
            <p className="font-medium mb-1">{etapaPix.produto}</p>
            <p className="text-sm text-gray-600 mb-4">
              Código do pedido: <strong>{etapaPix.codigo}</strong><br />
              <strong>Destino:</strong> {etapaPix.destino}
            </p>

            {!pixConfirmado && (
              <>
                <p className="text-sm text-gray-600 mb-4">
                  {etapaPix.total
                    ? <>Total da compra: <strong>R$ {etapaPix.total.toFixed(2).replace('.', ',')}</strong> — já preenchido, é só autorizar o pagamento.</>
                    : 'Preço a confirmar com a Adega antes do Pix.'}
                  O envio do pedido pelo WhatsApp e a recolha só liberam depois
                  que a Adega confirmar o recebimento do Pix.
                </p>
                <button type="button" onClick={pagarNoMercadoPago} disabled={checkoutEstado === 'indo' || !etapaPix.total} className="w-full bg-sky-500 text-white text-lg font-bold py-4 rounded-lg hover:bg-sky-600 disabled:opacity-50 mb-3">
                  {checkoutEstado === 'indo' ? 'Abrindo o Mercado Pago…' : etapaPix.total ? `Pagar R$ ${etapaPix.total.toFixed(2).replace('.', ',')} no Mercado Pago` : 'Preço a confirmar'}
                </button>
                <p className="text-sm text-gray-600 mb-4">
                  Você paga no ambiente do Mercado Pago — saldo, cartão, Pix ou boleto,
                  valor já preenchido — e volta pra cá. A liberação é automática.
                </p>
                {checkoutErro && <p className="text-sm text-red-600 mb-3">{checkoutErro}</p>}
                <p className="text-sm font-medium text-amber-700 mb-4">⏳ Aguardando confirmação do pagamento…</p>
                {checkoutEstado === 'manual' && (
                  <button
                    type="button"
                    onClick={() => setPixConfirmado(true)}
                    className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700"
                  >
                    A Adega confirmou meu pagamento — liberar
                  </button>
                )}
              </>
            )}

            {pixConfirmado && (
              <>
                <p className="text-sm text-gray-600 mb-4">
                  Agora envie o pedido e, se for entrega, peça a recolha: o Uber abre
                  com a rota já preenchida — recolha na Adega, destino no seu endereço.
                  É só olhar e confirmar lá dentro.
                </p>
                <a
                  href={`https://wa.me/5511970603441?text=${encodeURIComponent(etapaPix.mensagem)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-green-600 text-white text-center text-lg font-bold py-4 rounded-lg hover:bg-green-700 mb-3"
                >
                  Enviar pedido pelo WhatsApp
                </a>
                {etapaPix.entrega && (
                  <>
                    <a
                      href={urlUber(etapaPix.destino, etapaPix.coords)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full bg-black text-white text-center text-lg font-bold py-4 rounded-lg hover:bg-gray-900"
                    >
                      Pedir recolha no Uber — rota já preenchida
                    </a>
                    <p className="text-xs text-gray-500 mt-3">
                      A confirmação final é sua, dentro do Uber, e a corrida é cobrada no seu aplicativo.
                    </p>
                  </>
                )}
              </>
            )}

            <button type="button" onClick={() => setEtapaPix(null)} className="w-full mt-4 py-3 rounded-lg border border-gray-300 font-medium">
              Voltar ao cardápio
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
