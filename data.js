/**
 * Configuración de perfil y bloques del Bento Grid.
 *
 * Para editar tus enlaces, cambiá o agregá items en `SECTIONS`.
 * Tamaños disponibles (`span`):
 *   - '1x1': cuadrado compacto
 *   - '2x1': rectangular horizontal (ancho)
 *   - '1x2': rectangular vertical (ideal para tapas de libros o arte vertical)
 *   - '2x2': cuadrado grande destacado
 *
 * Variantes (`variant`):
 *   - 'social'     : tarjeta social con tintado de marca y botón píldora
 *   - 'spotify'    : tarjeta horizontal de podcast con portada + botón Escuchar
 *   - 'featured'   : tarjeta grande 2x2 con icono, título, subtítulo e imagen encuadrada
 *   - 'map'        : mapa minimalista de ciudad estilo Bento.me con pin animado
 *   - 'letterboxd' : tarjeta oscura de cine con los tres puntos de Letterboxd
 *   - 'photo'      : fotografía full-bleed con píldora flotante translúcida
 *   - 'cover'      : tapa vertical / ilustración full-bleed con etiqueta flotante
 *   - 'horizontal' : tarjeta 2x1 con texto a la izquierda y miniatura a la derecha
 *   - 'compact'    : tarjeta 1x1 con icono de dominio, título, subtítulo y miniatura
 *   - 'quote'      : tarjeta editorial literaria con acento tipográfico
 */

export const PROFILE = {
  name: 'Carlos Quevedo Arteaga',
  handle: '@cquevedoa',
  avatar: 'assets/avatar.jpg',
  shareUrl: 'https://cquevedo.ar/links',
  bioLines: [
    'Venezuela, 1986.',
    'Neurobiólogo y Escritor.',
    'Ensayo y Errar Podcast.',
    'Based in Buenos Aires.',
  ],
};

export const SECTIONS = [
  {
    id: 'featured',
    title: null, // Sin encabezado en el bloque principal, fiel a bento.me
    cards: [
      {
        id: 'lejos-substack',
        span: '2x2',
        variant: 'featured',
        brand: 'substack',
        title: 'Lejos',
        subtitle: 'Impulso del Nervioso · Substack',
        domain: 'cquevedoa.substack.com',
        url: 'https://cquevedoa.substack.com/p/lejos?r=85fjt0&utm_campaign=post&utm_medium=web',
        image: 'assets/lejos-substack.jpg',
        imageAlt: 'Impulso del Nervioso en Substack',
      },
      {
        id: 'ensayo-y-errar',
        span: '2x1',
        variant: 'spotify',
        brand: 'spotify',
        title: 'Ensayo y Errar',
        subtitle: 'Podcast · Flórez y Quevedo',
        cta: 'Escuchar',
        url: 'https://open.spotify.com/show/3plNyS0CUi1mMyPb8fPPtI?si=eiZd9MF0TcmHjYXtu2gf8g&utm_source=copy-link',
        image: 'assets/spotify-podcast.jpg',
        imageAlt: 'Portada del podcast Ensayo y Errar',
      },
      {
        id: 'instagram',
        span: '1x1',
        variant: 'social',
        brand: 'instagram',
        title: 'Instagram',
        subtitle: '@cquevedoa',
        cta: 'Seguir',
        url: 'https://instagram.com/cquevedoa',
      },
      {
        id: 'substack',
        span: '1x1',
        variant: 'social',
        brand: 'substack',
        title: 'Substack',
        subtitle: '@cquevedoa',
        cta: 'Leer',
        url: 'https://substack.com/@cquevedoa',
      },
      {
        id: 'buenos-aires',
        span: '2x1',
        variant: 'map',
        title: 'Buenos Aires',
        subtitle: 'Argentina',
        url: 'https://maps.google.com/?q=Buenos+Aires,+Argentina',
      },
      {
        id: 'letterboxd',
        span: '2x1',
        variant: 'letterboxd',
        brand: 'letterboxd',
        title: 'Letterboxd',
        subtitle: '@cquevedoa · Diario de cine',
        cta: 'Ver perfil',
        url: 'https://letterboxd.com/cquevedoa',
      },
    ],
  },
  {
    id: 'writing',
    title: 'Textos y Publicaciones',
    cards: [
      {
        id: 'sierra-nevada',
        span: '2x2',
        variant: 'photo',
        brand: 'wordpress',
        title: 'Sierra Nevada Ground Control',
        subtitle: 'cquevedoa.wordpress.com',
        url: 'https://cquevedoa.wordpress.com/2025/04/27/sierra-nevada',
        image: 'assets/sierra-nevada.webp',
        imageAlt: 'Cumbres nevadas de Sierra Nevada entre nubes',
      },
      {
        id: 'simetria-hematoma',
        span: '1x2',
        variant: 'cover',
        brand: 'book',
        badge: 'Epílogo',
        title: 'Simetría del Hematoma',
        subtitle: 'Flora Francola · La Poeteca',
        url: 'https://lapoeteca.com/simetria-del-hematoma-flora-francola',
        image: 'assets/simetria-hematoma.webp',
        imageAlt: 'Portada de Simetría del Hematoma de Flora Francola',
        darkText: true,
      },
      {
        id: 'neurotransmisiones',
        span: '1x1',
        variant: 'photo',
        brand: 'medium',
        title: 'Neurotransmisiones',
        subtitle: 'medium.com',
        url: 'https://medium.com/cquevedoa',
        image: 'assets/neurotransmisiones.webp',
        imageAlt: 'Resonancia magnética cerebral sagital',
        compactOverlay: true,
      },
      {
        id: 'el-testigo',
        span: '1x1',
        variant: 'compact',
        brand: 'letralia',
        badge: 'Narrativa',
        title: 'El testigo',
        subtitle: 'letralia.com · 2019',
        url: 'https://letralia.com/letras/narrativaletralia/2019/05/04/el-testigo',
        image: 'assets/letralia-testigo.jpg',
        imagePosition: '72% 30%',
        imageAlt: 'Carlos Quevedo Arteaga en Letralia',
      },
    ],
  },
  {
    id: 'poetry',
    title: 'Poesía y Archivo',
    cards: [
      {
        id: 'digopalabra',
        span: '1x2',
        variant: 'cover',
        brand: 'poetry',
        badge: '2016',
        title: 'Tres poemas',
        subtitle: 'Digopalabra.txt',
        url: 'https://digopalabratxt.com/2016/11/06/tres-poemas-de-carlos-quevedo-arteaga-venezuela-1986',
        image: 'assets/digopalabra.jpg',
        imageAlt: 'Ilustración de globo aerostático nocturno en Digopalabra.txt',
      },
      {
        id: 'cromosoma-lunatico',
        span: '1x1',
        variant: 'quote',
        brand: 'poetry',
        badge: 'Poesía · 2017',
        title: 'Poemas',
        subtitle: 'Cromosoma Lunático',
        url: 'https://cromosomalunatico.wordpress.com/2017/06/24/poemas-de-carlos-quevedo-a',
      },
      {
        id: 'llenos-de-tinta',
        span: '2x1',
        variant: 'horizontal',
        brand: 'issuu',
        title: 'Llenos de Tinta',
        subtitle: 'Antología de Poesía desde Valencia · issuu.com',
        url: 'https://issuu.com/poesiavln/docs/po01_llenosdetinta-poesiadesdevalen',
        image: 'assets/llenos-de-tinta.webp',
        imageAlt: 'Portada de Llenos de Tinta, Antología de Poesía desde Valencia',
      },
      {
        id: 'letralia-poemas',
        span: '1x1',
        variant: 'compact',
        brand: 'letralia',
        badge: 'Poesía',
        title: 'Poemas en Letralia',
        subtitle: 'letralia.com · 2017',
        url: 'https://letralia.com/letras/poesialetralia/2017/08/25/poemas-93',
        image: 'assets/letralia-poemas.jpg',
        imagePosition: '86% 35%',
        imageAlt: 'Poemas de Carlos Quevedo Arteaga en Letralia',
      },
      {
        id: 'caracol-de-espuma',
        span: '2x1',
        variant: 'horizontal',
        brand: 'zine',
        title: 'Caracol de Espuma 12',
        subtitle: '“El Panfleto Literario Fotocopiado” · 2011',
        url: 'https://cuadernohipertextual.wordpress.com/2011/11/06/ediciones-anteriores-de-el-panfleto-literario-fotocopiado',
        image: 'assets/caracol-espuma.webp',
        imageAlt: 'El Caracol de Espuma Nº 12, panfleto literario fotocopiado',
      },
    ],
  },
];
