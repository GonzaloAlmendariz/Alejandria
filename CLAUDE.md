# Alejandría

App personal de Gonzalo para aprender estadística, muestreo y evaluación de impacto. El encargo, las decisiones y los informes están en `docs/diseno/`; empieza por `docs/diseno/LEEME-PRIMERO.md`. Si algo de aquí choca con lo que pida Gonzalo, manda lo que pida.

## Reglas que no se negocian
- **Autoría.** Commits y pull requests a nombre de Gonzalo, sin Claude como autor ni coautor.
- **La app no se publica en internet.** El repo es público; la app corre en su computadora. Nada de Pages ni de servidores abiertos.
- **No se suben** libros, su avance, ni bases que no se puedan redistribuir (Latinobarómetro).
- **Nada copiado de los libros:** ni texto, ni figuras, ni ejercicios. Todo se explica de nuevo y con datos inventados que se declaran como tales. OpenStax no permite usar su contenido con IA generativa.
- **Todo número se comprueba** con `npm run cuentas`. Una ficha sin comprobar o incompleta lleva `borrador: true` y `falta:`; la app lo muestra.
- **El avance solo crece.** Nunca se borra ni se reescribe un evento. Lo que se corrige se anula con otro evento.
- ArtTracker y FlowTracker son solo de lectura desde aquí.

## Escritura
- Antes de escribir o corregir un texto que lee una persona, carga el skill `criterio-redaccion` si está disponible. Donde difiera de estas reglas, valen estas.
- Español, tono natural, frases cortas. Primero lo que el lector gana con saberlo, luego el detalle.
- Decimales con punto. Comillas dobles rectas. Sin emojis, sin punto medio, sin raya.
- La matemática va entre `$`. Cada símbolo se explica en Notación o donde aparece por primera vez.
- Una ficha completa (C) lleva notación, supuestos, teorema, demostración por pasos con su regla y su cuenta en las cuatro casas, ejemplo, al menos cuatro problemas, cuándo no vale y la vuelta a Lohr. Una breve (B) lleva la idea, dos problemas y cuándo no vale.
- Cada respuesta equivocada previsible recibe una explicación de qué pasó, no un "incorrecto".

## Diseño
- Blanco es la población, negro la muestra, azul lo estimado, rojo hondo el valor real. El amarillo va solo detrás de lo que se mueve. Los ejercicios van en blanco con línea negra arriba.
- Los colores salen de `src/estilos/variables.css`. Sin degradados, vidrio, brillos ni franjas laterales.
- Contraste AA de día y de noche. Todo se puede usar con teclado y respeta "reducir movimiento".
- Las figuras acompañan a la teoría, no la reemplazan. Cada una dice en una frase qué está pasando.

## Anotaciones
Quien lee no conoce la notación matemática. Cada sección de una ficha con una fórmula o un cálculo lleva notas a mano con flechas. Las reglas están en `contenido/diseno.md` (en la app, `#/diseno`), los términos en `docs/investigacion/glosario.md`, cómo escribirlas en `docs/formato.md`, y el modelo es `contenido/fichas/varianzas.md`.

## Dónde está cada cosa
- `contenido/temario.txt`: las fichas, su capítulo, su clase y qué necesitan. Única fuente del título y del orden.
- `contenido/fichas/<id>.md`, `contenido/capitulos/NN.md`, `contenido/guias/<id>.md`, `contenido/historias/<id>.md`, `contenido/laboratorio/<id>.md`. El formato está en `docs/formato.md`.
- `contenido/lohr.yml`: todas las citas. Gonzalo no recuerda qué edición tiene, así que se cita la 3.ª. Para otra, se cambia solo ese archivo.
- `src/estilos/app.css` dice cómo se ve cada pieza común y `src/estilos/maqueta.css`, dónde va: borde común, tres zonas y cortes por ancho. Lo de una sola pantalla va en su archivo (`ficha.css`, `portada.css`, `repaso.css`), que se carga después. El orden está en `src/main.tsx`. `src/pantallas/reparto.ts` decide qué sube junto a una figura alta.
- `src/pantallas/`: un archivo por pantalla.
- Reglas comunes, explicadas en `contenido/diseno.md`. `src/comun/tiempos.ts` tiene los cuatro tiempos del movimiento, `src/comun/Aviso.tsx` lo vacío, la espera y el error, y `src/comun/Sugerencia.tsx` toda sugerencia. No se hacen otras por pantalla.
- `src/figuras/capNN.ts`: las figuras de cada capítulo, con las piezas de `kit.ts`; las de las historias, en `historias.ts`. `src/figuras/recorridos/` tiene las figuras por pasos, con `recorrido.ts`; sus cuentas están en `verificacion/recorridos.py`.
- `src/laboratorio/`: las dinámicas. `cuentas.ts` tiene las simulaciones sin pantalla, `banco.ts` la figura común y `juegos.ts` cada dinámica. El valor real no se dibuja antes de la apuesta.
- `electron/ipad.cjs`: el acceso desde el iPad por Tailscale. Escucha solo en 127.0.0.1 y atiende solo a la cuenta dueña; nunca se usa Funnel. `scripts/sw.js` guarda la app para abrirla sin internet.
- `src/guias/`: las guías que se llenan con datos propios. Un modelo sin pantalla por guía, que rehace `verificacion/guias_datos.py`, y `src/pantallas/PanelGuia.tsx` los dibuja.
- `src/comun/cuentas.ts`: las calculadoras. `codigoR.ts` pone sus números y los nombres de la base en el código de R, `cercanos.ts` los valores vecinos, `frases.ts` la frase con números que se mueven y `propios.ts` lo escrito en la visita.
- `src/avance/` y `electron/avance.cjs`: el avance. `src/buscador/`: la búsqueda.
- `verificacion/capNN.py`: rehace con fracciones los teoremas, ejemplos y respuestas de cada capítulo. `guias.py`, `historias.py` y `laboratorio.py` hacen lo mismo con lo demás. `calculadoras.py` rehace las calculadoras por otro camino y la usa `pruebas/calculadoras.test.ts`: una calculadora nueva lleva su caso ahí.

## Antes de dar algo por hecho
```
npm test                # formato, estilo, avance, buscador, contraste
npm run cuentas         # Python 3, sin paquetes
npm run qa:navegador    # Chromium: toca todo, en escritorio y teléfono, de día y de noche
npm run qa:flechas      # que ninguna flecha pase por encima de un texto, en Mac, iPad y teléfono (unos 6 minutos)
npm run qa:respuestas   # números escritos de varias formas, notas, repaso y apuestas que se conservan
npm run qa:avance       # que el avance vuelva después de borrar el navegador
npm run qa:escritorio   # lo mismo en la ventana de Electron
npm run qa:ipad         # Mac y iPad simulados a la vez: sin internet, cortes y unión del avance
```
Las seis de `qa:` necesitan Playwright instalado aparte. Di siempre qué probaste y qué no.
