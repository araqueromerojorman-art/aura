// ─────────────────────────────────────────────
// site.js — Archivo de configuración AURA
// WHITE-LABEL: Edita este archivo para cada cliente.
// Luego cambia public/logo.svg y haz deploy.
// ─────────────────────────────────────────────

export const SITE = {
  // ── Marca ───────────────────────────────────
  // Cambia name, tagline, description y logo para cada cliente.
  brand: {
    name: "AURA",
    tagline: "Soluciones tecnológicas para tu negocio",
    description:
      "Creamos aplicaciones móviles, PWAs y páginas web para negocios que quieren crecer sin pagar una fortuna.",
    logo: "/logo.svg",
    favicon: "/favicon.svg",
  },

  // ── SEO ─────────────────────────────────────
  // title: aparece en la pestaña del navegador
  seo: {
    title: "AURA - Soluciones Tecnológicas",
    titleTemplate: "%s | AURA",
    description:
      "Desarrollamos apps, PWAs y páginas web para pequeños y medianos negocios en Colombia.",
    lang: "es",
  },

  // ── Colores ──────────────────────────────────
  // Estos colores se inyectan como variables CSS en cada página.
  // Cambia primary y accent para adaptar la identidad visual al cliente.
  colors: {
    primary: "#7C3AED",
    primaryDark: "#5B21B6",
    accent: "#F59E0B",
    dark: "#0F172A",
    light: "#F5F3FF",
  },

  // ── Contacto ────────────────────────────────
  // whatsapp: solo dígitos, con código de país (ej: 573001234567)
  contact: {
    phone: "+57 301 700 6714",
    whatsapp: "573017006714",
    email: "appsandres300@gmail.com",
    address: "Medellín, Colombia",
  },

  // ── Estadísticas (hero) ──────────────────────
  // Aparecen en la barra inferior del hero del homepage.
  stats: [
    { value: "50+", label: "proyectos entregados" },
    { value: "100%", label: "clientes satisfechos" },
    { value: "2-7 días", label: "entrega promedio" },
  ],

  // ── Planes / Servicios ───────────────────────
  // id: identificador único (no cambiar si ya está en uso)
  // basePrice: precio en COP sin separadores
  // extras[].price: también en COP
  plans: [
    {
      id: "web",
      title: "Página Web",
      icon: "🌐",
      basePrice: 350000,
      shortDesc: "Tu tarjeta de presentación digital. Google Maps, WhatsApp directo y diseño responsive.",
      includes: [
        "Información completa del negocio",
        "Botón de WhatsApp directo",
        "Google Maps integrado",
        "Enlaces a redes sociales",
        "Diseño responsive (celular + computador)",
      ],
      idealFor: "Negocios locales que quieren empezar su presencia digital y otros",
      extras: [
        { id: "w-logo", label: "Diseño de logo + identidad visual", price: 150000 },
        { id: "w-content", label: "Carga de contenido inicial", price: 100000 },
        { id: "w-seo", label: "Posicionamiento en Google (SEO)", price: 150000 },
        { id: "w-blog", label: "Blog integrado", price: 150000 },
      ],
    },
    {
      id: "catalog",
      title: "Catálogo Digital",
      icon: "🛍️",
      basePrice: 700000,
      shortDesc: "Tu tienda abierta 24/7. Productos con fotos, categorías y pedidos automáticos por WhatsApp.",
      includes: [
        "Catálogo de productos con fotos y precios",
        "Categorías para organizar",
        "Carrito de compras",
        "Pedidos automáticos por WhatsApp",
        "Diseño responsive",
      ],
      idealFor: "Tiendas de ropa, artesanías, repostería, ferreterías y otros",
      extras: [
        { id: "c-logo", label: "Diseño de logo", price: 150000 },
        { id: "c-load", label: "Carga de productos", price: 150000 },
        { id: "c-photos", label: "Carga de imágenes", price: 150000 },
        { id: "c-seo", label: "Posicionamiento en Google (SEO)", price: 150000 },
      ],
    },
    {
      id: "system",
      title: "Sistema de Gestión",
      icon: "⚙️",
      basePrice: 1200000,
      shortDesc: "Controla tu negocio desde un solo lugar. POS, inventario, clientes y reportes en tiempo real.",
      includes: [
        "Punto de venta (POS)",
        "Control de inventario en tiempo real",
        "Registro de clientes",
        "Reportes de ventas y ganancias",
        "Caja diaria",
      ],
      idealFor: "Distribuidoras, ferreterías, minimarket, bodegas y otros",
      extras: [
        { id: "s-train", label: "Capacitación del personal", price: 150000 },
        { id: "s-migrate", label: "Migración de datos desde Excel", price: 200000 },
        { id: "s-reports", label: "Reportes personalizados extra", price: 150000 },
        { id: "s-invoice", label: "Facturación electrónica", price: 200000 },
      ],
    },
    {
      id: "app",
      title: "Aplicación Móvil",
      icon: "📱",
      basePrice: 2000000,
      shortDesc: "Tu propia app para fidelizar clientes. Catálogo, notificaciones push y perfil de usuario.",
      includes: [
        "App para Android (APK)",
        "Versión web incluida",
        "Catálogo de productos",
        "Notificaciones push",
        "Perfil de usuario",
      ],
      idealFor: "Restaurantes, tiendas, gimnasios, clínicas y otros",
      extras: [
        { id: "a-store", label: "Publicación en Play Store", price: 250000 },
        { id: "a-design", label: "Diseño de icono y splash screen", price: 100000 },
        { id: "a-panel", label: "Panel administrador web", price: 300000 },
      ],
    },
    {
      id: "social",
      title: "Redes Sociales",
      icon: "📢",
      basePrice: 250000,
      shortDesc: "Presencia profesional en redes sin que tú hagas nada. Diseños, gestión y reportes mensuales.",
      includes: [
        "10 diseños visuales al mes",
        "Community management",
        "Atención a clientes",
        "Reporte mensual de resultados",
      ],
      idealFor: "Emprendedores, profesionales, dueños de negocio y otros",
      extras: [
        { id: "so-extra", label: "+10 diseños adicionales al mes", price: 100000 },
        { id: "so-video", label: "Edición de video TikTok/Reels", price: 150000 },
        { id: "so-ads", label: "Configuración de anuncios (Meta/Google)", price: 200000 },
      ],
    },
    {
      id: "linkpage",
      title: "LinkPage",
      icon: "🔗",
      basePrice: 50000,
      shortDesc: "Tu página personal de enlaces. Ideal para TikTok, Instagram y WhatsApp en un solo lugar.",
      includes: [
        "Enlaces ilimitados",
        "Diseño con logo y colores personalizados",
        "Botón WhatsApp directo",
        "Google Maps integrado",
        "Diseño responsive",
      ],
      idealFor: "Emprendedores, creadores de contenido, tiendas pequeñas y otros",
      extras: [
        { id: "lp-pro", label: "Plan Pro (estadísticas de clics)", price: 50000 },
        { id: "lp-premium", label: "Plan Premium (portada + multi-páginas + estadísticas)", price: 150000 },
        { id: "lp-domain", label: "Dominio personalizado (.com)", price: 45000 },
      ],
    },
  ],

  // ── FAQ ──────────────────────────────────────
  // Aparece en el homepage con acordeón. Edita según el cliente.
  faq: [
    {
      q: "¿Cuánto tiempo toma desarrollar una página web?",
      a: "Dependiendo de la complejidad, entre 2 y 7 días hábiles. Una página simple puede estar lista en 48 horas.",
    },
    {
      q: "¿Necesito saber de tecnología para manejar mi sitio?",
      a: "Para nada. Te entregamos todo funcionando y te explicamos lo básico para que lo uses sin complicaciones.",
    },
    {
      q: "¿Cómo es el proceso de pago?",
      a: "Trabajamos con el 50% al iniciar y el 50% al entregar. Aceptamos transferencias, Nequi y efectivo.",
    },
    {
      q: "¿Ofrecen mantenimiento después de entregar?",
      a: "Sí. Por una tarifa mensual o anual nos encargamos de actualizaciones, soporte y cualquier ajuste que necesites.",
    },
    {
      q: "¿Pueden hacer proyectos para negocios fuera de Colombia?",
      a: "Sí, trabajamos con clientes en toda Latinoamérica. Nos coordinamos por WhatsApp y videollamada sin problema.",
    },
  ],

  // ── Testimonios ──────────────────────────────
  // Aparecen en el homepage. Agrega fotos opcionales con avatarInitials.
  testimonials: [
    {
      name: "Laura Martínez",
      role: "Dueña de tienda de ropa",
      text: "AURA me hizo el catálogo online en 4 días. Ahora mis clientes hacen pedidos por WhatsApp sin que yo tenga que explicar nada. Mis ventas subieron un 30% el primer mes.",
      avatarInitials: "LM",
      avatarColor: "#6366F1",
    },
    {
      name: "Carlos Pineda",
      role: "Administrador de distribuidora",
      text: "El sistema de inventario que me entregaron reemplazó 3 hojas de Excel que yo manejaba. Ahora sé en tiempo real qué hay en bodega y mis empleados lo usan sin capacitación larga.",
      avatarInitials: "CP",
      avatarColor: "#0891B2",
    },
    {
      name: "Valentina Ríos",
      role: "Emprendedora digital",
      text: "Por el precio que pagué, esperaba algo simple. Me entregaron una landing page que parece de empresa grande. Varios clientes me han preguntado quién me la hizo.",
      avatarInitials: "VR",
      avatarColor: "#F97316",
    },
  ],

  // ── Equipo (página Nosotros) ─────────────────
  // WHITE-LABEL: Reemplaza con descripciones reales del cliente.
  team: [
    { role: "Diseñador UX/UI", icon: "🎨" },
    { role: "CTO", icon: "💻" },
    { role: "D. Administrativo", icon: "📊" },
    { role: "D. Marketing", icon: "📈" },
    { role: "D. Comercial", icon: "🤝" },
    { role: "Equipo de Soporte 24/7", icon: "🔧" },
  ],

  // ── Portafolio ───────────────────────────────
  // WHITE-LABEL: Reemplaza con proyectos reales del cliente.
  // type debe coincidir con un plan id (web, catalog, system, app, social, linkpage)
  portfolio: [
    {
      title: "Dealuxe Store",
      type: "web",
      typeLabel: "Tienda Online",
      desc: "Tienda online con productos, carrito de compras y pedidos por WhatsApp. Proyecto propio.",
      accent: "#6366F1",
      icon: "🛍️",
      screenshots: [
        { src: "/screenshots/dealuxe-store.png", label: "Inicio" },
      ],
      url: "https://dealuxe-store.vercel.app/",
      note: "Proyecto personal — puedes verlo funcionando en vivo.",
    },
    {
      title: "Free South — Vitrina Online",
      type: "catalog",
      typeLabel: "Catálogo Digital",
      desc: "Catálogo digital con +80 productos, pedidos por WhatsApp y conexión directa al panel administrativo.",
      accent: "#6366F1",
      icon: "🛍️",
      screenshots: [
        { src: "/screenshots/freesouth-vitrina.png", label: "Vitrina" },
      ],
      note: "Esta vitrina se conecta en tiempo real al panel administrativo. Productos, stock y pedidos se gestionan desde un solo lugar.",
    },
    {
      title: "Free South — Panel Administrativo",
      type: "system",
      typeLabel: "Sistema de Gestión",
      desc: "Panel completo con POS, inventario, carga masiva, reportes, estadísticas y catálogo WhatsApp.",
      accent: "#0891B2",
      icon: "⚙️",
      screenshots: [
        { src: "/screenshots/freesouth-pos.png", label: "POS" },
        { src: "/screenshots/freesouth-cargamasiva.png", label: "Carga Masiva" },
        { src: "/screenshots/freesouth-reportes.png", label: "Reportes" },
        { src: "/screenshots/freesouth-estadisticas.png", label: "Estadísticas" },
        { src: "/screenshots/freesouth-whatsapp.png", label: "Catálogo WhatsApp" },
        { src: "/screenshots/freesouth-inventario.png", label: "Inventario" },
      ],
    },
    {
      title: "Free South — LinkPages",
      type: "linkpage",
      typeLabel: "LinkPage",
      desc: "Mini página tipo Linktree con enlaces personalizados para TikTok y redes sociales.",
      accent: "#8B5CF6",
      icon: "🔗",
      screenshots: [
        { src: "/screenshots/freesouth-linkpages.png", label: "Vista completa" },
      ],
    },
    {
      title: "Tienda Online — Moda Local",
      type: "catalog",
      typeLabel: "Catálogo Digital",
      desc: "Catálogo con +80 productos, carrito y pedidos automáticos por WhatsApp. Listo en 5 días.",
      accent: "#6366F1",
      icon: "🛍️",
    },
    {
      title: "Sistema de Inventario — Distribuidora",
      type: "system",
      typeLabel: "Sistema de Gestión",
      desc: "Control de stock en tiempo real, punto de venta y reportes semanales. Reemplazó 4 hojas de Excel.",
      accent: "#0891B2",
      icon: "⚙️",
    },
    {
      title: "Landing Page — Consultora",
      type: "web",
      typeLabel: "Página Web",
      desc: "Página profesional con SEO local, mapa y WhatsApp directo. Posicionada en Google en 3 semanas.",
      accent: "#10B981",
      icon: "🌐",
    },
    {
      title: "App de Pedidos — Restaurante",
      type: "app",
      typeLabel: "Aplicación Móvil",
      desc: "App Android para que los clientes hagan pedidos y vean el menú del día. Notificaciones push incluidas.",
      accent: "#F97316",
      icon: "📱",
    },
    {
      title: "Gestión de Redes — Peluquería",
      type: "social",
      typeLabel: "Redes Sociales",
      desc: "Community management mensual: 15 diseños, historias diarias y reporte de alcance. +200 seguidores en un mes.",
      accent: "#EC4899",
      icon: "📢",
    },
    {
      title: "Catálogo + App — Ferretería",
      type: "catalog",
      typeLabel: "Catálogo Digital",
      desc: "Catálogo digital con búsqueda por referencia y pedidos empresariales. Integración con WhatsApp Business.",
      accent: "#8B5CF6",
      icon: "🔧",
    },
  ],

  // ── Valores (página Nosotros) ─────────────────
  values: [
    {
      icon: "⚡",
      title: "Velocidad",
      desc: "Entregamos en días, no meses. Porque tu negocio no puede esperar.",
    },
    {
      icon: "💰",
      title: "Precio justo",
      desc: "Tecnología profesional a precios que los pequeños negocios pueden pagar.",
    },
    {
      icon: "🤝",
      title: "Sin letra pequeña",
      desc: "Cotizamos claro, entregamos lo que prometemos y te explicamos todo.",
    },
    {
      icon: "🔧",
      title: "Soporte real",
      desc: "Después de entregarte el proyecto, seguimos disponibles si necesitas algo.",
    },
  ],
};
