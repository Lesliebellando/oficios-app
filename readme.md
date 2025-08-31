# Plataforma Virtual de Oficios — UNNE

> **Estado del proyecto:** Etapa inicial (MVP).  
> **Repositorio:** Estructura mínima para comenzar (carpetas `frontend/` y `backend/`).

## Descripción
La **Plataforma Virtual de Oficios** es un sistema web que centraliza las ofertas de servicios de oficios (plomería, electricidad, albañilería, pinturería, entre otros) para una región determinada; permitiendo que trabajadores/as creen perfiles técnicos y/o profesionales con datos personales básicos: especialidad, disponibilidad, zona de localización, número de celular, correo electrónico y CV, facilitando a potenciales clientes la búsqueda, filtrando y contactando proveedores de servicios a domicilios,  de manera simple y segura.

Proyecto académico desarrollado para la **Universidad Nacional del Nordeste (UNNE)**.

# Fundamentación#: 
Que las Ofertas de trabajos a domicilios, estén al alcance de los clientes (no comerciantes), en una sola aplicación, distinta a Indeed y Jooble AR o marketplace.
- INDEED: Es una plataforma online líder a nivel mundial para buscar empleo, conectado a personas que buscan trabajo con empresas que ofrecen vacantes.
- JOOBLE AR: Es la versión argentina de jooble, un motor de búsqueda de empleo global que recopila ofertas laborales de diversas fuentes para facilitar la búsqueda de trabajo a los usuarios de Argentina.
- MARKETPLACE: Es una plataforma de comercio electrónico que actúa como intermediario entre vendedores y compradores.

### Objetivo general
Diseñar e implementar una plataforma web que facilite el **encuentro eficiente** entre oferentes de oficios y personas que demandan esos servicios, promoviendo la **inclusión laboral** y la **trazabilidad** de las contrataciones.

### Objetivos específicos
1. Implementar **registro y autenticación** de usuarios/as por correo electrónico.
2. Habilitar **perfiles profesionales** con datos básicos, especialidades, disponibilidad, zona de trabajo y adjunto de CV/portafolio.
3. Ofrecer **búsqueda y filtrado** por oficio, localidad, experiencia y/o calificación.
4. Facilitar **contacto seguro** entre partes (mensajería básica o derivación a medios de contacto).
5. Incorporar **valoraciones y reseñas** posteriores a la contratación (iteración futura).
6. Proveer **panel de administración** para la gestión de usuarios/as y contenidos (iteración futura).
7. Aplicar **buenas prácticas de seguridad** (protección de datos, validaciones, roles y permisos).
8. Mantener una **arquitectura modular** que permita escalar y dar mantenimiento.

## Alcance (MVP)
- Alta/Baja/Modificación de usuarios/as (oferentes y solicitantes).
- Creación/edición de perfil de oficio con foto, descripción, especialidades y CV (PDF).
- Listado y detalle de perfiles.
- Búsqueda y filtros básicos (oficio, localidad).
- Formulario de contacto (envío de email o visibilidad de medios de contacto).
- Términos y condiciones + Política de privacidad.

> **Fuera de alcance del MVP:** pasarela de pagos, calendarización avanzada, chat en tiempo real, geolocalización precisa, app móvil (para roadmap).

## Estructura del repositorio


## Tecnologías (a confirmar)
- **Frontend:** (a definir: p. ej., HTML/CSS + Bootstrap, o framework SPA)
- **Backend:** (a definir: p. ej., Python/Flask o Node.js/Express)
- **Base de datos:** (a definir: p. ej., MySQL/PostgreSQL/SQLite)

> Este README se actualizará una vez consensuado el stack con el equipo.

## Contribución (flujo sugerido)
1. Crear issue describiendo la tarea.
2. Trabajar en una rama desde `main` usando prefijos: `feat/`, `fix/`, `docs/`.
3. Abrir Pull Request con descripción y checklist.
4. Revisión por pares y merge a `main`.

## Contacto
- Equipo de desarrollo: *[nombres del grupo]*  
- Docentes: *[cátedra]* — UNNE
## Flujo de ramas (Git Flow simplificado)

**Objetivo:** proteger `main` y trabajar en `develop` + ramas de tarea.

### Ramas
- **main**: protegida. Solo se mergea para releases (versiones estables). Se etiqueta con tags (`v1.0.0`).
- **develop**: integración diaria del equipo. Base de todas las tareas.
- **feature/***: ramas de tarea que salen de `develop` y vuelven a `develop`.
  - Prefijos sugeridos: `feat/` (nueva func.), `fix/` (bug), `docs/`, `chore/`, `refactor/`.
  - Ejemplos: `feat/registro-usuarios`, `fix/validacion-email`, `docs/readme`.

*(Opcional)* **hotfix/*** para emergencias: salen de `main`, vuelven a `main` y se “sincronizan” con `develop`.

### Reglas de PR
1. Base del PR: **`develop`** (no a `main`).
2. Al menos **1 review** aprobado.
3. Resolver conversaciones antes del merge.
4. Mensaje del PR claro y, si aplica, “Closes #ID”.
5. Tras merge, **eliminar rama** feature.

### Convenciones de commits
- Estilo recomendado (Conventional Commits):  
  `feat: alta de perfiles` · `fix: corregir filtro por localidad` · `docs: agregar objetivos al README`

---

### Setup inicial (una sola vez)
```bash
git switch main
git pull origin main
git switch -c develop
git push -u origin develop
