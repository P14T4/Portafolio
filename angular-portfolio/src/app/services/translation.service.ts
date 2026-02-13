import { Injectable, signal } from '@angular/core';

export type Lang = 'es' | 'en';

const es = {
    NAV: {
        HOME: 'Inicio',
        ABOUT: 'Sobre Mí',
        SKILLS: 'Tecnologías',
        PROJECTS: 'Proyectos',
        CONTACT: 'Contacto'
    },
    HERO: {
        GREETING: 'Hola, soy',
        ROLE: 'Desarrolladora Web Junior apasionada por crear soluciones digitales modernas y funcionales. Especializada en Frontend, Backend y Base de Datos.',
        BTN_PROJECTS: 'Ver Proyectos',
        BTN_CONTACT: 'Contactarme'
    },
    ABOUT: {
        TITLE: 'Sobre',
        ME: 'Mí',
        DESC1: 'Soy una desarrolladora web junior con pasión por crear experiencias digitales excepcionales. Con experiencia en tecnologías modernas como HTML5, CSS3, JavaScript, Bootstrap, Java y PHP, me especializo en desarrollar soluciones web completas y responsive.',
        DESC2: 'Mi objetivo es transformar ideas en realidad, combinando diseño creativo con funcionalidad robusta. Siempre estoy aprendiendo y mejorando mis habilidades en el mundo del desarrollo web.',
        CITY_LABEL: 'Ciudad',
        CITY_VAL: 'Sevilla, España',
        EMAIL_LABEL: 'Email'
    },
    SKILLS: {
        TITLE: 'Habilidades Técnicas',
        LANGUAGES: 'Lenguajes',
        FRONTEND: 'Frontend',
        BACKEND: 'Backend',
        DB: 'Bases de Datos',
        DEVOPS: 'DevOps & Cloud',
        TOOLS: 'Herramientas'
    },
    PROJECTS: {
        TITLE: 'Proyectos Destacados',
        SUBTITLE: 'Selección de mis mejores trabajos en desarrollo de software',
        VIEW_CODE: 'Ver código',
        P1_DESC: 'Aplicación inteligente de gestión de tareas que permite organizar, priorizar y realizar seguimiento de tareas diarias de forma eficiente. Sistema completo con autenticación de usuarios, base de datos relacional y panel administrativo.',
        P2_DESC: 'Plataforma de búsqueda y comparación de vuelos con filtros avanzados. Los usuarios pueden encontrar las mejores opciones de viaje disponibles con interfaz intuitiva, responsive y consumo de APIs externas para datos en tiempo real.'
    },
    CONTACT: {
        TITLE: 'Ponte en contacto',
        FORM_TITLE: 'Envíame un mensaje',
        NAME: 'Nombre',
        EMAIL: 'Email',
        MESSAGE: 'Mensaje',
        SEND: 'Enviar Mensaje',
        REQUIRED_NAME: 'El nombre es obligatorio.',
        REQUIRED_EMAIL: 'El email es obligatorio.',
        INVALID_EMAIL: 'Ingrese un email válido.',
        REQUIRED_MSG: 'El mensaje es obligatorio.',
        MIN_MSG: 'El mensaje debe tener al menos 10 caracteres.',
        SUCCESS: '¡Mensaje enviado correctamente! (Simulación)'
    },
    FOOTER: {
        RIGHTS: 'Todos los derechos reservados.'
    }
};

const en = {
    NAV: {
        HOME: 'Home',
        ABOUT: 'About',
        SKILLS: 'Skills',
        PROJECTS: 'Projects',
        CONTACT: 'Contact'
    },
    HERO: {
        GREETING: 'Hi, I am',
        ROLE: 'Junior Web Developer passionate about creating modern and functional digital solutions. Specialized in Frontend, Backend, and Databases.',
        BTN_PROJECTS: 'View Projects',
        BTN_CONTACT: 'Contact Me'
    },
    ABOUT: {
        TITLE: 'About',
        ME: 'Me',
        DESC1: 'I am a junior web developer passionate about creating exceptional digital experiences. With experience in modern technologies like HTML5, CSS3, JavaScript, Bootstrap, Java, and PHP, I specialize in developing complete and responsive web solutions.',
        DESC2: 'My goal is to transform ideas into reality, combining creative design with robust functionality. I am always learning and improving my skills in the web development world.',
        CITY_LABEL: 'City',
        CITY_VAL: 'Seville, Spain',
        EMAIL_LABEL: 'Email'
    },
    SKILLS: {
        TITLE: 'Technical Skills',
        LANGUAGES: 'Languages',
        FRONTEND: 'Frontend',
        BACKEND: 'Backend',
        DB: 'Databases',
        DEVOPS: 'DevOps & Cloud',
        TOOLS: 'Tools'
    },
    PROJECTS: {
        TITLE: 'Featured Projects',
        SUBTITLE: 'Selection of my best work in software development',
        VIEW_CODE: 'View Code',
        P1_DESC: 'Smart task management application that allows efficient organizing, prioritizing, and tracking of daily tasks. Complete system with user authentication, relational database, and administrative panel.',
        P2_DESC: 'Flight search and comparison platform with advanced filters. Users can find the best travel options available with an intuitive, responsive interface and consumption of external APIs for real-time data.'
    },
    CONTACT: {
        TITLE: 'Get in Touch',
        FORM_TITLE: 'Send me a message',
        NAME: 'Name',
        EMAIL: 'Email',
        MESSAGE: 'Message',
        SEND: 'Send Message',
        REQUIRED_NAME: 'Name is required.',
        REQUIRED_EMAIL: 'Email is required.',
        INVALID_EMAIL: 'Enter a valid email.',
        REQUIRED_MSG: 'Message is required.',
        MIN_MSG: 'Message must be at least 10 characters.',
        SUCCESS: 'Message sent successfully! (Simulation)'
    },
    FOOTER: {
        RIGHTS: 'All rights reserved.'
    }
};

@Injectable({
    providedIn: 'root'
})
export class TranslationService {
    currentLang = signal<Lang>('es');

    get translations() {
        return this.currentLang() === 'es' ? es : en;
    }

    toggleLang() {
        this.currentLang.update(lang => lang === 'es' ? 'en' : 'es');
    }
}
