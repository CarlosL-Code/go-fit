import React from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import './style.css';

const WHATSAPP_NUMBER = '56990839768';
const wa = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: '/hero-gym.jpg',
    titleTop: 'TU MEJOR VERSIÓN',
    titleAccent: 'SE ENTRENA.',
    subtitle:
      'Entrena con equipamiento de primer nivel, planes transparentes y horarios pensados para tu día a día en GoldFit.',
  },
  {
    id: 'slide-2',
    image: '/branch-1a.jpg',
    titleTop: 'FUERZA Y',
    titleAccent: 'DISCIPLINA.',
    subtitle:
      'Salas de musculación, peso libre y racks olímpicos preparados para acompañarte en cada objetivo.',
  },
  {
    id: 'slide-3',
    image: '/branch-2a.jpg',
    titleTop: 'HORARIOS',
    titleAccent: 'FLEXIBLES.',
    subtitle:
      'Entrena desde las 06:00 hasta las 23:00 hrs de lunes a viernes, además de sábados y domingos.',
  },
];

const ACTIVITIES_MARQUEE = [
  'MUSCULACIÓN',
  'CROSSFIT',
  'ZUMBA',
  'ENTRENAMIENTO FUNCIONAL',
  'CARDIO HIIT',
  'PESO LIBRE',
  'PREPARACIÓN FÍSICA',
  'RUTINAS PERSONALIZADAS',
];

const plans = [
  {
    name: 'Plan Full',
    badge: 'MÁS ELEGIDO',
    price: '$28.990',
    period: 'Por mes',
    desc: 'Acceso total todos los días para entrenar sin límites y aprovechar cada zona del gimnasio.',
    features: [
      'Acceso ilimitado lunes a domingo',
      'Zona de musculación y peso libre',
      'Área cardio y entrenamiento funcional',
      'Atención directa para inscripción por WhatsApp',
    ],
    featured: true,
    waText: 'Hola, quiero cotizar el Plan Full ($28.990) en GoldFit.',
  },
  {
    name: 'Plan 3 veces por semana',
    badge: 'FLEXIBLE',
    price: '$24.990',
    period: 'Por mes',
    desc: 'Ideal si buscas constancia entrenando tres días a la semana a tu propio ritmo.',
    features: [
      'Entrena 3 días por semana',
      'Acceso completo a máquinas y pesas',
      'Horarios flexibles de apertura a cierre',
      'Asesoría inicial por WhatsApp',
    ],
    featured: false,
    waText:
      'Hola, quiero cotizar el Plan 3 veces por semana ($24.990) en GoldFit.',
  },
];

const schedule = [
  {
    day: 'Lunes a Viernes',
    hours: '06:00 — 23:00',
    tag: 'Horario extendido',
  },
  {
    day: 'Sábado',
    hours: '10:00 — 18:00',
    tag: 'Jornada continua',
  },
  {
    day: 'Domingo',
    hours: '10:00 — 14:00',
    tag: 'Mañana activa',
  },
];

const testimonials = [
  {
    name: 'Camila R.',
    plan: 'Plan Full',
    comment:
      'Excelente ambiente para entrenar. Las máquinas están impecables y el horario desde las 6 de la mañana me salva antes de entrar a trabajar.',
  },
  {
    name: 'Matías S.',
    plan: 'Plan Full',
    comment:
      'Lo que más destaco es la zona de peso libre y los racks. Nunca falta espacio para hacer una buena rutina de fuerza.',
  },
  {
    name: 'Valentina M.',
    plan: 'Plan 3 veces por semana',
    comment:
      'Empecé con el plan de 3 días y la atención por WhatsApp fue súper rápida. Muy motivador entrenar acá.',
  },
  {
    name: 'Cristóbal G.',
    plan: 'Plan Full',
    comment:
      'Buena música, iluminación genial y todo súper ordenado. Se nota la preocupación por mantener el gimnasio al 100%.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.1, ease: 'easeOut' },
  }),
};

function App() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [slideIndex, setSlideIndex] = React.useState(0);
  const [heroPaused, setHeroPaused] = React.useState(false);
  const [reviewIndex, setReviewIndex] = React.useState(0);
  const [reviewPaused, setReviewPaused] = React.useState(false);

  const [formName, setFormName] = React.useState('');
  const [formPlan, setFormPlan] = React.useState('Plan Full ($28.990 / mes)');
  const [formGoal, setFormGoal] = React.useState('');

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    if (heroPaused) return undefined;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroPaused, slideIndex]);

  React.useEffect(() => {
    if (reviewPaused) return undefined;
    const timer = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [reviewPaused, reviewIndex]);

  const currentSlide = HERO_SLIDES[slideIndex];
  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  const closeMenu = () => setOpen(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const nombre = formName.trim() || 'un interesado';
    const detalle = formGoal.trim()
      ? ` Mi consulta/objetivo: ${formGoal.trim()}.`
      : '';
    const message = `Hola GoldFit, soy ${nombre} y quiero cotizar el ${formPlan}.${detalle}`;
    window.open(wa(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a className="brand" href="#inicio" onClick={closeMenu}>
          <img
            src="/logo.png"
            alt="GoFitCenter Nueva Imperial"
            className="brand-logo"
          />
        </a>

        <nav className={open ? 'nav open' : 'nav'}>
          <a href="#historia" onClick={closeMenu}>
            Historia
          </a>
          <a href="#sucursal" onClick={closeMenu}>
            Sucursal
          </a>
          <a href="#planes" onClick={closeMenu}>
            Planes
          </a>
          <a href="#horarios" onClick={closeMenu}>
            Horarios
          </a>
          <a href="#referencias" onClick={closeMenu}>
            Reseñas
          </a>
        </nav>

        <div className="nav-actions">
          <a className="btn btn-primary btn-sm" href="#cotizar">
            <Icon icon="mdi:whatsapp" width="17" height="17" />
            Cotizar ahora
          </a>
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            <Icon
              icon={open ? 'solar:close-circle-bold' : 'solar:hamburger-menu-bold'}
              width="22"
              height="22"
            />
          </button>
        </div>
      </header>

      <main>
        <section
          id="inicio"
          className="hero"
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
        >
          <div className="hero-media" aria-hidden="true">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide.id}
                src={currentSlide.image}
                alt=""
                className="hero-bg-img"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 0.42, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
            </AnimatePresence>
            <div className="hero-bg-overlay" />
            <div className="hero-light-sweep" />
          </div>

          <div className="graphic" aria-hidden="true">
            GOLD
            <br />
            FIT
          </div>

          <button
            type="button"
            className="hero-nav hero-nav-prev"
            onClick={prevSlide}
            aria-label="Diapositiva anterior"
          >
            <Icon icon="solar:alt-arrow-left-bold" width="22" height="22" />
          </button>

          <button
            type="button"
            className="hero-nav hero-nav-next"
            onClick={nextSlide}
            aria-label="Siguiente diapositiva"
          >
            <Icon icon="solar:alt-arrow-right-bold" width="22" height="22" />
          </button>

          <div className="hero-content">
            <p className="location-line">
              <Icon icon="solar:map-point-bold" width="15" height="15" />
              <span>NUEVA IMPERIAL · CHILE</span>
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                className="hero-slide-copy"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <h1>
                  <span>{currentSlide.titleTop}</span>
                  <em>{currentSlide.titleAccent}</em>
                </h1>

                <p className="hero-subtitle">{currentSlide.subtitle}</p>
              </motion.div>
            </AnimatePresence>

            <div className="hero-cta">
              <a className="btn btn-primary" href="#planes">
                Ver planes y precios
              </a>
              <a
                className="btn btn-outline"
                href={wa('Hola, quiero cotizar una membresía en GoldFit.')}
                target="_blank"
                rel="noreferrer"
              >
                <Icon icon="mdi:whatsapp" width="19" height="19" />
                Cotiza con nosotros
              </a>
            </div>
          </div>

          <div className="hero-footer-bar">
            <div className="hero-bottom">
              <Icon icon="solar:clock-circle-bold" width="18" height="18" />
              <span>Lunes a viernes · 06:00 — 23:00 hrs</span>
            </div>

            <div className="hero-dots" role="tablist" aria-label="Cambiar portada">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className={`hero-dot ${idx === slideIndex ? 'active' : ''}`}
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Ir a portada ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Cinta animada de disciplinas y actividades */}
        <div className="marquee-strip" aria-label="Disciplinas y entrenamiento en GoldFit">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
                {ACTIVITIES_MARQUEE.map((activity) => (
                  <span key={`${dup}-${activity}`} className="marquee-item">
                    <span>{activity}</span>
                    <Icon
                      icon="solar:star-bold"
                      width="12"
                      height="12"
                      className="marquee-sep"
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Nuestra Historia - Split 50/50 */}
        <section id="historia" className="story-split">
          <motion.div
            className="story-image-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <img
              src="/story-gym.jpg"
              alt="Entrenamiento y motivación en GoldFit"
              className="story-photo"
            />
          </motion.div>

          <motion.div
            className="story-content-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <p className="story-kicker">NUESTRA HISTORIA</p>
            <h2 className="story-title">
              Fuerza que <em>transforma.</em>
            </h2>
            <p className="story-text">
              GoldFit nació en Nueva Imperial con una meta clara: ofrecer un espacio con estándar
              profesional, equipamiento de alto nivel y un ambiente que te motive desde el primer
              día.
            </p>
            <p className="story-text">
              Creemos en la constancia, en entrenar sin excusas y en acompañar a cada persona que
              decide dar un paso real por su salud y su fuerza.
            </p>
            <div className="story-actions">
              <a
                className="btn btn-primary"
                href={wa('Hola, quiero conocer más sobre GoldFit y cómo inscribirme.')}
                target="_blank"
                rel="noreferrer"
              >
                <Icon icon="mdi:whatsapp" width="18" height="18" />
                Sobre GoldFit
              </a>
            </div>
          </motion.div>
        </section>

        {/* Nuestra Sucursal - Zig-zag intercalado exacto:
            Fila 1: Imagen izquierda + Texto derecho
            Fila 2: Texto izquierdo + Imagen derecha */}
        <section id="sucursal" className="section-block branch-section">
          <div className="branch-zigzag">
            {/* Fila 1: Imagen izquierda / Texto derecho */}
            <motion.div
              className="branch-row"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <div className="branch-media hover-swap-card">
                <img
                  src="/branch-1a.jpg"
                  alt="Zona de musculación GoldFit"
                  className="swap-img swap-img-base"
                />
                <img
                  src="/branch-1b.jpg"
                  alt="Racks olímpicos y discos GoldFit"
                  className="swap-img swap-img-hover"
                />
              </div>

              <div className="branch-text">
                <p className="story-kicker">NUESTRA SUCURSAL</p>
                <h2>
                  CONOCE <em>GOLDFIT.</em>
                </h2>
                <p className="section-lead">
                  Recorre nuestras áreas de peso libre, máquinas guiadas y entrenamiento funcional
                  en Nueva Imperial. Pasa el cursor sobre cada imagen para descubrir otro ángulo de
                  nuestras instalaciones.
                </p>
              </div>
            </motion.div>

            {/* Fila 2: Texto izquierdo / Imagen derecha */}
            <motion.div
              className="branch-row branch-row-reverse"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <div className="branch-text">
                <p className="story-kicker">ZONA DE MUSCULACIÓN &amp; FUNCIONAL</p>
                <h2>
                  ESPACIOS PARA <em>PROGRESAR.</em>
                </h2>
                <p className="section-lead">
                  Contamos con racks olímpicos, mancuernas de alto tráfico, máquinas de última
                  generación y sector cardio en un ambiente cómodo y pensado para entrenar fuerte.
                </p>
              </div>

              <div className="branch-media hover-swap-card">
                <img
                  src="/branch-2a.jpg"
                  alt="Zona funcional y cardio GoldFit"
                  className="swap-img swap-img-base"
                />
                <img
                  src="/cta-gym.jpg"
                  alt="Entrenamiento con barra en GoldFit"
                  className="swap-img swap-img-hover"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Planes */}
        <section id="planes" className="section-block plans-section">
          <motion.div
            className="section-head"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="story-kicker">MEMBRESÍAS GOLDFIT</p>
            <h2>
              ELIGE TU <em>PLAN.</em>
            </h2>
            <p className="section-lead">
              Compara nuestras membresías y cotiza la tuya en segundos directamente por WhatsApp.
            </p>
          </motion.div>

          <div className="cards">
            {plans.map((plan, i) => (
              <motion.article
                key={plan.name}
                className={`plan-card ${plan.featured ? 'featured' : ''}`}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={i}
                whileHover={{ y: -8, transition: { duration: 0.22 } }}
              >
                <div className="plan-top">
                  <span className={`plan-badge ${plan.featured ? 'featured' : ''}`}>
                    {plan.featured && (
                      <Icon icon="solar:star-bold" width="13" height="13" />
                    )}
                    {plan.badge}
                  </span>
                </div>

                <h3>{plan.name}</h3>

                <div className="plan-price">
                  <strong>{plan.price}</strong>
                  <span>{plan.period}</span>
                </div>

                <p className="plan-desc">{plan.desc}</p>

                <ul className="plan-features">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <Icon icon="solar:check-circle-bold" width="18" height="18" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'} btn-full`}
                  href={wa(plan.waText)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon icon="mdi:whatsapp" width="20" height="20" />
                  Cotiza con nosotros
                </a>
              </motion.article>
            ))}
          </div>

          <p className="note left">
            Valores referenciales publicados. Consulta promociones vigentes y condiciones de
            inscripción por WhatsApp.
          </p>
        </section>

        {/* Horarios */}
        <section id="horarios" className="section-block">
          <motion.div
            className="section-head centered"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <h2>
              ENTRENA A <em>TU RITMO.</em>
            </h2>
            <p className="section-lead">
              Horarios pensados para que nunca te quedes sin tu sesión de entrenamiento.
            </p>
          </motion.div>

          <div className="hours-grid">
            {schedule.map((slot, i) => (
              <motion.div
                key={slot.day}
                className="hour-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={i}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="hour-card-top">
                  <Icon icon="solar:clock-circle-bold" width="20" height="20" />
                  <span className="hour-tag">{slot.tag}</span>
                </div>
                <h3>{slot.day}</h3>
                <p className="hour-time">{slot.hours}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Referencias / Comentarios de personas que entrenan */}
        <section
          id="referencias"
          className="section-block reviews-section"
          onMouseEnter={() => setReviewPaused(true)}
          onMouseLeave={() => setReviewPaused(false)}
        >
          <motion.div
            className="section-head centered"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="story-kicker">REFERENCIAS</p>
            <h2>
              LO QUE DICEN <em>NUESTROS SOCIOS.</em>
            </h2>
            <p className="section-lead">
              Experiencias reales de quienes ya entrenan cada semana en GoldFit.
            </p>
          </motion.div>

          <div className="review-arc-stage">
            <div className="review-arc-track">
              {testimonials.map((item, idx) => {
                const total = testimonials.length;
                let offset = (idx - reviewIndex + total) % total;
                if (offset > total / 2) offset -= total;

                const isCenter = offset === 0;
                const isRight = offset === 1;
                const isLeft = offset === -1;

                let animateProps = {
                  x: offset * 340,
                  y: 140,
                  rotate: offset * 14,
                  scale: 0.75,
                  opacity: 0,
                  zIndex: 0,
                };

                if (isCenter) {
                  animateProps = {
                    x: 0,
                    y: 0,
                    rotate: 0,
                    scale: 1,
                    opacity: 1,
                    zIndex: 3,
                  };
                } else if (isRight) {
                  animateProps = {
                    x: 330,
                    y: 64,
                    rotate: 11,
                    scale: 0.85,
                    opacity: 0.55,
                    zIndex: 2,
                  };
                } else if (isLeft) {
                  animateProps = {
                    x: -330,
                    y: 64,
                    rotate: -11,
                    scale: 0.85,
                    opacity: 0.55,
                    zIndex: 2,
                  };
                }

                return (
                  <motion.div
                    key={item.name}
                    className={`review-card arc-card ${isCenter ? 'active' : ''}`}
                    initial={false}
                    animate={animateProps}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setReviewIndex(idx)}
                  >
                    <div className="review-stars" aria-label="5 estrellas">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Icon key={star} icon="solar:star-bold" width="18" height="18" />
                      ))}
                    </div>
                    <p className="review-quote">“{item.comment}”</p>
                    <div className="review-author">
                      <strong>{item.name}</strong>
                      <span>{item.plan}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="news-controls">
              <button
                type="button"
                className="news-arrow"
                onClick={() =>
                  setReviewIndex(
                    (i) => (i - 1 + testimonials.length) % testimonials.length
                  )
                }
                aria-label="Comentario anterior"
              >
                <Icon icon="solar:alt-arrow-left-bold" width="18" height="18" />
              </button>

              <div className="news-dots">
                {testimonials.map((t, idx) => (
                  <button
                    key={t.name}
                    type="button"
                    className={`news-dot ${idx === reviewIndex ? 'active' : ''}`}
                    onClick={() => setReviewIndex(idx)}
                    aria-label={`Ver comentario ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                className="news-arrow"
                onClick={() =>
                  setReviewIndex((i) => (i + 1) % testimonials.length)
                }
                aria-label="Siguiente comentario"
              >
                <Icon icon="solar:alt-arrow-right-bold" width="18" height="18" />
              </button>
            </div>
          </div>
        </section>

        {/* Empieza Hoy - Imagen grande de fondo */}
        <section id="contacto" className="cta-full">
          <img src="/cta-gym.jpg" alt="" className="cta-bg-img" aria-hidden="true" />
          <div className="cta-bg-overlay" aria-hidden="true" />

          <motion.div
            className="cta-inner"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <h2>
              EMPIEZA <em>HOY.</em>
            </h2>
            <p>
              ¿Listo para dar el primer paso? Escríbenos ahora, cotiza tu plan y agenda tu
              inscripción con nuestro equipo en GoldFit.
            </p>

            <div className="cta-actions">
              <a className="btn btn-primary" href="#cotizar">
                <Icon icon="mdi:whatsapp" width="20" height="20" />
                Ir al formulario WhatsApp
              </a>
            </div>
          </motion.div>
        </section>

        {/* Formulario directo a WhatsApp */}
        <section id="cotizar" className="section-block form-section">
          <motion.div
            className="form-shell"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="form-info">
              <p className="story-kicker">CONTÁCTANOS</p>
              <h2>
                DÉJANOS TUS <em>COMENTARIOS.</em>
              </h2>
              <p className="section-lead">
                Escríbenos tus consultas o cotiza tu plan. Completa tus datos y se abrirá un
                mensaje listo para responderte de inmediato.
              </p>
            </div>

            <form className="wa-form" onSubmit={handleFormSubmit}>
              <label className="form-field">
                <span>Tu nombre</span>
                <input
                  type="text"
                  placeholder="Ej: Carlos Pérez"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                />
              </label>

              <label className="form-field">
                <span>Plan de interés</span>
                <select
                  value={formPlan}
                  onChange={(e) => setFormPlan(e.target.value)}
                >
                  <option value="Plan Full ($28.990 / mes)">
                    Plan Full — $28.990 / mes
                  </option>
                  <option value="Plan 3 veces por semana ($24.990 / mes)">
                    Plan 3 veces por semana — $24.990 / mes
                  </option>
                  <option value="Consulta general de membresías">
                    Solo consulta / información
                  </option>
                </select>
              </label>

              <label className="form-field">
                <span>¿En qué horario te gustaría entrenar? (opcional)</span>
                <textarea
                  rows="3"
                  placeholder="Ej: En las mañanas antes de las 09:00 hrs..."
                  value={formGoal}
                  onChange={(e) => setFormGoal(e.target.value)}
                />
              </label>

              <button type="submit" className="btn btn-primary btn-full">
                <Icon icon="mdi:whatsapp" width="20" height="20" />
                Enviar cotización
              </button>
            </form>
          </motion.div>
        </section>
      </main>

      <footer>
        <span className="footer-brand">
          <img
            src="/logo.png"
            alt="GoFitCenter Nueva Imperial"
            className="footer-logo"
          />
          <span>· Nueva Imperial, Chile</span>
        </span>
        <span>Demostración web comercial</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
