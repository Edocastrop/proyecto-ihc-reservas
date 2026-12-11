# 📅 Proyecto IHC: Sistema de Reserva de Espacios Coworking (CO-HUB)

## 👤 Autor
- **Eduardo Castro Paredes**
- *Asignatura:* Interacción Humano-Computador - Universidad Mayor

## 📝 Descripción General
Este repositorio documenta el ciclo completo de diseño e iteración de **CO-HUB**, una solución digital para la gestión eficiente de reservas de salas de coworking. El proyecto evoluciona desde la concepción teórica (Unidad 2) hasta la validación empírica y rediseño basado en evidencia (Unidad 3), demostrando la aplicación rigurosa de principios de Diseño de Interacción, Usabilidad y Accesibilidad.

---

## 📂 Estructura del Repositorio

| Carpeta | Contenido | Unidad |
| :--- | :--- | :--- |
| **[📄 docs/](docs/)** | Informes técnicos finales: [Unidad 02](docs/Castro-Paredes-Eduardo-IHC-Trabajo-Unidad-02.pdf) y [Unidad 03](docs/Castro-Paredes-Eduardo-IHC-Trabajo-Unidad-03.pdf). | U2 + U3 |
| **[💻 web-app/](web-app/)** | Prototipo web funcional (HTML/CSS/JS) con iteraciones post-evaluación. Archivo principal: `coworking-app-prototipo.html`. | U3 |
| **[📸 evidence/](evidence/)** | Evidencias visuales de evaluación: capturas de usabilidad, accesibilidad (WebAIM) y mockups comparativos "Antes vs. Después". | U3 |
| **[🎥 video-sesion-usabilidad/](video-sesion-usabilidad/)** | Grabación completa de sesión de prueba moderada (interacción táctil + verbalizaciones). | U3 |
| **[🎨 prototypes/](prototypes/)** | Wireframes ASCII y propuestas visuales estáticas de alta fidelidad (7 pantallas). | U2 |
| **[🖼️ assets/](assets/)** | Recursos gráficos de soporte (Diagrama de Flujo). | U2 |

---

## 🔄 Evolución del Proyecto: De la Concepción a la Iteración

### Fase 1: Diseño Conceptual (Unidad 2)
Se definió el problema de interacción mediante descubrimiento de requisitos, seleccionando la metáfora **"Agenda Compartida Digital"** y un Modelo Conceptual centrado en Transparencia e Inmediatez. Se prototiparon 7 pantallas clave optimizadas para contexto móvil.

-   **Metáfora:** Agenda Compartida Digital.
-   **Enfoque:** Eficiencia móvil (<4 pasos) y claridad en retroalimentación.
-   **Artefactos:** Ver carpeta `/prototypes/` y `/assets/Diagrama-de-Flujo.png`.

### Fase 2: Evaluación e Iteración (Unidad 3)
El prototipo fue sometido a evaluación heurística (Nielsen), pruebas con usuarios reales, métricas SUS/Tasa de Éxito y verificación WCAG 2.1 AA. Los hallazgos revelaron una brecha entre funcionalidad (80% éxito) y percepción emocional (SUS 67), identificando problemas críticos de comunicación del sistema.

#### 🛠️ Mejoras Implementadas tras Evaluación
| Hallazgo Crítico | Solución Iterada | Ubicación Técnica |
| :--- | :--- | :--- |
| Contraste insuficiente en filtros (2.8:1) | Ajuste a tono #00827E (4.67:1) cumpliendo WCAG AA | `web-app/style.css` |
| Alert nativo rompe inmersión | Modal personalizado integrado CO-HUB | `web-app/script.js` |
| Falta de feedback inmediato en filtros | Estado visual activo + contador "0 salas" contextual | `web-app/script.js` |
| Navegación por teclado deficiente | Gestión programática de foco (`element.focus()`) | `web-app/script.js` |

> **🔗 Trazabilidad:** Cada mejora responde directamente a evidencia documentada en el [Informe Unidad 03](docs/Castro-Paredes-Eduardo-IHC-Trabajo-Unidad-03.pdf) y respaldada por archivos en `/evidence/` y `/video-sesion-usabilidad/`.

---

## 🎯 Métricas Clave de la Evaluación (Unidad 3)
-   **Tasa de Éxito:** 80% (4/5 usuarios completaron reserva sin ayuda)
-   **Puntaje SUS:** 67/100 (Límite inferior de usabilidad aceptable)
-   **Accesibilidad:** 3 hallazgos WCAG 2.1 AA identificados y priorizados
-   **Iteraciones:** 3 cambios de diseño justificados implementados en prototipo web

## 📚 Referencias Bibliográficas
-   Gabriel-Petit, P. (2025). *Designing information architecture*. Packt Publishing.
-   Nielsen, J. (1994). *Usability Engineering*. Morgan Kaufmann.
-   Rogers, Y., Sharp, H., & Preece, J. (2023). *Interaction Design: Beyond Human-Computer Interaction* (6ª ed.). Wiley.
-   Sauro, J. (2011). *A Practical Guide to the System Usability Scale*. MeasuringU.
-   W3C. (2018). *Web Content Accessibility Guidelines (WCAG) 2.1*. https://www.w3.org/TR/WCAG21/

---
*Proyecto desarrollado para el ramo Interacción Humano-Computador - Universidad Mayor. Diciembre 2026.*
