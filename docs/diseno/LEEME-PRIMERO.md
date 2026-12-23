# Alejandría: traspaso para la sesión que construye la app
Escrito el 23 de diciembre de 2026 por el Claude que diseñó la app con Gonzalo. Resume lo conversado con él; tú no puedes abrir ese chat. Lo que va entre comillas son palabras suyas (varias vienen de una llamada transcrita). Lo demás es resumen o propuesta, y se dice cuál.

## 1. Qué es
Alejandría es un nombre provisional. Es una app personal, tipo MOOC, para que Gonzalo aprenda estadística, muestreo, evaluación de impacto, regresión y la matemática que los sostiene. Es sobre todo de consulta: entra por capítulo o busca un concepto, y los ejercicios quedan al lado. No hay código de la app todavía: hay plan, propuesta, maqueta navegable y 25 investigaciones.

## 2. Para quién
Politólogo peruano que dirige encuestas y diseña muestras. Maneja R, inferencia aplicada y regresión. Le falta la teoría de abajo: esperanza, varianza, probabilidad condicional, Bayes, covarianza. No se conoce su nivel en matrices y derivadas. En Lohr (Sampling: Design and Analysis) entendió bien el capítulo 1 y se perdió en el 2, cuando empezó la notación. Ha usado muestreo bietápico en aulas, Rao-Scott y el método del cubo sin conocer su teoría. Le interesan la evaluación de impacto y una maestría en estadística o economía.

## 3. Lo que él dijo y decidió
- **Consulta primero:** "la aplicación quiero que sea de consulta y para hacer ejercicios, pero sobre todo de consulta, o sea, que yo pueda ver capítulo por capítulo".
- **Que no aburra:** quiere un curso "que no sea burdo y aburrido, sino algo interesante".
- **Recursos:** usar "modelos 3D, gráficos, animaciones, conceptos complejos".
- **Elegancia:** "cuando algo se ve estético, cuando algo se ve elegante, cuando algo se ve presentable, me motiva más a estudiarlo". De la maqueta dijo que le gusta muchísimo.
- **Privado:** "un repo absolutamente privado que nos sirva para nosotros y para mi aprendizaje".
- **Principios, teoremas y conceptos de los libros sí entran.** Acordamos explicarlos de nuevo, con figuras propias y la referencia a dónde leerlos. No se copian redacción, figuras ni ejercicios de los libros.
- **Empieza por la media de la muestra** (21 dic).
- **Temario de 20 capítulos** (23 dic): "Sí, los 20 capítulos". El número es el orden.
- **La teoría va de frente** (23 dic). Es su corrección más importante:
  - "esta suer bien en la apete esperimental pero si de erdad quiero entender a Lohr por ejemplo esto solo no me va a servir"
  - "y no tener miendo de intorducir teoria ocmo tal, con formualas que se entiedan"
- **Construirla ya** (23 dic): pidió una sesión en la nube "que pueda crear el repo en la nube" y armar "tod esto y mas como un app como el resto de mis apps".

## 4. Lo que no ha respondido
Usa la sugerencia, deja fácil cambiarla y dile en una línea cuál tomaste.

| Pendiente | Sugerencia |
|---|---|
| Si el formato de la teoría le sirve | Seguir el de la maqueta: Ficha > Ver la teoría |
| Fondo de los ejercicios | Blanco, para que el amarillo marque solo lo que se mueve |
| Dónde se guarda su avance | Una carpeta suya en iCloud Drive, además del navegador |
| Alcance | Una sola app, primero Mac, en español con el término en inglés al lado |
| Fichas de sumatorias y de contar muestras en el capítulo 1 | Sumarlas: la demostración las usa (serían 13 fichas en el capítulo y 150 en total) |
| Edición de Lohr | No la supongas. Las citas siguen la 3.ª; pregúntasela |

## 5. Cómo va la teoría
Cada ficha completa lleva, a la vista y no en un desplegable:
1. Notación, símbolo por símbolo, como la usa la referencia.
2. Definiciones y supuestos.
3. Enunciado del teorema.
4. Demostración completa, con la regla que justifica cada paso y enlace a la ficha que la explica.
5. La misma cuenta hecha a mano con una población de cuatro casas.
6. Un ejemplo resuelto y problemas graduados, sin figura; el último pide demostrar algo.
7. Qué leer después en el libro y qué debería poder explicar sin mirar.

La fórmula no se quita para que se entienda: se explica cada símbolo y cada paso junto a ella. La figura interactiva acompaña a la teoría, no la reemplaza. La pestaña "Teoría (propuesta)" del plan dice qué demostraciones van completas en cada capítulo.

## 6. "Como el resto de mis apps"
Sus apps son FlowTracker (finanzas), ArtTracker (gestión de proyectos, antes Rumbo) y Prosecnur (análisis de encuestas). Según las notas que tengo: FlowTracker es React y Vite, con web instalada, Electron y un servidor en Cloudflare; ArtTracker es React para macOS; Prosecnur es R con React y Electron. **No pude abrir sus repositorios**, así que confírmalo leyéndolos.

- Pide acceso a ArtTracker y FlowTracker, léelos sin modificarlos y toma de ahí estructura, comandos, forma de instalar, pruebas y guía de diseño.
- El informe 25 recomienda otra cosa: sin Electron y con un programa local. Se escribió antes de que él pidiera que fuera como sus otras apps. Compara ambos caminos, prefiere el que él ya sabe usar y explícale en dos líneas qué elegiste.
- Conserva del informe 25 lo que no depende del empaque: avance como eventos que solo crecen, contenido separado del código, cálculos comprobados con R y Ciudad congelada en un archivo.
- La app no puede quedar abierta al público en internet.
- Tiene que poder abrirla sin una sesión de Claude encendida y sin pasos técnicos diarios.

## 7. Reglas de diseño y redacción
- Cartel gráfico tipo Cassandre: planos lisos, diagonales, pocos colores, sin dorado.
- Amarillo solo donde algo se puede mover.
- Botones planos. Nada de listas con casillas ni botones con aspecto de enlace.
- El efecto vidrio es solo de FlowTracker; aquí no va.
- Sin emojis. Redacción natural, sin frases de folleto.
- La maqueta manda en lo visual; su "Guía visual" trae colores, letras y componentes.

## 8. Reglas de trabajo
- **Autoría:** el autor es Gonzalo. Ya lo corrigió una vez: "te pones como autor, eso no es lo correcto, el autor soy yo". Commits y pull requests a su nombre, sin Claude como autor ni coautor y sin pie de "Generated by".
- **Avisos:** en trabajos largos quiere uno al terminar cada paso.
- **Números:** ninguno aparece en una ficha sin un cálculo que lo respalde.
- **Licencias:** revisa la de cada material en su página. Según el plan, OpenStax prohíbe el uso en IA generativa. No subas al repo archivos de libros ni su avance.
- **Honestidad:** di qué no probaste. La maqueta nunca se vio en un navegador real y la demostración no se comparó con la sección 2.9 de Lohr.

## 9. Qué leer y en qué orden
1. Este archivo.
2. Propuesta: https://claude.ai/artifact/NM59FN8WfrYzfherc8mEuP (Doc, 8 pestañas). Reúne los 25 informes.
3. Plan: https://claude.ai/artifact/KQkchvD1eH2m86H9yvfudg (Doc). Manda en temario y contenido. Lee también "Fichas y conexiones" y "Teoría (propuesta)".
4. Maqueta: https://claude.ai/artifact/4jGHNpc3S16cAabh7Q7Z87. Manda en lo visual. Aquí tienes copia en `maqueta/maqueta-con-teoria.html` y la fuente de la teoría en `teoria/`.
5. Su nivel, a partir del libro de R que escribió: https://claude.ai/artifact/5rHiVNhEV5rBf79euToqbm
6. `informes/`: abre el del tema que estés construyendo, no los 25 de una vez.
7. Contexto, solo si hace falta: carrera y maestría https://claude.ai/artifact/GLsoyNNPffA9ML7ZFdhpfU y programas de muestreo https://claude.ai/artifact/HJLCGo5DkjYB9AAAZ8EPuL

Si dos fuentes se contradicen: primero lo que él diga en tu sesión, luego este archivo, el plan, la propuesta y al final los informes.

## 10. Trampas conocidas
- Los informes y `contexto.md` son anteriores al temario de 20. Cuando digan 15 capítulos o usen números viejos, vale `sintesis/temario.txt`.
- La Ciudad que vale es `sintesis/ciudad.json` (900 hogares, 36 manzanas, 4 distritos, con un control de cuánto se parecen los vecinos). El informe 25 sugería otra.
- Las rutas que empiezan con `/mnt/project-files/` no existen en tu entorno: busca el mismo nombre en este paquete.
- Donde un informe diga "una ficha por sesión", manda su pedido más reciente de armar la app completa.
- `informes/13-datos/mesas_peru_2021.csv.gz` no viaja en el paquete por ser un comprimido. Sí van las mesas de Jesús María.

## 11. Orden de construcción sugerido
1. Repo privado, base de la app, reglas en `CLAUDE.md` y este paquete copiado en `docs/diseno/`.
2. La ficha de error estándar completa: teoría, figura, ejercicios y avance guardado. Prueba en navegador real.
3. El resto del capítulo 1, el índice y el buscador.
4. La estructura de los 20 capítulos, con lo que aún no esté escrito marcado como tal.
5. Capítulo por capítulo, en orden, con su teoría completa y sus cálculos comprobados.
6. Lo que falte de la propuesta (repaso, laboratorio, iPad) y mejoras nuevas que tengan sentido para él.
