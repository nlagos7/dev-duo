import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, ArrowRight, ExternalLink, Code2, Mail, 
  LayoutTemplate, Store, CalendarClock, Zap, Settings, ChevronLeft, ChevronRight, Grid,
  Terminal, ShieldCheck, Rocket, Database, Check
} from 'lucide-react';

// --- ÍCONOS DE MARCA PERSONALIZADOS (SVGs) ---
const GithubIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
    <path d="M9 18c-4.51 2-5-2-7-2"></path>
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const WhatsAppIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);

// --- DATOS DE PROYECTOS ---
const projects = [
  {
    title: "Gonzalo Lara Orfebre",
    category: "Catálogo Digital",
    image: "/joyasgl.jpg", 
    images: {
      desktop: "/joyasgl.jpg",
      mobile: "/joyasgl_mobile.jpg", 
      admin: "/joyasgl_admin.jpg"   
    },
    description: "Sitio elegante para alta joyería. Destaca los detalles de cada pieza y permite a los clientes contactarse o pedir cotizaciones fácilmente.",
    link: "https://joyasgl.vercel.app/"
  },
  {
    title: "NautiPrint",
    category: "Landing Page",
    image: "/nautiprint.jpg",
    images: {
      desktop: "/nautiprint.jpg",
      mobile: "/nautiprint_mobile.jpg", 
      admin: "/nautiprint_admin.jpg"   
    },
    description: "Página web para servicios de impresión 3D, pensada para que los visitantes entiendan el servicio rápidamente y puedan cotizar sin complicaciones.",
    link: "https://print-3d.nicolas0645.workers.dev/"
  },
  {
    title: "Andes Ruta",
    category: "Aplicación Web",
    image: "/andesruta.jpg",
    images: {
      desktop: "/andesruta.jpg",
      mobile: "/andesruta_mobile.jpg", 
      admin: "/andesruta_admin.jpg"   
    },
    description: "Buscador de rutas, peajes y bencineras en Chile. Utiliza mapas interactivos para ayudar a los viajeros a planificar su trayecto de forma sencilla.",
    link: "https://andesruta.com"
  },
  {
    title: "Pulso Barre",
    category: "Sitio Web Corporativo",
    image: "/pulsobarre.jpg",
    images: {
      desktop: "/pulsobarre.jpg",
      mobile: "/pulsobarre_mobile.jpg", 
      admin: "/pulsobarre_admin.jpg"   
    },
    description: "Sitio web para un centro de entrenamiento. Atractivo, moderno y enfocado en que los usuarios puedan conocer las clases y contactarse por WhatsApp.",
    link: "https://pulsobarre.vercel.app/"
  },
  {
    title: "PlanningPoints",
    category: "Plataforma de Equipo",
    image: "/planningpoints.jpg",
    images: {
      desktop: "/planningpoints.jpg",
      mobile: "/planningpoints_mobile.jpg", 
      admin: "/planningpoints_admin.jpg"   
    },
    description: "Plataforma para que equipos de trabajo puedan conectarse y organizar sus tareas en tiempo real, de manera colaborativa y visual.",
    link: "https://planningpoints.online/"
  }
];

const WHATSAPP_NUMBER = "56993364667";
const getWhatsAppUrl = (planName = "un desarrollo web") => {
  const message = `¡Hola DevDuo! Necesito cotizar ${planName}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

// --- COMPONENTES AUXILIARES ---

const ScrollToAnchor = () => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, [hash, pathname]);

  return null;
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled || !isHome
        ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/50 py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="bg-gradient-to-br from-indigo-600 to-blue-600 p-2.5 rounded-xl shadow-md shadow-blue-500/20">
              <Code2 className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tight">DevDuo</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="/#servicios" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Servicios</a>
            <Link to="/proyectos" className={`text-sm font-bold transition-colors ${!isHome ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}>Trabajos</Link>
            <a href="/#equipo" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Equipo</a>
            <a href="/#precios" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Planes</a>
            <a 
              href="/#contacto"
              className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 hover:-translate-y-0.5 transition-all shadow-md shadow-slate-900/20"
            >
              Hablemos
            </a>
          </div>

          <button className="md:hidden text-slate-900 p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 absolute w-full left-0 top-full shadow-2xl">
          <div className="px-4 py-6 space-y-2 text-center">
            <a href="/#servicios" onClick={() => setIsOpen(false)} className="block font-bold text-slate-600 hover:bg-slate-50 rounded-xl py-3 text-lg transition-colors">Servicios</a>
            <Link to="/proyectos" onClick={() => setIsOpen(false)} className={`block font-bold rounded-xl py-3 text-lg transition-colors ${!isHome ? 'text-indigo-600 bg-indigo-50/50' : 'text-slate-600 hover:bg-slate-50'}`}>Trabajos</Link>
            <a href="/#equipo" onClick={() => setIsOpen(false)} className="block font-bold text-slate-600 hover:bg-slate-50 rounded-xl py-3 text-lg transition-colors">Equipo</a>
            <a href="/#precios" onClick={() => setIsOpen(false)} className="block font-bold text-slate-600 hover:bg-slate-50 rounded-xl py-3 text-lg transition-colors">Planes</a>
            <div className="pt-4">
              <a 
                href="/#contacto" 
                onClick={() => setIsOpen(false)} 
                className="inline-block w-full bg-slate-900 text-white font-bold rounded-xl py-3.5 text-lg shadow-md"
              >
                Hablemos
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const WhatsAppFloatingButton = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-slate-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-lg hidden sm:block">
        Escríbenos al WhatsApp
        <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 border-y-8 border-y-transparent border-l-8 border-l-slate-800"></div>
      </div>
      
      <a 
        href={getWhatsAppUrl()} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-xl hover:scale-110 transition-all duration-300 relative"
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-30 animate-ping"></span>
        <WhatsAppIcon className="h-10 w-10 relative z-10" />
      </a>
    </div>
  );
};

const ProjectCard = ({ project, onImageClick }) => {
  const [activeTab, setActiveTab] = useState('desktop');
  
  const images = project.images || { desktop: project.image };
  const currentImage = images[activeTab] || project.image;

  const hasMultipleViews = (images.mobile && images.mobile !== "") || (images.admin && images.admin !== "");

  return (
    <div className="bg-white rounded-[1.5rem] overflow-hidden shadow-sm border border-slate-200/60 flex flex-col hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
      <div className="w-full bg-slate-50 border-b border-slate-100">
        <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-400"></div>
            <div className="w-3 h-3 rounded-full bg-amber-400"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
          </div>
          
          {hasMultipleViews && (
            <div className="flex items-center gap-1 bg-slate-200/60 p-1 rounded-lg">
              <button 
                onClick={() => setActiveTab('desktop')}
                className={`text-[10px] uppercase tracking-wider font-semibold px-3 py-1.5 rounded-md transition-all ${activeTab === 'desktop' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Desktop
              </button>
              {images.mobile && images.mobile !== "" && (
                <button 
                  onClick={() => setActiveTab('mobile')}
                  className={`text-[10px] uppercase tracking-wider font-semibold px-3 py-1.5 rounded-md transition-all ${activeTab === 'mobile' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Mobile
                </button>
              )}
              {images.admin && images.admin !== "" && (
                <button 
                  onClick={() => setActiveTab('admin')}
                  className={`text-[10px] uppercase tracking-wider font-semibold px-3 py-1.5 rounded-md transition-all ${activeTab === 'admin' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Admin
                </button>
              )}
            </div>
          )}
        </div>
        
        <div 
          className="aspect-video w-full bg-slate-100 overflow-hidden relative cursor-zoom-in"
          onClick={() => onImageClick({ project, activeTab })}
        >
          <div className="absolute inset-0 bg-slate-800/0 group-hover:bg-slate-800/10 transition-colors duration-300 z-10 flex items-center justify-center">
            <span className="bg-white/95 text-slate-800 px-6 py-3 rounded-full font-semibold text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg transform translate-y-4 group-hover:translate-y-0 flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-500" /> Ver imagen completa
            </span>
          </div>
          <img 
            src={currentImage} 
            alt={project.title} 
            className={`w-full h-full transform group-hover:scale-105 transition-transform duration-700 ${activeTab === 'mobile' ? 'object-contain object-top bg-slate-50 py-4 px-2' : 'object-cover object-top'}`} 
          />
        </div>
      </div>

      <div className="p-8 flex-grow flex flex-col bg-white relative">
        <div className="absolute top-0 right-8 -translate-y-1/2 bg-indigo-100 text-indigo-700 border border-indigo-200 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
          {project.category}
        </div>
        <h4 className="text-xl font-extrabold text-slate-800 mb-3 mt-2">{project.title}</h4>
        <p className="text-slate-500 text-base mb-8 flex-grow leading-relaxed">{project.description}</p>
        
        <a 
          href={project.link} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full bg-white border border-slate-200 text-slate-600 rounded-xl py-3 font-semibold text-sm hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all duration-300"
        >
          Visitar sitio web <ExternalLink className="ml-2 h-4 w-4" />
        </a>
      </div>
    </div>
  );
};

// --- LIGHTBOX COMPONENTE ---
const Lightbox = ({ data, onClose }) => {
  const { project, activeTab } = data;
  const images = [];
  const projImages = project.images || { desktop: project.image };
  
  if (projImages.desktop && projImages.desktop !== "") images.push({ id: 'desktop', url: projImages.desktop });
  if (projImages.mobile && projImages.mobile !== "") images.push({ id: 'mobile', url: projImages.mobile });
  if (projImages.admin && projImages.admin !== "") images.push({ id: 'admin', url: projImages.admin });

  const initialIndex = Math.max(0, images.findIndex(img => img.id === activeTab));
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, [currentIndex]);

  const handleNext = (e) => {
    e.stopPropagation();
    if (currentIndex < images.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleWheel = (e) => {
    const zoomSensitivity = 0.005;
    const delta = -e.deltaY * zoomSensitivity;
    let newScale = scale + delta;
    newScale = Math.min(Math.max(1, newScale), 5); 
    setScale(newScale);
    if (newScale === 1) setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    if (scale > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && scale > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleDoubleClick = (e) => {
    e.stopPropagation();
    if (scale > 1) {
      setScale(1);
      setPosition({ x: 0, y: 0 });
    } else {
      setScale(2.5);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-sm flex items-center justify-center overflow-hidden select-none"
      onClick={onClose}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onMouseMove={handleMouseMove}
      onWheel={handleWheel}
    >
      <button 
        className="absolute top-6 right-6 text-white bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors z-[101]"
        onClick={onClose}
      >
        <X className="h-6 w-6" />
      </button>

      {images.length > 1 && currentIndex > 0 && (
        <button 
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white bg-white/10 p-4 rounded-full hover:bg-white/20 transition-colors z-[101]"
          onClick={handlePrev}
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
      )}

      {images.length > 1 && currentIndex < images.length - 1 && (
        <button 
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white bg-white/10 p-4 rounded-full hover:bg-white/20 transition-colors z-[101]"
          onClick={handleNext}
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      )}

      <div className="absolute top-6 left-6 text-white z-[101] pointer-events-none">
        <h3 className="text-xl md:text-2xl font-bold shadow-sm tracking-tight">{project.title}</h3>
        <p className="text-slate-300 font-medium text-sm mt-1 bg-black/30 inline-block px-3 py-1 rounded-md">
          Vista: <span className="capitalize">{images[currentIndex].id}</span>
        </p>
      </div>

      <div 
        className="relative flex items-center justify-center w-full h-full p-4 md:p-12"
        onClick={onClose}
        onDoubleClick={handleDoubleClick}
        onMouseDown={handleMouseDown}
        style={{ cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-out' }}
      >
        <img 
          src={images[currentIndex].url} 
          alt={`${project.title} - ${images[currentIndex].id}`} 
          className="max-w-full max-h-full object-contain shadow-2xl transition-transform rounded-xl"
          draggable="false"
          onClick={(e) => e.stopPropagation()}
          style={{ 
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            transition: isDragging ? 'none' : 'transform 0.2s cubic-bezier(0.2, 0, 0.2, 1)',
            cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in'
          }}
        />
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/90 text-xs md:text-sm pointer-events-none z-[101] bg-black/40 backdrop-blur-md px-6 py-2.5 rounded-full flex gap-4 items-center">
        <span>🖱️ Doble click para zoom</span>
        <span className="hidden md:inline">•</span>
        <span className="hidden md:inline">🖐️ Arrastra para mover</span>
      </div>
    </div>
  );
};


// --- PÁGINAS ---

const Footer = () => (
  <footer className="pt-16 pb-10 text-center mt-12 border-t border-slate-200/60 bg-white">
    <div className="flex items-center justify-center gap-2 mb-4">
      <div className="bg-slate-100 p-1.5 rounded-lg border border-slate-200">
        <Code2 className="h-5 w-5 text-slate-600" />
      </div>
      <span className="text-xl font-extrabold text-slate-800 tracking-tight">DevDuo</span>
    </div>
    <p className="text-slate-500 text-sm">Creando páginas web a la medida. © {new Date().getFullYear()} Chile.</p>
  </footer>
);

const HomePage = ({ setLightboxData }) => {
  const recentProjects = projects.slice(0, 2);

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const tokenDestino = import.meta.env.VITE_CONTACT_TOKEN || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkZXN0aW5vIjoiaG9sYUBkZXZkdW8uY2wiLCJpYXQiOjE3MTU5NjU2Mzh9.dummy_signature_for_build_if_no_env";

    try {
      const response = await fetch('https://api-correos.nicolas0645.workers.dev/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tokenDestino: tokenDestino,
          asunto: "Cotización DevDuo Web",
          origen: "Formulario Principal DevDuo",
          nombre: formData.nombre,
          email: formData.email,
          mensaje: formData.mensaje
        })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ nombre: '', email: '', mensaje: '' });
      } else {
        throw new Error('Fallo al enviar el correo');
      }
    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      
      // Ocultar mensaje después de 5 segundos
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }
  };

  return (
    <main className="w-full">
      
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] opacity-30 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
          <div className="absolute top-[10%] right-[-10%] w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 font-semibold text-sm mb-8 shadow-sm">
            <Terminal className="h-4 w-4" /> Desarrollo Web & Software a Medida
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-800 tracking-tight leading-tight mb-6">
            Creamos la página web que <br className="hidden md:block"/>
            <span className="text-indigo-600">tu negocio necesita.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Te ayudamos a tener una presencia online profesional, rápida y muy fácil de usar. Nos encargamos de todo el lado técnico para que tú te enfoques en tus clientes.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="/#precios"
              className="inline-flex items-center justify-center w-full sm:w-auto bg-slate-800 text-white px-8 py-3.5 rounded-xl font-semibold text-base hover:bg-indigo-600 transition-all duration-300 shadow-md hover:-translate-y-0.5"
            >
              Ver Planes y Precios <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <Link 
              to="/proyectos"
              className="inline-flex items-center justify-center w-full sm:w-auto bg-white border border-slate-200 text-slate-600 px-8 py-3.5 rounded-xl font-semibold text-base hover:bg-slate-50 transition-all duration-300"
            >
              Ver trabajos realizados
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICIOS SECTION */}
      <section id="servicios" className="py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">¿En qué te podemos ayudar?</h2>
            <p className="text-slate-500 text-lg leading-relaxed">Diseñamos y programamos desde cero para asegurar que tu sitio web sea único, rápido y cumpla exactamente con lo que buscas.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-indigo-50 p-3 rounded-xl">
                  <LayoutTemplate className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Sitios Web & Landing Pages</h3>
              </div>
              <p className="text-slate-500 text-base leading-relaxed">
                Sitios web de una o varias páginas, perfectos para mostrar tu servicio, dar confianza a tus visitas y recibir consultas directamente en tu WhatsApp o correo.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-blue-50 p-3 rounded-xl">
                  <Store className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Catálogos Digitales</h3>
              </div>
              <p className="text-slate-500 text-base leading-relaxed">
                Muestra todos tus productos en internet con fotos y categorías organizadas. Tus clientes pueden armar su pedido y enviártelo directo a tu celular.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-emerald-50 p-3 rounded-xl">
                  <Rocket className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Aplicaciones Web</h3>
              </div>
              <p className="text-slate-500 text-base leading-relaxed">
                ¿Tienes una idea más compleja? Desarrollamos plataformas web a medida, paneles de administración y sistemas de gestión usando la tecnología más moderna (React).
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-rose-50 p-3 rounded-xl">
                  <Database className="h-6 w-6 text-rose-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Bases de datos & APIs</h3>
              </div>
              <p className="text-slate-500 text-base leading-relaxed">
                Armamos toda la estructura interna para que la información de tu negocio esté segura, organizada y pueda conectarse con otros servicios de forma automática.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PORTAFOLIO PREVIEW SECTION */}
      <section id="portafolio" className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-3 tracking-tight">Nuestro Trabajo</h2>
              <p className="text-slate-500 text-lg">Conoce algunas de las páginas que hemos creado.</p>
            </div>
            <Link 
              to="/proyectos" 
              className="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-700 transition-colors bg-indigo-50 px-5 py-2.5 rounded-full hover:bg-indigo-100 text-sm"
            >
              <Grid className="w-4 h-4 mr-2" /> Ver todos los proyectos
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {recentProjects.map((project, index) => (
              <ProjectCard key={index} project={project} onImageClick={setLightboxData} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/proyectos"
              className="inline-flex items-center justify-center bg-slate-800 text-white px-8 py-3.5 rounded-xl font-semibold text-base hover:bg-slate-700 transition-all duration-300 shadow-sm hover:-translate-y-0.5"
            >
              Explorar el portafolio completo <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* EQUIPO SECTION */}
      <section id="equipo" className="py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-indigo-500 font-bold uppercase tracking-wider text-xs mb-3 block">Conoce al equipo</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">Somos Nico y Ale</h2>
            <p className="text-slate-500 text-lg leading-relaxed">Dos desarrolladores Full Stack enfocados en crear herramientas digitales que sean tanto útiles como agradables de usar.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Nicolas */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 text-center">
              <div className="w-28 h-28 mx-auto rounded-full overflow-hidden mb-5 shadow-sm border-4 border-slate-50 bg-indigo-50">
                <img src="/avatar1.jpg" alt="Nicolas Lagos" className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xl font-bold text-slate-800 mb-1">Nicolas Lagos</h4>
              <p className="text-indigo-600 font-semibold mb-4 text-sm">Senior Full Stack Developer</p>
              <p className="text-slate-500 text-base mb-6 leading-relaxed px-2">
                Llevo más de 7 años programando. Me encargo de la arquitectura, de que tu página cargue súper rápido y de la seguridad. Me aseguro de que el código esté bien hecho para que tu web no tenga ningún problema a futuro.
              </p>
              <div className="flex justify-center gap-3">
                <a href="#" className="bg-slate-50 p-2.5 rounded-full text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"><GithubIcon className="h-5 w-5" /></a>
                <a href="#" className="bg-slate-50 p-2.5 rounded-full text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"><LinkedinIcon className="h-5 w-5" /></a>
              </div>
            </div>

            {/* Alexandra */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 text-center">
              <div className="w-28 h-28 mx-auto rounded-full overflow-hidden mb-5 shadow-sm border-4 border-slate-50 bg-blue-50">
                <img src="/avatar2.jpg" alt="Alexandra Lara" className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xl font-bold text-slate-800 mb-1">Alexandra Lara</h4>
              <p className="text-blue-600 font-semibold mb-4 text-sm">Full Stack Developer</p>
              <p className="text-slate-500 text-base mb-6 leading-relaxed px-2">
                Me apasiona el diseño y crear cosas que sean intuitivas. Me aseguro de que tu página se vea increíble en el celular y que tus clientes tengan una muy buena experiencia navegando por ella.
              </p>
              <div className="flex justify-center gap-3">
                <a href="#" className="bg-slate-50 p-2.5 rounded-full text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"><GithubIcon className="h-5 w-5" /></a>
                <a href="#" className="bg-slate-50 p-2.5 rounded-full text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"><LinkedinIcon className="h-5 w-5" /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRECIOS SECTION */}
      <section id="precios" className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-indigo-500 font-bold uppercase tracking-wider text-xs mb-3 block">Planes y Precios</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">Elige el mejor plan para ti</h2>
            <p className="text-slate-500 text-lg leading-relaxed">Todos nuestros planes incluyen lo básico para empezar de inmediato. Si tienes alguna duda, escríbenos y te asesoramos.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Plan 1 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 flex flex-col hover:border-indigo-200 transition-colors">
              <h3 className="text-xl font-bold text-slate-800 mb-2">Landing Page</h3>
              <p className="text-slate-500 text-sm mb-6 min-h-[40px]">Para captar clientes rápido y mostrar tu servicio en una sola página.</p>
              <div className="mb-6 border-b border-slate-100 pb-6">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg text-slate-400 line-through font-semibold">$120.000</span>
                  <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-md">-33%</span>
                </div>
                <span className="text-4xl font-extrabold text-slate-800">$80.000</span>
                <span className="text-slate-400 font-medium"> CLP</span>
                <p className="text-xs text-slate-400 mt-2">Precio único</p>
              </div>
              <ul className="space-y-4 mb-8 flex-grow text-sm">
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"/> <span className="text-slate-800 font-semibold">Dominio y Hosting (1er año)</span></li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"/> <span className="text-slate-600">Diseño moderno One-Page</span></li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"/> <span className="text-slate-600">Adaptable a celulares</span></li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"/> <span className="text-slate-600">Botón de WhatsApp</span></li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"/> <span className="text-indigo-500 font-semibold">1 Mes de Soporte y Garantía</span></li>
              </ul>
              <a href={getWhatsAppUrl('una Landing Page')} target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-slate-50 border border-slate-200 text-slate-600 rounded-xl py-3 font-semibold hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors">Me interesa este plan</a>
            </div>

            {/* Plan 2 */}
            <div className="bg-slate-800 rounded-3xl p-8 shadow-xl flex flex-col relative transform md:-translate-y-2 border border-slate-700">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white font-bold text-[10px] uppercase tracking-wider py-1 px-3 rounded-full">Recomendado</div>
              <h3 className="text-xl font-bold text-white mb-2">Web Corporativa</h3>
              <p className="text-slate-300 text-sm mb-6 min-h-[40px]">Para empresas que buscan una presencia formal con varias secciones.</p>
              <div className="mb-6 border-b border-slate-700 pb-6">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg text-slate-400 line-through font-semibold">$220.000</span>
                  <span className="bg-rose-500/20 text-rose-300 text-xs font-bold px-2 py-0.5 rounded-md">-30%</span>
                </div>
                <span className="text-4xl font-extrabold text-white">$150.000</span>
                <span className="text-slate-400 font-medium"> CLP</span>
                <p className="text-xs text-slate-400 mt-2">Precio desde*</p>
              </div>
              <ul className="space-y-4 mb-8 flex-grow text-sm">
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5"/> <span className="text-white font-semibold">Dominio y Hosting (1er año)</span></li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5"/> <span className="text-slate-300">Hasta 5 secciones internas</span></li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5"/> <span className="text-slate-300">Galería o portafolio</span></li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5"/> <span className="text-slate-300">SEO Básico en Google</span></li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5"/> <span className="text-indigo-300 font-semibold">3 Meses de Soporte y Garantía</span></li>
              </ul>
              <a href={getWhatsAppUrl('una Web Corporativa')} target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-indigo-500 text-white rounded-xl py-3 font-semibold hover:bg-indigo-600 transition-colors shadow-md shadow-indigo-500/20">Me interesa este plan</a>
            </div>

            {/* Plan 3 */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 flex flex-col hover:border-indigo-200 transition-colors">
              <h3 className="text-xl font-bold text-slate-800 mb-2">Catálogo Digital</h3>
              <p className="text-slate-500 text-sm mb-6 min-h-[40px]">Muestra tus productos y recibe los pedidos directo a tu WhatsApp.</p>
              <div className="mb-6 border-b border-slate-100 pb-6">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg text-slate-400 line-through font-semibold">$350.000</span>
                  <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-md">-28%</span>
                </div>
                <span className="text-4xl font-extrabold text-slate-800">$250.000</span>
                <span className="text-slate-400 font-medium"> CLP</span>
                <p className="text-xs text-slate-400 mt-2">Precio desde*</p>
              </div>
              <ul className="space-y-4 mb-8 flex-grow text-sm">
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"/> <span className="text-slate-800 font-semibold">Dominio y Hosting (1er año)</span></li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"/> <span className="text-slate-600">Catálogo con carrito de compras</span></li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"/> <span className="text-slate-600">Panel para agregar productos</span></li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"/> <span className="text-slate-600">Filtros y categorías</span></li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"/> <span className="text-indigo-500 font-semibold">6 Meses de Soporte y Garantía</span></li>
              </ul>
              <a href={getWhatsAppUrl('un Catálogo Digital')} target="_blank" rel="noopener noreferrer" className="w-full block text-center bg-slate-50 border border-slate-200 text-slate-600 rounded-xl py-3 font-semibold hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors">Me interesa este plan</a>
            </div>
          </div>
          <p className="text-center text-slate-400 text-xs mt-8 max-w-3xl mx-auto leading-relaxed">* La Landing Page tiene precio fijo. Los demás planes pueden variar levemente dependiendo de cuánta información inicial o productos necesites que carguemos por ti.</p>
        </div>
      </section>

      {/* CONTACTO SECTION */}
      <section id="contacto" className="py-24 bg-[#F8F9FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[2rem] p-8 md:p-12 lg:p-16 shadow-2xl flex flex-col md:flex-row gap-12 relative overflow-hidden">
            
            {/* Decors */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 pointer-events-none"></div>

            <div className="md:w-1/2 flex flex-col justify-center relative z-10">
              <span className="text-indigo-400 font-bold uppercase tracking-wider text-xs mb-3 block">Hablemos</span>
              <h3 className="text-4xl md:text-5xl font-black text-white mb-5 tracking-tight">¿Listo para empezar?</h3>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Cuéntanos qué tienes en mente y te ayudaremos a encontrar la mejor solución. Te orientamos paso a paso, sin ningún compromiso.
              </p>
              <a 
                href={getWhatsAppUrl()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full sm:w-max bg-[#25D366] text-white px-8 py-3.5 rounded-xl font-bold text-base hover:bg-[#20bd5a] transition-all shadow-md hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-5 w-5 mr-3" /> Escríbenos por WhatsApp
              </a>
            </div>

            <div className="md:w-1/2 bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl shadow-lg relative z-10">
              <h4 className="text-xl font-bold text-white mb-6">O déjanos tus datos aquí</h4>
              <form className="space-y-4" onSubmit={handleFormSubmit}>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wide">Tu Nombre</label>
                  <input type="text" name="nombre" value={formData.nombre} onChange={handleInputChange} required className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-all" placeholder="Ej: Juan Pérez" disabled={isSubmitting} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wide">Tu Correo</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-all" placeholder="hola@ejemplo.com" disabled={isSubmitting} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wide">¿Qué necesitas?</label>
                  <textarea name="mensaje" value={formData.mensaje} onChange={handleInputChange} required rows="3" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-all resize-none" placeholder="Cuéntanos un poco sobre tu idea..." disabled={isSubmitting}></textarea>
                </div>
                
                {submitStatus === 'success' && (
                  <div className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm px-4 py-3 rounded-lg flex items-center gap-2">
                    <Check className="w-4 h-4" /> Mensaje enviado con éxito. Te contactaremos pronto.
                  </div>
                )}
                
                {submitStatus === 'error' && (
                  <div className="bg-rose-500/20 border border-rose-500/30 text-rose-300 text-sm px-4 py-3 rounded-lg flex items-center gap-2">
                    <X className="w-4 h-4" /> Hubo un error al enviar. Por favor, intenta por WhatsApp.
                  </div>
                )}

                <button type="submit" disabled={isSubmitting} className="w-full bg-indigo-600 text-white font-bold rounded-lg px-6 py-3 text-sm hover:bg-indigo-500 transition-colors flex justify-center items-center gap-2 mt-2 shadow-lg shadow-indigo-500/20 disabled:opacity-70 disabled:cursor-not-allowed">
                  {isSubmitting ? 'Enviando...' : (
                    <>Enviar Mensaje <Mail className="h-4 w-4" /></>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

const ProjectsPage = ({ setLightboxData }) => {
  return (
    <main className="w-full bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        
        <div className="text-center max-w-2xl mx-auto pt-8 mb-12">
          <span className="text-indigo-500 font-bold uppercase tracking-wider text-xs mb-3 block">Nuestro Trabajo</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-800 mb-4 tracking-tight">Portafolio de Proyectos</h1>
          <p className="text-lg text-slate-500 leading-relaxed">Una selección de las páginas y plataformas que hemos construido para ayudar a distintos negocios a destacar en internet.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} onImageClick={setLightboxData} />
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Link 
            to="/"
            className="inline-flex items-center justify-center bg-white border border-slate-200 text-slate-600 px-6 py-3 rounded-xl font-semibold text-sm hover:bg-slate-50 transition-all shadow-sm"
          >
            <ChevronLeft className="mr-2 h-4 w-4" /> Volver al Inicio
          </Link>
        </div>

      </div>
      <Footer />
    </main>
  );
};


// --- APLICACIÓN PRINCIPAL ---

export default function App() {
  const [lightboxData, setLightboxData] = useState(null);

  return (
    <Router>
      <ScrollToAnchor />
      <div className="min-h-screen bg-[#F8F9FA] text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-900">
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage setLightboxData={setLightboxData} />} />
          <Route path="/proyectos" element={<ProjectsPage setLightboxData={setLightboxData} />} />
        </Routes>

        {lightboxData && (
          <Lightbox data={lightboxData} onClose={() => setLightboxData(null)} />
        )}

        <WhatsAppFloatingButton />
      </div>
    </Router>
  );
}