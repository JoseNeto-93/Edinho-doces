import { ProductCategory, Differential, GalleryItem, Testimonial, CounterStat } from './types';
import faixadaImg from './fotos/faixada.png';
import prateleiraImg from './fotos/prateleira.png';
import corredorImg from './fotos/corredor.png';
import estoqueImg from './fotos/estoque.png';
import chocolatesImg from './assets/images/chocolates_category_1781526244946.jpg';
import candiesImg from './assets/images/candies_category_1781526258961.jpg';
import partyPackImg from './assets/images/party_packaging_1781526273381.jpg';

// Let's reference our custom generated images and high quality public stock assets
export const HERO_IMAGE = faixadaImg;

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'chocolates',
    name: 'Chocolates',
    icon: 'Cake',
    color: 'from-amber-800 to-amber-950',
    image: chocolatesImg,
    description: 'Chocolates finos, barras, bombons, trufas e chocolates forneáveis para receitas culinárias das melhores marcas.'
  },
  {
    id: 'balas',
    name: 'Balas & Gomas',
    icon: 'Candy',
    color: 'from-red-500 to-pink-600',
    image: candiesImg,
    description: 'Balas mastigáveis, duras, chicletes, guloseimas de gelatinas, marshmallows e pirulitos que fazem a alegria!'
  },
  {
    id: 'confeitos',
    name: 'Confeitos & Sobremesas',
    icon: 'Cookie',
    color: 'from-yellow-500 to-amber-600',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=600',
    description: 'Granulados, confeitos coloridos, coberturas, caldas, corantes e ingredientes premium para confeitaria.'
  },
  {
    id: 'artigos_festa',
    name: 'Artigos para Festa',
    icon: 'PartyPopper',
    color: 'from-purple-600 to-indigo-700',
    image: partyPackImg,
    description: 'Bexigas, balões metalizados, velas temáticas, descartáveis coloridos, painéis e enfeites de mesa para aniversários.'
  },
  {
    id: 'embalagens',
    name: 'Embalagens',
    icon: 'Gift',
    color: 'from-blue-600 to-cyan-700',
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=600',
    description: 'Sacos decorados, caixas para bombons, fitas de cetim, sacolas de presente, potes plásticos e embalagens descartáveis.'
  },
  {
    id: 'doces_geral',
    name: 'Doces em Geral',
    icon: 'Sparkles',
    color: 'from-rose-500 to-orange-500',
    image: 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&q=80&w=600',
    description: 'Doces tradicionais como paçoca, doce de leite, marias-moles, suspiros, além de chicletes e novidades importadas.'
  }
  ,
  {
    id: 'faixada',
    name: 'Faixada da Loja',
    icon: 'Shop',
    color: 'from-green-600 to-emerald-700',
    image: faixadaImg,
    description: 'Nossa fachada e entrada principal — venha nos visitar na Padre Albuquerque.'
  }
];

export const DIFFERENTIALS: Differential[] = [
  {
    id: 'sortimento',
    title: 'Grande variedade de produtos',
    description: 'De chocolates artesanais a decorações para festas inteiras, nosso catálogo conta com milhares de itens para todos os seus desejos.',
    iconName: 'Sparkles'
  },
  {
    id: 'atendimento',
    title: 'Atendimento personalizado',
    description: 'Nossa equipe está pronta para orientar você na escolha das quantidades corretas para sua festa ou comércio.',
    iconName: 'Heart'
  },
  {
    id: 'localizacao',
    title: 'Localização central',
    description: 'Situado no coração de Itapetininga, facilitando o acesso e retirada rápida de suas encomendas com excelente estrutura.',
    iconName: 'MapPin'
  },
  {
    id: 'precos',
    title: 'Preços competitivos',
    description: 'As melhores marcas do mercado nacional e importados com descontos imperdíveis para compras no varejo ou atacado.',
    iconName: 'TrendingDown'
  },
  {
    id: 'festas',
    title: 'Produtos para festas e eventos',
    description: 'Fornecemos tudo que sua recepção precisa, desde os doces de cortesia aos descartáveis e itens de decoração temática.',
    iconName: 'PartyPopper'
  },
  {
    id: 'qualidade',
    title: 'Qualidade garantida',
    description: 'Trabalhamos em parceria com as maiores fabricantes de doces e insumos alimentícios, zelando pela data de validade e frescor.',
    iconName: 'Award'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal_1',
    title: 'Exposição de Produtos',
    category: 'sweets',
    categoryLabel: 'Doces & Chocolates',
    image: prateleiraImg,
    description: 'Nossos balcões refrigerados de chocolates especiais repletos de barras, bombons e coberturas de marcas nacionais e internacionais.'
  },
  {
    id: 'gal_2',
    title: 'Artigos Festivos para Aniversário',
    category: 'party',
    categoryLabel: 'Artigos de Festa',
    image: partyPackImg,
    description: 'Variedade incrível de bexigas especiais, balões cromados, velas cintilantes e adereços temáticos para deixar seu evento mágico.'
  },
  {
    id: 'gal_3',
    title: 'Corredores de Doces e Guloseimas',
    category: 'sweets',
    categoryLabel: 'Doces & Chocolates',
    image: corredorImg,
    description: 'Guloseimas coloridas de todos os tipos: gomas de amido, gelatinas temáticas, pirulitos recheados e os doces mais buscados pelas crianças.'
  },
  {
    id: 'gal_4',
    title: 'Embalagens e Laços Decorados',
    category: 'packaging',
    categoryLabel: 'Embalagens',
    image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=600',
    description: 'Opções de saquinhos decorativos, fitas adesivas coloridas, caixas estruturadas de presente e insumos descartáveis plásticos.'
  },
  {
    id: 'gal_5',
    title: 'Interior Amplo e Organizado',
    category: 'store',
    categoryLabel: 'Nossa Loja',
    image: estoqueImg,
    description: 'Ambiente climatizado, com corredores amplos e identificados para facilitar suas compras com velocidade e máximo conforto.'
  },
  {
    id: 'gal_6',
    title: 'Kit Festas e Customizações',
    category: 'party',
    categoryLabel: 'Artigos de Festa',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600',
    description: 'Elementos decorativos premium e displays prontos para facilitar a decoração de casamentos, aniversários e comemorações corporativas.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test_1',
    name: 'Alessandra M. de Oliveira',
    role: 'Mãe e Organizadora de Festas',
    rating: 5,
    comment: 'Sempre encontro TUDO que preciso para as festinhas dos meus filhos na Edinho Doces! A variedade de bexigas e doces é fantástica e os valores de embalagens atacado são excelentes. Atendimento nota dez!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    date: 'Maio de 2026'
  },
  {
    id: 'test_2',
    name: 'Ricardo Augusto Silva',
    role: 'Confeiteiro Profissional (Itapetininga)',
    rating: 5,
    comment: 'Compro minhas marcas de chocolate favoritas e granulados especiais semanalmente. O estoque está sempre cheio, as datas de validade são perfeitas e a localização na Padre Albuquerque facilita muito meu corre.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    date: 'Junho de 2026'
  },
  {
    id: 'test_3',
    name: 'Mariana Costa Ferreira',
    role: 'Dona de Buffet de Eventos',
    rating: 5,
    comment: 'Uma parceria incrível! Quando preciso de descartáveis temáticos ou guloseimas corporativas em grande escala, a Edinho Doces me entrega com total presteza e o preço é imbatível na região.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    date: 'Abril de 2026'
  }
];

export const STATS: CounterStat[] = [
  { id: 'stat_products', value: 1000, suffix: '+', label: 'Produtos em Estoque' },
  { id: 'stat_clients', value: 500, suffix: '+', label: 'Clientes Atendidos/Dia' },
  { id: 'stat_years', value: 5, suffix: '+', label: 'Anos de Tradição' },
  { id: 'stat_satisfaction', value: 100, suffix: '%', label: 'Satisfação de Clientes' }
];

export const INSTITUTIONAL_INFO = {
  name: 'Edinho Doces',
  address: 'Rua Padre Albuquerque, 1670',
  neighborhood: 'Centro',
  city: 'Itapetininga',
  state: 'SP',
  zip: '18200-055',
  phone: '(15) 99173-3957',
  whatsappLink: 'https://wa.me/5515991733957?text=Ol%C3%A1%21+Gostaria+de+solicitar+um+or%C3%A7amento+de+doces+e+artigos+para+festa.',
  openingHours: [
    { days: 'Segunda a Sexta', hours: '08:00 às 18:30' },
    { days: 'Sábado', hours: '08:00 às 13:00' }
  ],
  mapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.040203534571!2d-48.053835624733355!3d-23.590299678782064!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c5ca0fd6f8e775%3A0xe5393b48f94fa2b1!2sR.%20Padre%20Albuquerque%2C%201670%20-%20Centro%2C%20Itapetininga%20-%20SP%2C%2018200-055!5e0!3m2!1spt-BR!2sbr!4v1718451152200!5m2!1spt-BR!2sbr'
};
