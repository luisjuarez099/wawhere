// Mensaje de Navidad de AguaJalisco: se abre al cargar el mapa, cada vez que se abre.
// No guarda nada: no hay confeti ni "ya se mostró".
import './navidad-modal.css'

const TITULO = 'Mensaje de Navidad de AguaJalisco'

// Texto tal cual lo envió el equipo
const PARRAFOS_INICIALES = [
  'Gracias por tomarte el tiempo de realizar un reporte y sumar a este proyecto. Cada participación cuenta y nos ayuda a seguir construyendo una herramienta para informar y compartir lo que sucede con el agua en nuestro estado.',
  'En esta Navidad, deseo de corazón que pases momentos muy bonitos junto a tus seres queridos. Ojalá también encuentres un momento para respirar, descansar y recargar energías en medio de los tiempos difíciles que muchos estamos atravesando.',
  'Desde AguaJalisco reconocemos tu esfuerzo por llegar hasta aquí y cerrar este 2026. A pesar de las dificultades, sigues adelante, y eso también es motivo para agradecer y valorar la vida.',
]
const PARRAFO_FINAL_1 = 'Que tengas una muy feliz Navidad y un Año Nuevo lleno de esperanza, salud y buenos momentos. Dios te bendiga a ti, a tus seres queridos y a todas las personas que forman parte de esta comunidad.'
const PARRAFO_FINAL_2 = '¡Gracias por ser parte de AguaJalisco!'

const SVG_NS = 'http://www.w3.org/2000/svg'

/** SVG decorativo armado con DOM. `formas` son elementos ya creados con sus atributos. */
function crearSvg(viewBox: string, formas: [tag: string, attrs: Record<string, string>][]): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('viewBox', viewBox)
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('focusable', 'false')
  svg.setAttribute('class', 'navidad-icono')
  for (const [tag, attrs] of formas) {
    const forma = document.createElementNS(SVG_NS, tag)
    for (const [nombre, valor] of Object.entries(attrs)) forma.setAttribute(nombre, valor)
    svg.append(forma)
  }
  return svg
}

// Gota del logo de AguaJalisco (mismo dibujo que public/favicon.svg), en azul de marca
const iconoAguaJalisco = () =>
  crearSvg('0 0 32 32', [
    ['path', { d: 'M16 3c5 6.5 9 11.6 9 16.5A9 9 0 0 1 7 19.5C7 14.6 11 9.5 16 3z', fill: '#1a7fd4' }],
    ['circle', { cx: '16', cy: '19.5', r: '3.2', fill: '#fff' }],
  ])

// Arbolito de Navidad: tres capas verdes, tronco y estrella roja
const iconoArbolito = () =>
  crearSvg('0 0 32 32', [
    ['path', { d: 'M16 3l-6 8h3l-5 6h3l-5 6h18l-5-6h3l-5-6h3z', fill: '#2e8b57' }],
    ['rect', { x: '14', y: '23', width: '4', height: '4', fill: '#7a4a2b' }],
    ['path', { d: 'M16 0l1.2 2.4 2.6.4-1.9 1.8.5 2.6L16 6.1l-2.4 1.1.5-2.6-1.9-1.8 2.6-.4z', fill: '#E11A45' }],
  ])

function crearElemento<K extends keyof HTMLElementTagNameMap>(tag: K, clase?: string, texto?: string): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag)
  if (clase) el.className = clase
  if (texto !== undefined) el.textContent = texto
  return el
}

function crearIconos(): HTMLSpanElement {
  const iconos = crearElemento('span', 'navidad-iconos')
  iconos.append(iconoAguaJalisco(), iconoArbolito())
  return iconos
}

function crearModal(): HTMLDialogElement {
  const dialog = crearElemento('dialog', 'navidad-modal')
  dialog.setAttribute('aria-label', TITULO)

  const cuerpo = crearElemento('div', 'navidad-cuerpo')
  for (const texto of PARRAFOS_INICIALES) cuerpo.append(crearElemento('p', 'navidad-texto', texto))
  cuerpo.append(crearElemento('p', 'navidad-texto', PARRAFO_FINAL_1))

  const final = crearElemento('p', 'navidad-texto navidad-cierre')
  final.append(crearElemento('b', undefined, PARRAFO_FINAL_2), ' ', crearIconos())
  cuerpo.append(final)

  const seguir = crearElemento('button', 'navidad-seguir', 'Seguir en el mapa')
  seguir.type = 'button'
  // El botón va fuera del área con scroll: siempre visible abajo
  const pie = crearElemento('div', 'navidad-pie')
  pie.append(seguir)

  dialog.append(cuerpo, pie)

  seguir.addEventListener('click', () => dialog.close())
  // Clic en el fondo cierra el mensaje
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close()
  })
  // Al cerrar se quita del DOM: la próxima vez que se abra el mapa se crea de nuevo
  dialog.addEventListener('close', () => dialog.remove())

  return dialog
}

/** Abre el mensaje de Navidad sobre el mapa. Se llama al cargar el mapa. */
export function mostrarMensajeNavidad(): void {
  const dialog = crearModal()
  document.body.append(dialog)
  dialog.showModal()
  dialog.querySelector<HTMLElement>('.navidad-seguir')?.focus()
}
