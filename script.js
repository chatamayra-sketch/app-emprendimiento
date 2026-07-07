// Base de datos local volátil de guías generadas en la sesión
let localGuidesDB = [];
let lastGeneratedURL = "";
let videoStream = null;

/* ---- CONTROLADOR DEL MENÚ DESPLEGABLE DE USUARIO ---- */
const profileIconBtn = document.getElementById('profile-icon-btn');
const userDropdown = document.getElementById('user-dropdown');

profileIconBtn.addEventListener('click', function(e) {
    e.stopPropagation(); 
    userDropdown.classList.toggle('hidden');
});

// Acciones funcionales de los elementos del menú de usuario
document.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', function() {
        const action = this.getAttribute('data-action');
        userDropdown.classList.add('hidden'); 
        
        switch (action) {
            case 'cuenta':
                alert("Redirigiendo a: Perfil de Cuenta de Google Docs vinculada de Alejandro Ramos.");
                window.open('https://myaccount.google.com/', '_blank');
                break;
            case 'configuraciones':
                alert("Ajustes del Sistema KindClass: Preferencias de IA, volumen de lectura por voz y claves API de accesibilidad.");
                break;
            case 'soporte':
                alert("Abriendo ticket de Soporte Técnico prioritario para la comunidad educativa de KindClass.");
                window.open('https://support.google.com/', '_blank');
                break;
            case 'ayuda':
                alert("Abriendo Centro de Ayudas, tutoriales interactivos y Guía de Buenas Prácticas Inclusivas.");
                window.open('https://edu.google.com/', '_blank');
                break;
        }
    });
});

// Cerrar el menú automáticamente si el usuario hace clic fuera de él
document.addEventListener('click', function(e) {
    if (!userDropdown.contains(e.target) && e.target !== profileIconBtn) {
        userDropdown.classList.add('hidden');
    }
});


/* ---- CONTROLADOR DE NAVEGACIÓN (CAMBIO DE VISTAS) ---- */
const navItems = {
    'nav-adapt': 'view-adapt',
    'nav-guides': 'view-guides',
    'nav-training': 'view-training'
};

Object.keys(navItems).forEach(navId => {
    document.getElementById(navId).addEventListener('click', function(e) {
        e.preventDefault();
        stopCamera(); 
        
        document.querySelectorAll('.bottom-nav .nav-item').forEach(item => item.classList.remove('active'));
        document.querySelectorAll('.app-view').forEach(view => view.classList.add('hidden'));
        
        this.classList.add('active');
        document.getElementById(navItems[navId]).classList.remove('hidden');

        if (navId === 'nav-guides') {
            renderGuidesList();
        }
    });
});


/* ---- FUNCIONALIDAD INTEGRADA DE CÁMARA (SCANNER DE FICHAS FÍSICAS) ---- */
const btnCamera = document.getElementById('btn-camera');
const cameraContainer = document.getElementById('camera-stream-container');
const videoElement = document.getElementById('camera-video');
const canvasElement = document.getElementById('camera-canvas');
const txtAreaContent = document.getElementById('raw-content');

btnCamera.addEventListener('click', async function() {
    if (cameraContainer.classList.contains('hidden')) {
        try {
            videoStream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: "environment" }, 
                audio: false 
            });
            videoElement.srcObject = videoStream;
            cameraContainer.classList.remove('hidden');
            btnCamera.innerHTML = `<span class="material-icons-round">videocam_off</span> Cerrar Cámara`;
        } catch (err) {
            alert("No se pudo acceder a la cámara o los permisos fueron denegados.");
            console.error(err);
        }
    } else {
        stopCamera();
    }
});

document.getElementById('btn-capture-snapshot').addEventListener('click', function() {
    if (videoStream) {
        const context = canvasElement.getContext('2d');
        canvasElement.width = videoElement.videoWidth;
        canvasElement.height = videoElement.videoHeight;
        context.drawImage(videoElement, 0, 0, canvasElement.width, canvasElement.height);
        
        txtAreaContent.value = "Texto escaneado por IA: Comprensión lectora sobre los seres vivos y sus hábitats naturales en ecosistemas templados.";
        
        stopCamera();
        alert("¡Ficha escaneada con éxito! El texto se ha cargado en el panel.");
    }
});

document.getElementById('btn-close-camera').addEventListener('click', stopCamera);

function stopCamera() {
    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
        videoStream = null;
    }
    cameraContainer.classList.add('hidden');
    btnCamera.innerHTML = `<span class="material-icons-round">photo_camera</span> Escanear Ficha Física`;
}


/* ---- ACCIÓN: CAPACITACIÓN TOTALMENTE FUNCIONAL ---- */
document.querySelectorAll('.training-card').forEach(card => {
    card.addEventListener('click', function() {
        const targetUrl = this.getAttribute('data-url');
        if (targetUrl) {
            window.open(targetUrl, '_blank');
        }
    });
});


/* ---- GENERADOR DE CONTENIDO CON IA + AJUSTES MINUCIOSOS ---- */
document.getElementById('btn-generate').addEventListener('click', function() {
    const neeSelect = document.getElementById('student-nee');
    const activitySelect = document.getElementById('activity-type');
    const levelSelect = document.getElementById('student-level');
    const presetSelect = document.getElementById('accessibility-preset');
    const rawContent = document.getElementById('raw-content').value;

    if (!neeSelect.value || !rawContent.trim()) {
        alert("Por favor, selecciona una condición NEE e introduce el contenido original.");
        return;
    }

    const resultSection = document.getElementById('result-section');
    const outputContent = document.getElementById('output-content');
    const badgeType = document.getElementById('badge-type');
    const btnGenerate = document.getElementById('btn-generate');

    btnGenerate.innerHTML = `<span class="material-icons-round rotate">sync</span> Procesando Filtros Minuciosos...`;
    btnGenerate.disabled = true;

    setTimeout(() => {
        btnGenerate.innerHTML = `<span class="material-icons-round">auto_awesome</span> Generar Material Adaptado`;
        btnGenerate.disabled = false;
        resultSection.classList.remove('hidden');
        
        let adaptedHTML = "";
        let textTitle = `${activitySelect.options[activitySelect.selectedIndex].text} (${levelSelect.options[levelSelect.selectedIndex].text})`;

        let customStyleHeader = `<p style='font-size:0.8rem; color:var(--text-muted); margin-bottom:8px;'>Target: <strong>Nivel ${levelSelect.value.toUpperCase()}</strong> | Apoyo: <strong>${presetSelect.value}</strong></p>`;

        switch (neeSelect.value) {
            case 'visual':
                badgeType.textContent = "Accesibilidad Visual";
                badgeType.style.backgroundColor = "#ff70a6";
                adaptedHTML = customStyleHeader + `
                    <p><strong>[Modo Audio-Descripción Activado]</strong></p>
                    <div class="audio-mock">
                        <span class="material-icons-round" style="color:var(--primary); cursor:pointer;">play_circle_filled</span>
                        <div style="flex:1; height:4px; background:#cbd5e1; border-radius:2px; position:relative;">
                            <div style="width:35%; height:100%; background:var(--primary); border-radius:2px;"></div>
                        </div>
                        <span style="font-size:0.75rem; color:var(--text-muted)">01:24</span>
                    </div>
                    <br>
                    <p style="font-size: 1.1rem; letter-spacing: 0.5px;"><em>Texto en macrotipo (alta visibilidad):</em></p>
                    <p style="font-size: 1.3rem; font-weight: bold; background: #fff; padding: 10px; border-radius: 6px; border: 2px solid #000;">
                        ${rawContent}
                    </p>
                `;
                break;

            case 'auditive':
                badgeType.textContent = "Apoyo Visual / Sordera";
                badgeType.style.backgroundColor = "#4cc9f0";
                adaptedHTML = customStyleHeader + `
                    <p><strong>Estructura visual simplificada de nivel adaptado:</strong></p>
                    <div style="background:#fff; padding:10px; border-radius:8px; margin-top:8px; border-left:4px solid #4cc9f0;">
                        <strong>🔑 Conceptos Clave:</strong> ${rawContent.substring(0, 60)}...
                    </div>
                    <p style="margin-top:10px;"><span class="material-icons-round" style="vertical-align:middle; color:#4cc9f0;">subtitles</span> Subtítulos multimedia indexados automáticamente.</p>
                `;
                break;

            case 'cognitive':
                badgeType.textContent = "Lectura Fácil / Pictogramas";
                badgeType.style.backgroundColor = "#ffaa00";
                adaptedHTML = customStyleHeader + `
                    <p><strong>Texto adaptado a Lectura Fácil con Pictogramas de apoyo:</strong></p>
                    <p style="background:#fff; padding:8px; border-radius:6px; font-weight:500;">"Nosotros estudiamos la lección hoy de forma clara."</p>
                    <div class="pictogram-box">
                        <div class="picto"><span>👥</span><p>Nosotros</p></div>
                        <div class="picto"><span>📖</span><p>Estudiar</p></div>
                        <div class="picto"><span>☀️</span><p>Hoy</p></div>
                    </div>
                `;
                break;

            case 'motor':
                badgeType.textContent = "Acceso Motriz Fáciles Clics";
                badgeType.style.backgroundColor = "#a2d2ff";
                adaptedHTML = customStyleHeader + `
                    <p><strong>Formato de respuesta adaptado para pulsadores o mirada (Eye-tracking):</strong></p>
                    <br>
                    <button class="btn-primary" style="background:#fff; color:var(--text-dark); border:2px solid #cbd5e1; margin-bottom:8px; text-align:left;">
                        🟢 OPCIÓN A: Sí / Correcto
                    </button>
                    <button class="btn-primary" style="background:#fff; color:var(--text-dark); border:2px solid #cbd5e1; text-align:left;">
                        🔴 OPCIÓN B: No / Incorrecto
                    </button>
                `;
                break;
        }

        const resultCard = document.querySelector('.result-card');
        if (presetSelect.value === 'high-contrast') {
            resultCard.classList.add('preset-reforzado');
        } else {
            resultCard.classList.remove('preset-reforzado');
        }

        outputContent.innerHTML = adaptedHTML;

        const mockDocId = Math.random().toString(36).substring(2, 17);
        lastGeneratedURL = `https://docs.google.com/document/d/${mockDocId}/edit`;

        localGuidesDB.push({
            title: textTitle,
            condition: badgeType.textContent,
            url: lastGeneratedURL
        });
        
        resultSection.scrollIntoView({ behavior: 'smooth' });

    }, 1500);
});


/* ---- ACCIÓN: ABRIR GOOGLE DOCS DIRECTO ---- */
document.getElementById('btn-open-docs').addEventListener('click', function() {
    if (lastGeneratedURL) {
        window.open(lastGeneratedURL, '_blank');
    }
});


/* ---- RENDERIZAR LA LISTA EN "MIS GUÍAS" ---- */
function renderGuidesList() {
    const listContainer = document.getElementById('guides-list');
    
    if (localGuidesDB.length === 0) {
        listContainer.innerHTML = `<p class="empty-msg">Aún no has generado ninguna guía en esta sesión.</p>`;
        return;
    }

    listContainer.innerHTML = ""; 
    localGuidesDB.forEach(guide => {
        const item = document.createElement('div');
        item.className = "guide-item";
        item.innerHTML = `
            <div class="guide-info">
                <h5>${guide.title}</h5>
                <p>Configuración: ${guide.condition}</p>
            </div>
            <span class="material-icons-round" style="color:var(--primary)">open_in_new</span>
        `;
        item.addEventListener('click', function() {
            window.open(guide.url, '_blank');
        });
        listContainer.appendChild(item);
    });
}