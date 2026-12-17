export type BlogCategory =
  | 'Gestão de risco'
  | 'Mini-índice'
  | 'Mini-dólar'
  | 'Método'
  | 'Psicologia do trader'
  | 'Cripto'
  | 'Mentoria'

export type BlogPost = {
  slug: string
  category: BlogCategory
  title: string
  excerpt: string
  minutes: number
  date: string
  author: string
  /** Rótulo e barras da capa desenhada, usada quando o post não tem foto. */
  tag: string
  bars: number[]
  /** Foto de capa, quando existir. */
  cover?: { src: string; alt: string; position?: string }
  featured?: boolean
}

const shapes = {
  rise: [30, 48, 40, 62, 54, 78, 100],
  fall: [90, 72, 80, 56, 64, 40, 30],
  swing: [40, 70, 36, 82, 44, 92, 60],
  flat: [56, 56, 60, 52, 58, 54, 62],
  climb: [20, 34, 52, 46, 68, 84, 100],
  chop: [70, 40, 84, 30, 90, 50, 76],
}

export const posts: BlogPost[] = [
  {
    slug: 'como-definir-o-stop-antes-de-entrar-no-trade',
    category: 'Gestão de risco',
    title: 'Como definir o stop antes de entrar no trade',
    excerpt:
      'O stop que você decide depois da entrada costuma ser o stop que você move. Neste artigo, o passo a passo que os mentores usam para marcar stop e alvo no gráfico antes de enviar a ordem.',
    minutes: 8,
    date: '12 dez 2026',
    author: 'Equipe Leapfy',
    tag: 'STOP',
    bars: shapes.rise,
    cover: {
      src: '/images/blog-stop-capa.webp',
      alt: 'Mão anotando entrada, stop e alvo num caderno diante de um gráfico de candles',
      position: '55% 60%',
    },
    featured: true,
  },
  {
    slug: 'tamanho-de-posicao-quanto-arriscar-por-operacao',
    category: 'Gestão de risco',
    title: 'Tamanho de posição: quanto arriscar por operação',
    excerpt:
      'Como calcular contratos e ações a partir da distância do stop e do risco que você aceita por trade.',
    minutes: 7,
    date: '10 dez 2026',
    author: 'Equipe Leapfy',
    tag: 'RISCO',
    bars: shapes.rise,
  },
  {
    slug: 'rompimento-ou-falso-rompimento-no-win',
    category: 'Mini-índice',
    title: 'Rompimento ou falso rompimento: o que observar no WIN',
    excerpt:
      'Volume, região de preço e o primeiro pullback. Os sinais que os mentores conferem antes de comprar um rompimento.',
    minutes: 9,
    date: '8 dez 2026',
    author: 'Equipe Leapfy',
    tag: 'WIN',
    bars: shapes.climb,
  },
  {
    slug: 'como-ler-a-abertura-do-mini-dolar',
    category: 'Mini-dólar',
    title: 'Como ler a abertura do mini-dólar',
    excerpt:
      'O que acompanhar nos primeiros minutos do WDO e por que tantos alunos preferem esperar a primeira hora.',
    minutes: 6,
    date: '5 dez 2026',
    author: 'Equipe Leapfy',
    tag: 'WDO',
    bars: shapes.swing,
  },
  {
    slug: 'diario-de-trades-o-que-registrar',
    category: 'Método',
    title: 'Diário de trades: o que registrar em cada operação',
    excerpt:
      'Entrada, stop, alvo, motivo e o que você sentiu. Um modelo de registro que facilita a revisão do mentor.',
    minutes: 5,
    date: '3 dez 2026',
    author: 'Equipe Leapfy',
    tag: 'DIÁRIO',
    bars: shapes.flat,
  },
  {
    slug: 'overtrading-como-perceber',
    category: 'Psicologia do trader',
    title: 'Overtrading: como perceber que você está operando demais',
    excerpt:
      'Sinais no seu diário que mostram excesso de operações e um limite diário simples para começar.',
    minutes: 6,
    date: '1 dez 2026',
    author: 'Equipe Leapfy',
    tag: 'MENTE',
    bars: shapes.chop,
  },
  {
    slug: 'operacoes-em-usdt-no-diario',
    category: 'Cripto',
    title: 'Operações em USDT: como ler o resultado no seu diário',
    excerpt:
      'Por que o resultado em cripto aparece em USDT e como comparar com as suas operações na B3.',
    minutes: 5,
    date: '28 nov 2026',
    author: 'Equipe Leapfy',
    tag: 'USDT',
    bars: shapes.fall,
  },
  {
    slug: 'plano-de-trade-em-uma-pagina',
    category: 'Método',
    title: 'Plano de trade em uma página',
    excerpt:
      'Os campos que cabem numa folha e respondem o que operar, quando entrar e quando parar no dia.',
    minutes: 8,
    date: '25 nov 2026',
    author: 'Equipe Leapfy',
    tag: 'PLANO',
    bars: shapes.climb,
  },
  {
    slug: 'stop-no-grafico-ou-stop-financeiro',
    category: 'Gestão de risco',
    title: 'Stop no gráfico ou stop financeiro?',
    excerpt: 'As diferenças entre os dois jeitos de definir a saída e quando cada um faz sentido.',
    minutes: 7,
    date: '21 nov 2026',
    author: 'Equipe Leapfy',
    tag: 'STOP',
    bars: shapes.rise,
  },
  {
    slug: 'o-que-o-mentor-olha-na-revisao',
    category: 'Mentoria',
    title: 'O que o mentor olha quando revisa uma operação',
    excerpt:
      'O roteiro de revisão da Leapfy, do motivo da entrada ao respeito ao stop, explicado por um mentor.',
    minutes: 6,
    date: '18 nov 2026',
    author: 'Equipe Leapfy',
    tag: 'REVISÃO',
    bars: shapes.swing,
  },
]

export const blogFilters: ('Todos' | BlogCategory)[] = [
  'Todos',
  'Gestão de risco',
  'Mini-índice',
  'Mini-dólar',
  'Método',
  'Psicologia do trader',
  'Cripto',
]

export const featuredPost = posts.find((p) => p.featured) ?? posts[0]

export function postHref(post: Pick<BlogPost, 'slug'>) {
  return `/blog/${post.slug}`
}

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug)
}
