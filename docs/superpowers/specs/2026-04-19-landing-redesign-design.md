# Vortize Landing — Rediseño completo

## Resumen

Rediseño total de la landing page de Vortize. Pasa de ser una página de "agentes de voz" a presentar una **plataforma IA integral** con tres servicios: Agentes de Voz, Agentes de Chat y Dashboards IA. Estilo full dark premium con animaciones inmersivas y tipografía distintiva.

## Decisiones de diseño validadas

- **Posicionamiento:** Plataforma IA integral (no solo voz)
- **Estructura:** Hub con tabs interactivos + preview siempre visible
- **Estilo visual:** Full dark premium
- **Tipografía:** Syne (display) + Space Grotesk (cuerpo) — reemplaza Plus Jakarta Sans + Inter
- **Headline:** "La IA que trabaja como tu mejor empleado. Voz, chat y datos — todo en uno."
- **Hero:** Layout asimétrico con grid de fondo, orbes difuminados, trazo SVG orgánico
- **Íconos:** SVGs abstractos con glow (no emojis, no lucide genéricos)
- **Tono:** Profesional pero accesible, sin jerga técnica

## Stack (sin cambios)

- Next.js 16, React 19, Tailwind CSS 4, Lucide (solo donde no hay SVG custom), TypeScript
- Sin dependencias nuevas — todas las animaciones en CSS puro + IntersectionObserver

---

## Estructura de la página

```
01  Navbar           — glass on scroll, dark, CTA "Reservar demo"
02  Hero             — asimétrico, grid bg, orbes, text-reveal, gradient underline
03  ServicesTabs     — 3 tabs con preview + contenido expandido por servicio
04  Stats            — 4 números grandes con count-up animado
05  BentoBenefits    — grid bento mezclando beneficios de los 3 servicios
06  HowItWorks       — 3 pasos con illuminate progresivo al scroll
07  FAQ              — accordion 2 cols + nuevas preguntas + CTA WhatsApp
08  FinalCTA         — headline con word-underline + botones
09  Footer           — dark premium
```

---

## Sección 1: Navbar

**Fondo:** `#06060f` transparente, transiciona a glass (`backdrop-blur-xl + bg-[#06060f]/80`) al hacer scroll > 50px.

**Layout:** Logo izquierda | Links centro (Servicios, Demo, Beneficios, FAQ) | CTA derecha "Reservar demo" (botón cyan).

**Animación:** `glass-navbar` — transición suave opacity del backdrop-blur al scroll.

**Móvil:** Hamburger menu con slide-down animado.

**Cambios vs actual:**
- Fondo: crema → dark
- Botón Login → "Reservar demo" (CTA principal)
- Tipografía: Space Grotesk en links, Syne en logo

---

## Sección 2: Hero

**Layout:** Asimétrico — texto alineado a la izquierda (60%), espacio derecho (40%) para visual abstracto (waveform SVG o mockup futuro).

**Fondo:**
- Base: `#06060f`
- Grid sutil de líneas (#ffffff06, 60px spacing) con mask radial (visible solo al centro)
- 2 orbes difuminados: cyan (#00C2D1, 15% opacity, blur 80px) arriba-izquierda, ice (#7DF9FF, 10% opacity, blur 80px) abajo-derecha

**Contenido:**
1. Label: "PLATAFORMA IA PARA PYMES" — Space Grotesk, 10px, uppercase, tracking 2px, color #00C2D160
2. Headline: Syne, 48-56px, weight 800, tracking -1.5px
   - "La IA que trabaja como tu" (blanco)
   - "mejor" (cyan #00C2D1) con trazo SVG orgánico debajo que se dibuja al cargar (stroke-dasharray animation)
   - "empleado." (gradient cyan→ice con background-clip text)
3. Subtítulo: Space Grotesk, 16-18px, color #647080
   - "Voz, chat y datos — todo en uno."
   - "Sin código, sin equipo técnico, sin excusas."
4. Indicadores de servicio: 3 dots con glow (cyan=voz, ice=chat, green=dashboards) + label
5. CTAs: "Escuchar demo en vivo" (cyan sólido) + "Reservar demo" (outline)

**Visual derecho (desktop):** SVG abstracto de waveform/red neuronal con animación sutil. En móvil se oculta y el layout pasa a centrado.

**Animaciones:**
- `text-reveal`: headline aparece palabra por palabra, 80ms stagger, opacity 0→1 + translateY 8→0
- `svg-draw`: trazo bajo "mejor" se dibuja de izquierda a derecha (stroke-dashoffset animation, 1s)
- `glow-breathe`: orbes pulsan scale 1→1.05 en loop 8s
- `grid-fade`: grid aparece con opacity 0→0.04 en 2s

---

## Sección 3: ServicesTabs (NUEVA)

**Componente client** con estado para tab activo. Reemplaza Demo + AgentsCatalog actuales.

**Layout de tabs (siempre visible):**
3 cards horizontales, cada una muestra:
- Ícono SVG abstracto (ondas/líneas/barras)
- Nombre del servicio (Syne, 14px, bold)
- Tagline de una línea (Space Grotesk, 12px, muted)

Tab activo: borde cyan con glow, fondo `#00C2D108`. Inactivos: borde `#ffffff10`, fondo `#ffffff04`.

**Contenido expandido (debajo de los tabs):**
Layout dos columnas: visual izquierda (60%) + features derecha (40%).

### Tab: Agentes de Voz
- **Visual:** Widget de demo mejorado — avatar del agente, waveform SVG animada (barras pulsando), botón play, transcripción al lado
- **Features:**
  - Llamadas salientes y entrantes 24/7
  - Voz natural con el tono de tu marca
  - Agenda citas, cobra moras, vende
  - Escalada inteligente a humano
  - Todo registrado en tu CRM
- **CTA:** "Contratar agente de voz →"

### Tab: Agentes de Chat (NUEVO)
- **Visual:** Mockup de conversación estilo WhatsApp/web chat con burbujas, timestamps, indicador "escribiendo..."
- **Features:**
  - WhatsApp, web chat y redes sociales
  - Respuestas instantáneas 24/7
  - Entiende contexto y deriva a humano
  - Califica leads automáticamente
  - Integración con tu CRM y herramientas
- **CTA:** "Activar agente de chat →"

### Tab: Dashboards IA (NUEVO)
- **Visual:** Mockup de dashboard con 2 metric cards (tasa contacto, llamadas), mini gráfica de barras, todo con colores de la paleta
- **Features:**
  - Métricas en lenguaje de negocio, no técnico
  - Gráficas con interrelación de datos
  - Rendimiento por agente con semáforo
  - Exportación a CSV
  - Insights automáticos para toma de decisiones
- **CTA:** "Ver demo del dashboard →"

**Animaciones:**
- `tab-switch`: contenido hace crossfade (opacity) + slide lateral (translateX 20px), 200ms
- `tab-glow`: borde del tab activo pulsa suavemente (box-shadow animation)
- `scroll-reveal`: toda la sección entra con fade-up

---

## Sección 4: Stats

**Layout:** 4 cards horizontales con número grande + label.

| Stat | Color | Label |
|------|-------|-------|
| 78% | #00C2D1 | Tasa de contacto por llamada IA |
| 10x | #7DF9FF | Más llamadas sin ampliar equipo |
| 24/7 | #00C48C | Disponibilidad sin excepción |
| <7d | #F5A623 | De cero a operativo |

**Estilo:** Fondo `#06060f`, cards con borde sutil del color correspondiente, números en Syne 48-64px weight 800.

**Animación:** `count-up` — cada número cuenta de 0 al valor final al entrar al viewport. IntersectionObserver + requestAnimationFrame, duración 2s con easeOut.

---

## Sección 5: BentoBenefits

**Layout:** Grid asimétrico mezclando beneficios de los 3 servicios:

```
┌──────────────┬──────────┬──────────┐
│ 78% stat     │ Sin      │ Voz de   │
│ (tall)       │ horarios │ tu marca │
│              ├──────────┼──────────┤
│              │ 7 días   │ Datos    │
│              │          │ en vivo  │
├──────────────┴──────────┼──────────┤
│ WhatsApp + Web + Voz    │ 10x      │
│ (wide)                  │          │
└─────────────────────────┴──────────┘
```

**Estilo:** Cards con fondo sutil, borde `#ffffff10`, hover con glow del color accent + scale 1.02.

**Íconos:** SVGs abstractos propios (no lucide, no emojis). Cada uno con glow drop-shadow.

**Animación:** Cada card entra con `scroll-fade-up` con stagger de 100ms entre cards.

---

## Sección 6: HowItWorks

**Layout:** Vertical con línea conectora lateral (izquierda). 3 pasos.

**Mecánica:** Al hacer scroll, cada paso se "enciende" progresivamente:
- Estado inactivo: número y texto en #ffffff20 (casi invisible)
- Estado activo: número brilla con glow cyan, texto se vuelve blanco, la línea conectora se llena de cyan hasta ese punto

**Pasos:**
1. "Configura tu agente" — Describes tu negocio y objetivos. Sin código.
2. "Conéctalo a tus herramientas" — CRM, calendario, WhatsApp. +500 integraciones.
3. "Empieza a trabajar" — El agente llama, chatea, registra y te muestra resultados.

**Paso 3 destacado:** card con fondo cyan/dark, badge "Resultado garantizado".

**Animación:** `step-illuminate` — IntersectionObserver por cada paso, con transición del número, texto y línea. 400ms por paso.

---

## Sección 7: FAQ

**Layout:** Grid 2 columnas. Accordion con smooth expand (CSS grid-rows trick).

**Preguntas (9 total — 3 nuevas para chat y dashboards):**
1. ¿Suena natural el agente? (existente)
2. ¿Se integra con mi CRM? (existente)
3. ¿Cuánto tarda el onboarding? (existente)
4. ¿Qué pasa si el cliente quiere hablar con un humano? (existente)
5. ¿Necesito saber programar? (existente)
6. ¿En qué idiomas habla el agente? (existente)
7. **NUEVA:** ¿En qué canales funciona el agente de chat? — WhatsApp, web chat, Instagram, Facebook Messenger. Se configura desde la plataforma sin código.
8. **NUEVA:** ¿Qué tipo de datos muestra el dashboard? — Métricas de rendimiento por agente, tasas de contacto, resolución, minutos consumidos. Todo en lenguaje de negocio con gráficas interactivas.
9. **NUEVA:** ¿Puedo usar solo uno de los servicios? — Sí. Cada servicio funciona de forma independiente. Puedes empezar con voz y agregar chat o dashboards cuando quieras.

**CTA bar:** "¿Aún tienes dudas? Hablemos." + botón WhatsApp con pulse ring.

---

## Sección 8: FinalCTA

**Layout:** Centrado. Badge "Sin contratos anuales" + headline + subtítulo + 2 botones.

**Headline:** "Tu negocio merece un equipo que nunca pare" — Syne, 40-48px, bold. "nunca pare" se subraya con línea cyan animada (gradient-underline, L→R al entrar viewport).

**Fondo:** `#06060f` con radial gradient cyan sutil al centro.

---

## Sección 9: Footer

**Cambios:** Fondo unificado dark (ya no alterna). Copyright 2026. Links actualizados.

---

## Catálogo de animaciones

| Nombre | Tipo | Donde | Técnica |
|--------|------|-------|---------|
| text-reveal | Entrada | Hero headline | opacity + translateY stagger por palabra, CSS |
| svg-draw | Entrada | Hero "mejor" underline | stroke-dashoffset CSS animation |
| glow-breathe | Loop | Hero orbes | scale transform 8s infinite |
| glass-navbar | Scroll | Navbar | backdrop-blur transition on scroll>50px, JS |
| tab-switch | Interacción | ServicesTabs | crossfade + translateX, CSS transition |
| tab-glow | Loop | Tab activo | box-shadow pulse, CSS |
| count-up | Entrada | Stats | JS counter + requestAnimationFrame |
| scroll-fade-up | Entrada | Todas las secciones | opacity + translateY via IntersectionObserver |
| glow-border-hover | Hover | Cards bento, FAQ | box-shadow transition CSS |
| step-illuminate | Scroll | HowItWorks | opacity + color transition via IntersectionObserver |
| audio-bars | Loop | Demo voz | scaleY CSS animation con delays |
| gradient-underline | Entrada | FinalCTA "nunca pare" | width 0→100% CSS animation |
| pulse-ring | Loop | Botón WhatsApp | scale + opacity CSS animation |

---

## Archivos a crear/modificar

### Nuevos:
- `src/components/ServicesTabs.tsx` — componente client con tabs de servicios
- `src/components/Stats.tsx` — sección de stats con count-up
- `src/components/TextReveal.tsx` — componente client para animar headline palabra por palabra
- `src/components/CountUp.tsx` — componente client para counter animation
- `src/components/StepIlluminate.tsx` — componente client para pasos que se encienden

### Modificar (reescritura completa):
- `src/app/globals.css` — nueva paleta, animaciones, tipografía
- `src/app/layout.tsx` — cambiar fuentes a Syne + Space Grotesk
- `src/app/page.tsx` — nueva estructura de secciones
- `src/components/Navbar.tsx` — dark + glass effect
- `src/components/Hero.tsx` — rediseño completo asimétrico
- `src/components/BentoBenefits.tsx` — nuevos beneficios mezclados, SVG icons
- `src/components/HowItWorks.tsx` — step illuminate
- `src/components/FAQ.tsx` — 3 preguntas nuevas, dark theme
- `src/components/FinalCTA.tsx` — dark + gradient underline
- `src/components/Footer.tsx` — dark unificado

### Eliminar:
- `src/components/Demo.tsx` — reemplazado por ServicesTabs
- `src/components/AgentsCatalog.tsx` — reemplazado por ServicesTabs
- `src/components/AnimateOnScroll.tsx` — reemplazado por scroll-fade-up más sofisticado
