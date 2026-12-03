
/* =========================================
   SYS.PORTFOLIO — PROJECT DATABASE
   Technical projects & ASIR laboratories
   ========================================= */

const PROJECTS = [

    {
        id: "P1",
        title: "Autenticación mediante claves",
        category: "security",
        icon: "key-round",
        description: "Configuración de mecanismos de autenticación segura mediante pares de claves públicas y privadas.",
        technologies: ["SSH", "Linux", "OpenSSH"],
        objectives: [
            "Comprender la criptografía asimétrica.",
            "Generar pares de claves.",
            "Configurar la autenticación segura."
        ],
        result: "Entorno de autenticación mediante claves.",
        github: "https://github.com/laurasalasarrabal/network-security",
        documentation: null
    },

    {
        id: "P2",
        title: "Configuración de red",
        category: "systems",
        icon: "network",
        description: "Configuración y administración de interfaces de red en sistemas Linux.",
        technologies: ["Linux", "TCP/IP", "Networking"],
        objectives: [
            "Configurar interfaces de red.",
            "Administrar el direccionamiento IP.",
            "Comprobar la conectividad."
        ],
        result: "Configuración de red en un entorno de laboratorio.",
        github: "https://github.com/laurasalasarrabal/network-security",
        documentation: null
    },

    {
        id: "P4",
        title: "Exprimiendo SSH",
        category: "security",
        icon: "shield-check",
        description: "Administración avanzada de conexiones remotas seguras, autenticación mediante claves y túneles SSH.",
        technologies: ["SSH", "Linux", "Bash", "Knockd", "VMware"],
        objectives: [
            "Configurar autenticación mediante claves.",
            "Administrar permisos de acceso remoto.",
            "Implementar túneles SSH.",
            "Automatizar configuraciones mediante scripts.",
            "Estudiar mecanismos de protección del servicio."
        ],
        result: "Infraestructura de acceso remoto configurada en máquinas virtuales.",
        github: "https://github.com/laurasalasarrabal/network-security",
        documentation: null
    },

    {
        id: "P5",
        title: "Apache Guacamole",
        category: "systems",
        icon: "monitor",
        description: "Implementación de una plataforma centralizada de acceso remoto mediante navegador web.",
        technologies: ["Rocky Linux", "Guacamole", "Tomcat", "MariaDB", "Cockpit", "SELinux"],
        objectives: [
            "Instalar Apache Guacamole.",
            "Configurar Tomcat y MariaDB.",
            "Administrar servicios mediante Cockpit.",
            "Mantener las políticas de seguridad del sistema.",
            "Verificar conexiones remotas desde el navegador."
        ],
        result: "Plataforma de administración remota operativa.",
        github: "https://github.com/laurasalasarrabal/systems-administration",
        documentation: null
    },

    {
        id: "P8",
        title: "Bastionado y observabilidad",
        category: "security",
        icon: "lock-keyhole",
        description: "Estudio y aplicación de medidas de protección, puesta en producción segura y supervisión de sistemas.",
        technologies: ["Linux", "Hardening", "Monitoring", "Security"],
        objectives: [
            "Reducir la superficie de exposición.",
            "Aplicar buenas prácticas de seguridad.",
            "Supervisar el funcionamiento de los servicios.",
            "Documentar las medidas de protección."
        ],
        result: "Laboratorio orientado al despliegue seguro de servicios.",
        github: "https://github.com/laurasalasarrabal/network-security",
        documentation: null
    },

    {
        id: "P9",
        title: "Virtualización Docker en OCI",
        category: "cloud",
        icon: "cloud",
        description: "Despliegue de servicios contenerizados sobre instancias de Oracle Cloud Infrastructure.",
        technologies: ["Oracle Cloud", "Docker", "Docker Compose", "Nginx", "Nextcloud", "PostgreSQL", "Portainer"],
        objectives: [
            "Administrar instancias cloud.",
            "Instalar Docker mediante scripts.",
            "Organizar servicios mediante stacks.",
            "Desplegar aplicaciones contenerizadas.",
            "Supervisar la disponibilidad de los servicios."
        ],
        result: "Infraestructura cloud con servicios Docker desplegados.",
        github: "https://github.com/laurasalasarrabal/cloud-infrastructure",
        documentation: null
    },

    {
        id: "P10",
        title: "VPS en la nube y dominios",
        category: "cloud",
        icon: "server",
        description: "Administración de un servidor virtual privado y configuración de dominios para publicar servicios.",
        technologies: ["VPS", "OVHcloud", "DNS", "Linux", "SSH"],
        objectives: [
            "Administrar un servidor VPS.",
            "Configurar el acceso remoto.",
            "Gestionar registros DNS.",
            "Relacionar dominios con servicios web."
        ],
        result: "Entorno VPS preparado para alojar aplicaciones y servicios.",
        github: "https://github.com/laurasalasarrabal/cloud-infrastructure",
        documentation: null
    },

    {
        id: "P12",
        title: "Infraestructura web segura",
        category: "web",
        icon: "globe",
        description: "Publicación de aplicaciones mediante proxy inverso, dominios personalizados y certificados HTTPS.",
        technologies: ["Docker", "Nginx", "Apache", "Let's Encrypt", "DNS", "osTicket", "Nextcloud"],
        objectives: [
            "Implementar un proxy inverso.",
            "Configurar hosts virtuales.",
            "Gestionar certificados TLS.",
            "Publicar aplicaciones mediante HTTPS.",
            "Administrar servicios contenerizados."
        ],
        result: "Infraestructura web con dominios y conexiones HTTPS configuradas.",
        github: "https://github.com/laurasalasarrabal/web-infrastructure",
        documentation: null
    },

    {
        id: "P13",
        title: "Seguridad perimetral en OCI",
        category: "security",
        icon: "shield",
        description: "Diseño de una infraestructura de red protegida mediante políticas de filtrado y un router Linux.",
        technologies: ["Oracle Cloud", "iptables", "Linux", "Docker", "TCP/IP", "Mermaid"],
        objectives: [
            "Comprender la seguridad perimetral.",
            "Configurar políticas de filtrado.",
            "Administrar redes WAN y LAN.",
            "Comprobar la conectividad de los servicios.",
            "Documentar la arquitectura de red."
        ],
        result: "Laboratorio de seguridad perimetral con comprobaciones de conectividad.",
        github: "https://github.com/laurasalasarrabal/network-security",
        documentation: null
    },

    {
        id: "PI-1",
        title: "ASIR Knowledge Base",
        category: "documentation",
        icon: "book-open",
        featured: true,
        description: "Plataforma de documentación técnica y gestión del conocimiento orientada a la administración de sistemas.",
        technologies: ["GitHub", "GitBook", "Wiki.js", "BookStack", "Docker", "Rocky Linux", "Mermaid"],
        objectives: [
            "Centralizar documentación técnica.",
            "Desplegar herramientas colaborativas.",
            "Crear manuales reproducibles.",
            "Documentar decisiones de arquitectura.",
            "Gestionar incidencias y conocimiento.",
            "Mantener documentación versionada."
        ],
        result: "Plataforma documental con dos herramientas autogestionadas y documentación versionada.",
        github: "https://github.com/laurasalasarrabal/asir-knowledge-base",
        documentation: "https://asir-knowledge-base.gitbook.io/asir-knowledge-base-docs/"
    },

    {
        id: "ASO-01",
        title: "Active Directory",
        category: "systems",
        icon: "users",
        description: "Administración centralizada de usuarios, equipos y servicios de dominio en Windows Server.",
        technologies: ["Windows Server", "Active Directory", "DNS", "PowerShell"],
        objectives: [
            "Administrar controladores de dominio.",
            "Gestionar usuarios y equipos.",
            "Comprender la administración centralizada.",
            "Trabajar con Windows Server Core."
        ],
        result: "Laboratorio de administración de dominios Windows.",
        github: "https://github.com/laurasalasarrabal/systems-administration",
        documentation: null
    },

    {
        id: "ASO-02",
        title: "Gestión de procesos y servicios",
        category: "automation",
        icon: "workflow",
        description: "Administración de procesos, servicios y tareas mediante herramientas de línea de comandos.",
        technologies: ["PowerShell", "Bash", "Linux", "Windows"],
        objectives: [
            "Identificar procesos y servicios.",
            "Administrar su ejecución.",
            "Automatizar tareas administrativas.",
            "Utilizar herramientas de monitorización."
        ],
        result: "Colección de actividades de administración y automatización.",
        github: "https://github.com/laurasalasarrabal/automation-scripts",
        documentation: null
    },

    {
        id: "ASO-03",
        title: "Virtualización con Proxmox",
        category: "cloud",
        icon: "layers",
        description: "Creación y administración de máquinas virtuales Linux y Windows en un entorno Proxmox.",
        technologies: ["Proxmox", "Ubuntu", "Windows", "Virtualization"],
        objectives: [
            "Crear máquinas virtuales.",
            "Administrar recursos virtualizados.",
            "Instalar diferentes sistemas operativos.",
            "Configurar entornos de laboratorio."
        ],
        result: "Entorno virtualizado para prácticas de sistemas.",
        github: "https://github.com/laurasalasarrabal/cloud-infrastructure",
        documentation: null
    },

    {
        id: "IAW-01",
        title: "Entorno de desarrollo WampServer",
        category: "web",
        icon: "code-xml",
        description: "Preparación de un entorno local para el desarrollo y la implantación de aplicaciones web.",
        technologies: ["WampServer", "Apache", "PHP", "Windows"],
        objectives: [
            "Instalar un servidor web local.",
            "Administrar versiones de PHP.",
            "Comprobar la interpretación de código PHP.",
            "Preparar un entorno de desarrollo."
        ],
        result: "Entorno web local configurado y verificado.",
        github: "https://github.com/laurasalasarrabal/web-infrastructure",
        documentation: null
    },

    {
        id: "WEB-01",
        title: "Technical Portfolio",
        category: "web",
        icon: "layout-template",
        description: "Diseño de un portfolio técnico para centralizar proyectos, tecnologías y documentación profesional.",
        technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages", "Git"],
        objectives: [
            "Diseñar una interfaz responsive.",
            "Organizar proyectos por especialidades.",
            "Implementar búsquedas y filtros.",
            "Integrar documentación técnica.",
            "Publicar el portfolio mediante GitHub Pages."
        ],
        result: "Portfolio técnico publicado mediante GitHub Pages.",
        github: "https://github.com/laurasalasarrabal/laurasalasarrabal.github.io",
        documentation: null
    }

];

/* =========================================
   PROJECT CATEGORIES
   ========================================= */

const CATEGORIES = {

    all: {
        label: "Todos los proyectos",
        icon: "layout-grid",
        color: "#a78bfa"
    },

    security: {
        label: "Seguridad y redes",
        icon: "shield-check",
        color: "#a78bfa"
    },

    cloud: {
        label: "Cloud y virtualización",
        icon: "cloud",
        color: "#60a5fa"
    },

    systems: {
        label: "Administración de sistemas",
        icon: "server",
        color: "#34d399"
    },

    documentation: {
        label: "Gestión del conocimiento",
        icon: "book-open",
        color: "#fbbf24"
    },

    web: {
        label: "Infraestructura web",
        icon: "globe",
        color: "#f472b6"
    },

    automation: {
        label: "Automatización",
        icon: "workflow",
        color: "#22d3ee"
    }

};

window.PROJECTS = PROJECTS;
window.CATEGORIES = CATEGORIES;
