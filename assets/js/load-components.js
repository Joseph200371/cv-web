/* ========================================== */
/*   CARGA DINÁMICA OPTIMIZADA DE COMPONENTES */
/* ========================================== */
document.addEventListener("DOMContentLoaded", () => {
    // Mapa de contenedores y sus archivos correspondientes
    const components = [
        { id: "navbar-container", file: "components/navbar.html" },
        { id: "hero-container", file: "components/hero.html"},
        { id: "about-container", file: "components/about.html" },
        { id: "projects_card-container", file: "components/projects_card.html" },
        { id: "footer-container", file: "components/footer.html" }
    ];
    // Carga paralela de todos los componentes
    const loadPromises = components.map(({ id, file }) => {
        const container = document.getElementById(id);
        if (!container) return Promise.resolve();

        return fetch(file)
            .then(response => {
                if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
                return response.text();
            })
            .then(html => {
                container.innerHTML = html;
            })
            .catch(error => {
                console.error(`Error al cargar el componente (${file}):`, error);
                container.innerHTML = `<p class="error-msg">No se pudo cargar esta sección.</p>`;
            });
    });
    // Una vez que todos los componentes cargan, avisamos al documento
    Promise.all(loadPromises).then(() => {
        document.dispatchEvent(new CustomEvent("componentsLoaded"));
    });
});