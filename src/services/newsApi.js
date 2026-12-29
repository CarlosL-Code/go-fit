// Servicio de noticias e historias del gimnasio.
// Puedes reemplazar NEWS_API_URL por el endpoint de tu CMS (WordPress, Strapi, etc.)
export const NEWS_API_URL =
  'https://api.rss2json.com/v1/api.json?rss_url=https://www.vitonica.com/feed/index.xml';

export const FALLBACK_STORIES = [
  {
    id: 'story-1',
    category: 'ENTRENAMIENTO',
    title: '5 ejercicios clave de fuerza para potenciar tu rendimiento semanal',
    excerpt:
      'Aprende cómo estructurar tus sesiones de tren superior e inferior para progresar sin estancarte.',
    date: 'Actualizado',
    image: '/hero-gym.jpg',
    url: '#contacto',
  },
  {
    id: 'story-2',
    category: 'COMUNIDAD',
    title: 'Cómo elegir el plan ideal según tus días disponibles de entrenamiento',
    excerpt:
      'Comparamos la frecuencia de 3 días versus acceso Full para ayudarte a mantener la constancia.',
    date: 'Actualizado',
    image: '/cta-gym.jpg',
    url: '#planes',
  },
  {
    id: 'story-3',
    category: 'RUTINA',
    title: 'Entrena temprano o de noche: beneficios de nuestro horario extendido',
    excerpt:
      'Desde las 06:00 hasta las 23:00 hrs en semana para que tu rutina se adapte a tu jornada.',
    date: 'Actualizado',
    image: '/branch-1a.jpg',
    url: '#horarios',
  },
  {
    id: 'story-4',
    category: 'TÉCNICA',
    title: 'Zona funcional y peso libre: cómo combinarlas en una misma sesión',
    excerpt:
      'Saca el máximo provecho a mancuernas, barras olímpicas y entrenamiento metabólico.',
    date: 'Actualizado',
    image: '/branch-2a.jpg',
    url: '#sucursal',
  },
];

const stripHtml = (html = '') =>
  html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

const formatDate = (dateStr) => {
  if (!dateStr) return 'Reciente';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return 'Reciente';
  return parsed.toLocaleDateString('es-CL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export async function fetchGymStories() {
  try {
    const res = await fetch(NEWS_API_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    if (!data?.items?.length) {
      return { stories: FALLBACK_STORIES, source: 'local' };
    }

    const mapped = data.items.slice(0, 8).map((item, index) => {
      const fallbackImg = FALLBACK_STORIES[index % FALLBACK_STORIES.length].image;
      const image =
        item.thumbnail ||
        item.enclosure?.link ||
        fallbackImg;

      return {
        id: item.guid || item.link || `api-story-${index}`,
        category: (item.categories?.[0] || 'ENTRENAMIENTO').toUpperCase(),
        title: item.title || 'Novedad fitness',
        excerpt: stripHtml(item.description).slice(0, 120) + '...',
        date: formatDate(item.pubDate),
        image,
        url: item.link || '#noticias',
      };
    });

    return { stories: mapped, source: 'api' };
  } catch {
    return { stories: FALLBACK_STORIES, source: 'local' };
  }
}
