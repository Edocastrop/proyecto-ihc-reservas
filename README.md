# 📅 Proyecto IHC: Sistema de Reserva de Espacios Coworking

## 👥 Integrante del Equipo
- Eduardo Castro Paredes


## 📝 Descripción del Proyecto
Diseño de interacción para una aplicación móvil orientada a la gestión eficiente de reservas de salas de reunión y espacios de coworking. El objetivo es solucionar problemas de visibilidad en tiempo real, conflictos de horario y falta de retroalimentación en entornos universitarios o corporativos.

Este repositorio contiene la documentación completa del proceso de diseño, desde el descubrimiento de requisitos hasta el prototipado de alta fidelidad, aplicando los conceptos de la Unidad 2 de Interacción Humano-Computador.

## 📂 Estructura del Repositorio

- **[📄 docs/](docs/)**: Contiene el informe técnico final: [Castro-Paredes-Eduardo-IHC-Trabajo-Unidad-02.pdf](docs/Castro-Paredes-Eduardo-IHC-Trabajo-Unidad-02.pdf).
- **[🎨 prototypes/](prototypes/)**: 
  - Wireframes de baja fidelidad (versiones estructurales en texto/ASCII).
  - Propuestas de interfaz gráfica de alta fidelidad (7 imágenes `.jpeg` y `.png` correspondientes a las pantallas principales del flujo).
- **[🖼️ assets/](assets/)**: Recursos gráficos de soporte, incluyendo el diagrama de flujo del usuario (`Diagrama-de-Flujo.png`).
- **README.md**: Documento principal ubicado en la raíz del repositorio, que funciona como portada del proyecto. Explica el propósito de la solución, presenta a los integrantes del equipo y facilita la navegación visual hacia los prototipos.

## 🎨 Prototipado y Evidencias

### Flujo de Usuario
El sistema sigue un flujo lineal optimizado para completar la reserva en menos de 4 pasos:
1. Inicio y Filtros.
2. Selección de Sala Disponible.
3. Detalle y Confirmación.
4. Éxito y Comprobante.

![Diagrama de Flujo](assets/Diagrama-de-Flujo.png)

### Galería de Prototipos Visuales
A continuación se presentan las pantallas principales diseñadas para la solución:

#### 1. Inicio y Búsqueda
![Pantalla Home](prototypes/Imagen-Pantalla-01.jpeg)

#### 2. Resultados de Búsqueda
![Pantalla Resultados](prototypes/Imagen-Pantalla-02.jpeg)

#### 3. Confirmación de Reserva
![Pantalla Confirmacion](prototypes/Imagen-Pantalla-03.jpeg)

*(Puedes agregar más imágenes aquí si lo deseas, siguiendo el mismo formato)*

## 🤝 Acuerdos del Equipo
- **Metáfora Seleccionada:** "Agenda Compartida Digital", priorizando la gestión temporal sobre la espacial.
- **Enfoque de Diseño:** Eficiencia móvil (uso con una mano) y claridad en la retroalimentación.
- **Herramientas:** Uso de GitHub para versionamiento colaborativo y documentación iterativa.

## 📚 Referencias Bibliográficas
- Rogers, Y., Sharp, H., & Preece, J. (2023). *Interaction design: Beyond human-computer interaction* (6ª ed.). Wiley.
- Gabriel-Petit, P. (2025). *Designing information architecture*. Packt Publishing.

---
*Proyecto desarrollado para el ramo Interacción Humano-Computador - Universidad Mayor.*

---

## 🔄 Unidad 3: Evaluación e Iteración (Diciembre 2026)
Este repositorio ha evolucionado para incluir la fase de validación empírica del prototipo CO-HUB. Se evaluó la solución diseñada en la Unidad 2 mediante pruebas con usuarios reales, heurísticas de Nielsen y estándares WCAG 2.1 AA.

### 📄 Nuevos Entregables
- **[📑 Informe de Evaluación Integral](docs/Castro-Paredes-Eduardo-IHC-Trabajo-Unidad-03.pdf)**: Documento completo con planificación, métricas (SUS 67/100, Tasa de Éxito 80%), análisis cualitativo/cuantitativo y propuestas de rediseño justificadas.
- **[💻 Prototipo Web Funcional](web-app/)**: Implementación en HTML/CSS/JS del flujo de reserva, incluyendo iteraciones basadas en hallazgos de usabilidad (feedback visual, contraste WCAG AA, modal personalizado).
- **[📸 Evidencias de Evaluación](evidence/)**: Registro fotográfico de sesiones de prueba, capturas de herramientas de accesibilidad (WebAIM) y mockups comparativos "Antes vs. Después".
- -   `/video-sesion-usabilidad/`: Carpeta dedicada al registro audiovisual de las sesiones de prueba de usabilidad moderada. Contiene la grabación completa de la interacción táctil y verbalizaciones de los participantes, sirviendo como evidencia primaria irrefutable de la ejecución rigurosa de la evaluación (Criterio 3 Rúbrica).

### 🔗 Trazabilidad con Unidad 2
La evaluación se realizó directamente sobre el artefacto definido en [Castro-Paredes-Eduardo-IHC-Trabajo-Unidad-02.pdf](docs/Castro-Paredes-Eduardo-IHC-Trabajo-Unidad-02.pdf), validando los principios de Diseño Emocional y Modelo Conceptual previamente establecidos. Los hallazgos críticos (ej: falta de feedback en filtros, alert nativos) surgieron de confrontar ese diseño teórico con el uso real.

### 🛠️ Mejoras Implementadas tras Evaluación
| Hallazgo Crítico | Solución Iterada | Estado |
| :--- | :--- | :--- |
| Contraste insuficiente en filtros (2.8:1) | Ajuste a tono #00827E (4.67:1) cumpliendo WCAG AA | ✅ Implementado en `web-app/style.css` |
| Alert nativo rompe inmersión | Modal personalizado integrado con diseño CO-HUB | ✅ Implementado en `web-app/script.js` |
| Falta de feedback inmediato en filtros | Estado visual activo + contador "0 salas" contextual | ✅ Implementado en `web-app/script.js` |
