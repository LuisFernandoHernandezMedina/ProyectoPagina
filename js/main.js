// ====================================
//   APLICACIONES WEB - PROYECTO FINAL
//   JavaScript para navegación y funcionalidades
// ====================================

// ==================== NAVEGACIÓN SIDEBAR ====================

// Toggle del sidebar en móvil
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}

// Toggle de submenús
function toggleSubmenu(element) {
    const submenu = element.nextElementSibling;
    if (submenu && submenu.classList.contains('submenu')) {
        submenu.classList.toggle('open');
        element.classList.toggle('open');
    }
}

// Cerrar sidebar al hacer clic fuera en móvil
document.addEventListener('click', function(event) {
    const sidebar = document.getElementById('sidebar');
    const toggle = document.querySelector('.menu-toggle');
    
    if (window.innerWidth <= 768 && 
        sidebar && sidebar.classList.contains('open') && 
        !sidebar.contains(event.target) && 
        toggle && !toggle.contains(event.target)) {
        sidebar.classList.remove('open');
    }
});

// ==================== SISTEMA DE EJERCICIOS ====================

// Toggle de ejercicios (expandir/colapsar)
function toggleExercise(header) {
    const exerciseItem = header.parentElement;
    exerciseItem.classList.toggle('expanded');
}

// Toggle de sub-ejercicios (para ejercicios con varios puntos)
function toggleSubExercise(header) {
    const subExerciseItem = header.parentElement;
    subExerciseItem.classList.toggle('expanded');
}

// Cambiar entre tabs (HTML/CSS/JS)
function switchTab(event, tabId) {
    event.stopPropagation(); // Evitar que se expanda/colapse el ejercicio
    
    // Obtener el contenedor padre
    const exerciseInner = event.target.closest('.exercise-inner');
    
    // Desactivar todas las tabs y contenidos
    const tabs = exerciseInner.querySelectorAll('.code-tab');
    const contents = exerciseInner.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    contents.forEach(content => content.classList.remove('active'));
    
    // Activar la tab seleccionada
    event.target.classList.add('active');
    document.getElementById(tabId).classList.add('active');
}

// Copiar código al portapapeles
function copyCode(button) {
    const codeBlock = button.closest('.code-container').querySelector('.code-content');
    const code = codeBlock.textContent;
    
    // Crear elemento temporal para copiar
    const textarea = document.createElement('textarea');
    textarea.value = code;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        // Cambiar texto del botón temporalmente
        const originalText = button.innerHTML;
        button.innerHTML = '✓ Copiado';
        button.style.background = '#26de81';
        button.style.color = 'white';
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '';
            button.style.color = '';
        }, 2000);
    } catch (err) {
        alert('Error al copiar el código');
    }
    
    document.body.removeChild(textarea);
}

// Filtrar ejercicios por categoría
function filterExercises(category) {
    const exercises = document.querySelectorAll('.exercise-item');
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Actualizar botones activos
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filtrar ejercicios
    exercises.forEach(exercise => {
        const categories = exercise.getAttribute('data-category');
        
        if (category === 'all' || categories.includes(category)) {
            exercise.style.display = 'block';
            // Animación de entrada
            exercise.style.animation = 'fadeIn 0.5s ease';
        } else {
            exercise.style.display = 'none';
        }
    });
}

// ==================== SMOOTH SCROLL ====================

// Scroll suave para enlaces con anclas
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Solo aplicar si el href es un ancla válida (no solo "#")
        if (href && href !== '#' && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Cerrar sidebar en móvil después de hacer clic
                if (window.innerWidth <= 768) {
                    const sidebar = document.getElementById('sidebar');
                    if (sidebar) {
                        sidebar.classList.remove('open');
                    }
                }
            }
        }
    });
});

// ==================== ANIMACIÓN AL SCROLL ====================

// Observador para animaciones al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos con animación
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.document-card, .exercise-item, .topic-box');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ==================== UTILIDADES ====================

// Detectar si estamos en móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Scroll to top suave
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ==================== INICIALIZACIÓN ====================

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Aplicaciones Web - Proyecto cargado correctamente');
    
    // Marcar la página actual en el sidebar
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-item, .submenu-item');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && (href === currentPage || href.endsWith(currentPage))) {
            link.classList.add('active');
            
            // Si es un submenu-item, abrir el submenu padre
            if (link.classList.contains('submenu-item')) {
                const submenu = link.closest('.submenu');
                const parentItem = submenu.previousElementSibling;
                if (submenu && parentItem) {
                    submenu.classList.add('open');
                    parentItem.classList.add('open');
                }
            }
        }
    });
});

// ==================== MANEJO DE ERRORES ====================

// Prevenir errores de console cuando elementos no existen
window.addEventListener('error', (e) => {
    // Silenciar errores de elementos no encontrados en desarrollo
    if (e.message.includes('null')) {
        e.preventDefault();
    }
}, true);