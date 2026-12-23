# 21. Dirección visual

22 de diciembre de 2026. La maqueta gusta mucho y la idea de fondo es buena: planos lisos, cinco colores, una letra de libro y figuras que mandan. Este informe la afina. No cambia los cinco colores ni las dos familias de letra.

Tres piezas acompañan al informe, en `informes/21-anexos/`:

- `variables.css`: las variables de diseño, en claro, oscuro y teléfono. `comprobar.py` mide sus contrastes.
- `portadas/`: 15 portadas de capítulo en SVG, dibujadas para este informe, con el código que las genera (`portadas.mjs`) y una hoja que las reúne (`portadas-hoja.png`).
- `muestra-del-sistema.png`: el antes y el después de la línea del valor real y de las fórmulas, más botones, escala y apertura de capítulo.

## 1. Lo que cambiaría, por impacto

**1. Que el amarillo vuelva a ser escaso.** Esfuerzo bajo.
- Cambio: en el capítulo 1, la prueba de entrada y el ejercicio final pasan a papel, con filete de tinta arriba. Solo las figuras donde se arrastra o se simula van en amarillo. A todo el ancho van dos por capítulo (aquí, Mueve las casas y La Ciudad); las demás van en una lámina de 1216 px, no de borde a borde.
- Por qué: hoy el amarillo ocupa alrededor del 60 % del alto del capítulo 1 y dos tercios del laboratorio. Si casi todo es amarillo, ya no señala nada. Y a la vez hay cosas que se mueven fuera de él: la regla y la fórmula de la ficha de error estándar, y los números de la matriz.
- Regla nueva, más fácil de cumplir: **fondo amarillo es el escenario de una figura; tirador amarillo con borde de tinta es algo que se mueve, esté donde esté.** Sobre el escenario, el tirador es blanco.

**2. Una portada propia para cada capítulo.** Esfuerzo medio; el dibujo ya está hecho.
- Cambio: las 15 portadas del anexo reemplazan a las cuatro láminas. Van en la apertura del capítulo, en el temario y en «Seguir leyendo».
- Por qué: hoy la misma campana azul aparece en los tres sitios, y los seis capítulos de Matemática comparten una sola lámina. Cada portada nueva dibuja la idea del capítulo, así que también sirve para recordarla. La del capítulo 1 es la media como punto de equilibrio, la misma imagen que Gonzalo usa bien en su libro de R.

**3. Un color, un significado: separar tres paletas que hoy se pisan.** Esfuerzo bajo.
- Cambio: tres grupos de variables que no se mezclan en una misma vista: datos (población, muestra, estimación, real), ejes (primera, segunda y tercera flecha) y partes del temario. Los filetes de los títulos y las letras del índice pasan de azul a tinta.
- Por qué: hoy el azul es a la vez Estadística, la estimación, la flecha *j* y un adorno sobre los títulos. El rojo es Matemática, el valor real, la flecha *i* y el señalador.

**4. Que la línea del valor real se vea.** Esfuerzo bajo.
- Cambio: rojo más hondo dentro de las figuras (`#b02a19`), halo blanco de 3 a 4 px a cada lado y un rótulo rojo con «Real: 21.6».
- Por qué: es la línea más importante del capítulo 1 y cruza las barras azules con un contraste de 1.74 a 1. Contra el amarillo tiene 2.86, por debajo del 3 que pide la norma. Con el cambio queda en 6.58 contra el halo y 3.84 contra el amarillo.

**5. Fórmulas compuestas de verdad y del tamaño del texto.** Esfuerzo medio.
- Cambio: todo símbolo pasa por KaTeX, también en el índice y los botones. En línea va a tamaño 1.00; destacada, a 1.21.
- Por qué: la ficha escribe `√( … )` con una raíz suelta y paréntesis. Además, Newsreader no trae griego ni raíz, así que ρ, π, λ, ∇ y ∫ salen hoy en otra letra.
- Las partes que se tocan quedan como tres botones debajo de la fórmula, con nombre: «Lo que falta por entrevistar», «Cuánto varían», «A cuántos entrevistas». Al tocar uno se enciende su parte en la fórmula y en la figura.

**6. Distinguir el botón principal del elegido.** Esfuerzo bajo.
- Cambio: el elegido va en blanco, con borde de tinta de 2 px y una base de 7 px. El secundario gana un borde visible.
- Por qué: hoy ambos son un bloque negro. En «Lanza las redes», «95 %», «100» y «Lanzar otras cien» se ven iguales, aunque dos son un estado y el otro una acción. El secundario casi no se separa del papel (1.14 a 1): con sol en la pantalla queda como texto suelto, justo el botón con aspecto de enlace que Gonzalo no quiere.

**7. Una sola jerarquía de títulos.** Esfuerzo bajo.
- Cambio: cada sección tiene un título; la figura lleva número y leyenda, por ejemplo «**Figura 1.3** Seis muestras, seis cuadrados», en letra de interfaz de 16 px.
- Por qué: cada idea se titula hoy dos veces y al mismo tamaño («Por qué se divide entre n − 1» y luego «Seis muestras, seis cuadrados»). Numerar las figuras también permite citarlas desde el índice, el tutor y los ejercicios.

**8. Ocho tamaños de letra y ocho espacios.** Esfuerzo bajo si se hace al empezar, alto si se deja para después.
- Cambio: letra de 14, 16, 20, 28, 40, 56, 80 y 112 px; espacio de 4, 8, 16, 24, 32, 48, 64 y 96 px.
- Por qué: el código de la maqueta usa 20 tamaños de letra y unas 40 medidas de espacio, aunque su guía declara seis. A simple vista no molesta en una maqueta; con 15 capítulos se nota.

**9. Movimiento con motivo.** Esfuerzo bajo.
- Cambio: el velero y los reflejos se mueven una vez al entrar, menos de cinco segundos, y se quedan quietos. El movimiento largo se reserva para explicar un cambio en una figura.
- Por qué: hoy se repiten sin fin al lado del buscador, y la norma pide poder pausar lo que se mueve solo por más de cinco segundos.

**10. Modo oscuro con menos luz.** Esfuerzo bajo.
- Cambio: el amarillo baja a `#dba72f` y no va de borde a borde. Los trazos azules sobre fondo oscuro usan `#86aef0`.
- Por qué: un plano amarillo de pantalla completa deslumbra de noche, y el filete azul actual queda en 2.79 a 1.

## 2. Crítica pantalla por pantalla

Medí el código y revisé las pantallas a 1440 px con un renderizador que no es un navegador. Donde digo «alrededor de», el renderizador apila algunos botones y estira un poco el alto.

| Pantalla | Lo que conviene conservar | Lo que conviene ajustar |
|---|---|---|
| **Portada** | El faro con sus cuatro cuerpos como mapa del temario; el buscador primero; la lámpara amarilla, que es el laboratorio, o sea, donde se mueven cosas. | El rótulo destaca «El cilindro» y achica «Evaluación de impacto»: invertirlos. «La roca» y «Matemática» caen sobre la cuadrícula del mar; subirlas 16 px o cortar la cuadrícula detrás. El texto sobre los dos haces superpuestos queda en 4.18 a 1: poner los rótulos fuera del haz. Los haces abren en ángulos sueltos (de 8 a 20 grados): llevarlos a 7.5 y 15. |
| **Temario** | Cuatro columnas, una por parte. | Portada propia en cada capítulo. Las láminas de Muestreo e Impacto usan amarillo sin que nada se mueva: pasarlo a blanco y rojo. |
| **Por dónde ir** | El orden en bloques con el color de cada parte. | El 3 aparece dos veces como si fueran dos capítulos. Escribir «3, primera mitad» y «3, segunda mitad». |
| **Capítulo 1** | El ritmo de texto corto, figura, texto corto; las notas al margen. | Puntos 1, 4, 6 y 7. La nota arranca siempre arriba: ponerla a la altura del párrafo que comenta. |
| **Capítulo 5** | Color compartido entre flecha y columna, siempre sobre bloque lleno. Es lo mejor resuelto de la maqueta. | La flecha roja queda en 2.86 a 1 sobre el amarillo: usar el rojo de figura. |
| **Ficha: error estándar** | Ciudad y montaña en la misma columna; el número grande. | La regla y la fórmula se mueven y están fuera del amarillo: tirador amarillo. Fórmula real (punto 5). Seis bloques del mismo peso abajo: dejar «Cuándo vale» y «En tus encuestas» en 20 px y los otros cuatro en 16 px. |
| **Ficha: matriz en 3D** | Una sola luz, aristas de tinta, cubo de partida punteado. | La tercera flecha comparte el negro con las aristas del cubo: engrosarla de 9 a 12 px. |
| **Índice** | Definición a la vista, término en inglés y símbolo; líneas finas. | Letras iniciales en tinta. Símbolos con KaTeX. El botón que solo tienen algunos términos corta la lectura: pasarlo a la última columna, junto al capítulo. |
| **Laboratorio** | Las tres montañas en la misma escala, con la activa llena y las otras en contorno. Muy buena figura. | Pregunta y explicación en papel; amarillo solo desde la figura. Rótulo rojo en la línea del valor real. |
| **Guía visual** | Que exista y se pueda copiar. | Actualizarla con estas variables. Dice «hasta 62 caracteres por línea», pero la columna da unos 69: la unidad `ch` mide el ancho del cero, no el de una letra promedio. |

Polígonos del haz del faro, para copiar en la función `faro()`, con el vértice en (452, 158):

```
izquierda, 15°    -20,31.5   -20,284.5
izquierda, 7.5°   -20,95.9   -20,220.1
derecha, 15°      780,70.1   780,245.9
derecha, 7.5°     780,114.8  780,201.2
```

## 3. Hallazgos y evidencia

### Cartel moderno
- **Módulo y ángulos repetidos.** El análisis de Kimberly Elam muestra que *L'Intransigeant* (1925) se arma sobre 6 × 8 módulos en un rectángulo de razón √2, con ángulos que avanzan de 15 en 15 grados; en *Wagon-Bar* (1932) el diámetro de la rueda mide el tramo de riel ([Geometry of Design, extracto](https://openlab.citytech.cuny.edu/etioarch1112fa20/files/2020/11/Reference-Elam.Geometry-of-Design.pdf)). De ahí tomo el método, no las imágenes: lienzo √2, módulo de 100 px y giros de 15 grados.
- **Pocos medios.** El catálogo del MoMA de 1936 dice que algunos de sus carteles usan cinco o seis colores y otros solo dos ([MoMA](https://www.moma.org/documents/moma_catalogue_1805_300190172.pdf)).
- **Función antes que lucimiento.** Cassandre definía al cartelista como un operador que no emite el mensaje, solo lo transmite ([ADC Hall of Fame](https://creativehalloffame.org/inductees/a-m-cassandre/)). Es un buen filtro para una portada: si no dice la idea del capítulo, sobra.
- **Letra como parte de la imagen.** El texto entraba en la estructura modular ([Universalis](https://www.universalis.fr/encyclopedie/adolphe-jean-marie-mouron-dit-cassandre/2-vers-le-graphisme-pur/)). Inferencia mía: basta con alinear el título al módulo de la portada, sin copiar sus letras.
- **Derechos.** El MoMA muestra hoy *L'Intransigeant* con la línea «Copyright © 2026 Mouron AM.Cassandre» ([ficha](https://www.moma.org/collection/works/218730)). No conviene usar sus carteles ni calcarlos.

### Libros matemáticos y científicos
- **Color como etiqueta, a favor.** Tufte elogia el Euclides de Byrne (1847): el color sustituye a las letras y une texto y figura. Los primarios con negro dan la máxima distinción, y el negro se evita en planos grandes ([Envisioning Information, cap. 5](https://www.gwern.net/doc/design/typography/rubrication/1990-tufte-envisioninginformation-ch5-byrneseuclid.pdf)).
- **Color como etiqueta, en contra.** El mismo libro fue criticado por exceso: Cajori atribuyó su fracaso al uso excesivo del color, y los autores del artículo lo recomiendan solo como complemento de figuras rotuladas ([MAA](https://old.maa.org/press/periodicals/convergence/oliver-byrne-the-matisse-of-mathematics-byrnes-euclid-geometry-understood-via-color-coded-diagrams)). Por eso propongo color más rótulo, nunca color solo, y encender una parte de la fórmula a la vez.
- **Letra matemática emparentada con la del texto.** En la serie Times para matemática, la griega se dibujó con una altura de x compatible con la redonda, para que fórmula y texto se fundan ([Rhatigan, tesis](https://issuu.com/typefacedesign/docs/danielrhatigan_dissertation_three_t)). Knuth comparó doce estilos de una misma revista, prefirió un tomo de 1922 y anotó una época con buena matemática y texto apretado ([Mathematical Typography](https://websites.umich.edu/millerpd/docs/501_Winter13/Knuth79.pdf)). Las dos cosas se juzgan juntas.
- **Notas al margen.** Se leen sin perder el sitio, pero en el teléfono necesitan otra salida ([Gwern](https://www.gwern.net/Sidenotes)). La maqueta ya lo hace bien: ahí caen debajo del texto.

### Letra para leer y para calcular
- **KaTeX agranda de fábrica.** Dibuja la fórmula 1.21 veces más grande que el texto, y su documentación indica cómo cambiarlo ([KaTeX](https://katex.org/docs/font)). Medí las dos letras: la altura de la x es 0.431 en KaTeX y 0.429 en Newsreader a 20 px; el grosor del asta, 0.081 y 0.073. A tamaño 1.00 casi calzan. A 1.21 la fórmula queda 22 % más alta y 34 % más gruesa que la frase que la rodea.
- **Tamaño.** En un estudio con 104 personas y seguimiento ocular, la lectura y la comprensión mejoraron hasta los 18 puntos; el interlineado influyó menos ([resumen de Make It Big](https://editingresearch.byu.edu/?p=10398)). Newsreader tiene la x baja, así que propongo 20 px en vez de 19. Es un paso intermedio: 18 puntos equivalen a 24 px, que en esta columna daría unos 58 caracteres por línea.
- **Largo de línea.** La evidencia es floja. Dyson revisó los estudios y no encuentra un óptimo ([2004](https://gwern.net/doc/design/typography/2004-dyson.pdf)): un estudio dio mejor comprensión con 55 caracteres que con 100, y otro no halló diferencias entre 45 y 132. Su [revisión posterior](https://gwern.net/doc/www/designregression.com/93bc5b0233a7327bb2439370965e6dcf2b9cfbfe.html) tampoco recomienda líneas largas sin reservas. Dejo la columna en 592 px, unos 66 caracteres reales, por costumbre editorial y porque calza con seis columnas. No porque esté demostrado.
- **Reglas en español.** Variables en cursiva; cifras y operadores de varias letras en redonda; máx, mín y lím con tilde; punto centrado antes que cruz para multiplicar; la barra de la raíz ya agrupa y no lleva paréntesis ([Bezos, Ortotipografía y notaciones matemáticas](http://www.texnia.com/archive/ortomatem.pdf)). La maqueta incumple las dos últimas en la fórmula del error estándar.
- **Decimales.** La RAE recomienda el punto para avanzar hacia la unificación, aunque ubica al Perú entre los países que usan coma ([RAE](https://www.rae.es/ortografía/los-números-decimales-y-el-separador-decimal)). La maqueta usa punto, igual que R. Lo mantendría.

### Color con pocos tonos
- La norma pide 3 a 1 para las partes de un gráfico que hacen falta para entenderlo y para los estados de un control; perdona los cruces menores ([WCAG 1.4.11](https://w3.org/WAI/WCAG22/Understanding/non-text-contrast)). También aclara que un botón con texto no está obligado a tener borde. El borde del secundario lo propongo por gusto y por legibilidad, no por norma.
- Simulé tres tipos de daltonismo. Muestra, estimación y valor real siguen distinguiéndose en los tres. El par más débil es tinta y azul con visión tritán, así que muestra y estimación deben diferenciarse también por forma: columnas o casas para una, puntos o barras para la otra.

### Productos de estudio
- **Seeing Theory** (Brown y RISD) sumó a una diseñadora al equipo, y su autor sostiene que la estética es parte importante de aprender ([Brown Daily Herald](https://www.browndailyherald.com/article/2018/02/brown-risd-grads-craft-online-statistics-resource)). Es opinión de su autor, no una medición, y coincide con lo que Gonzalo dice de sí mismo.
- **Brilliant** trabajó con ustwo el equilibrio entre dibujo, interfaz y movimiento, con el encargo de no distraer ([ustwo](https://ustwo.com/work/brilliant)). También usa mascotas y animaciones de racha ([Rive](https://rive.app/blog/how-brilliant-org-motivates-learners-with-rive-animations)); eso no lo traería a Alejandría.
- **Distill** define anchos fijos con nombre: cuerpo, medio, página, pantalla y margen ([guía](https://distill.pub/guide)). Lo adopto con cuatro.
- Su [revisión sobre artículos interactivos](https://distill.pub/2020/communicating-with-interactive-articles/) advierte que hay poca evaluación empírica y que se discute si la animación explica mejor que una buena figura fija. De ahí la regla de que toda figura diga algo antes de que la toquen.

### Movimiento
- Una respuesta simple pide unos 100 ms y un cambio grande de pantalla, 200 a 300; por encima de 400 suele sobrar ([Nielsen Norman](https://nngroup.com/articles/animation-duration)).
- Con gráficos de datos es distinto: Heer y Robertson recomiendan cerca de un segundo por etapa. En su experimento, con 24 personas, animar ayudó a seguir los objetos frente al cambio brusco ([Animated Transitions](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf)). Las dos fuentes no se contradicen: una habla de interfaz y la otra de entender un cambio.
- Lo que arranca solo, dura más de cinco segundos y acompaña a otro contenido debe poder pausarse ([WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide)).

## 4. El sistema, listo para usar

### Variables

```css
/* Alejandría · variables de diseño v2. Afina la maqueta; conserva sus cinco colores. */
:root{
  color-scheme:light;
  /* 1. Pigmentos: nadie los usa directo en un componente */
  --p-papel:#ffffff; --p-tinta:#15171b; --p-azul:#1d4a94; --p-azul-hondo:#123062;
  --p-azul-claro:#9fb2d3; --p-rojo:#cf3a26; --p-rojo-figura:#b02a19; --p-amarillo:#f3be3e;

  /* 2. Superficies y texto */
  --papel:#ffffff; --papel-2:#e9ecee; --tinta:#15171b; --tinta-2:#545a63;
  --linea:#cfd3d8;            /* solo separa, nunca delimita un control */
  --linea-control:#7d8590;    /* borde de botón y campo: 3:1 o más */
  --azul-texto:#1d4a94; --rojo-texto:#b02a19;   /* letras y trazos sobre papel */

  /* 3. Escena: el sitio donde algo se mueve */
  --escena:#f3be3e; --escena-tinta:#15171b; --escena-boton:#ffffff;

  /* 4. Datos: significan lo mismo en toda figura de estadística, muestreo e impacto */
  --dato-poblacion:#ffffff;   /* siempre con filete de tinta */
  --dato-muestra:#15171b;
  --dato-estimacion:#1d4a94;
  --dato-real:#b02a19;        /* siempre con halo blanco y rótulo */
  --dato-halo:#ffffff;

  /* 5. Ejes: solo en álgebra y cálculo */
  --eje-1:#b02a19; --eje-2:#1d4a94; --eje-3:#15171b;

  /* 6. Partes del temario: solo en portadas y láminas */
  --parte-estadistica:#1d4a94; --parte-muestreo:#15171b;
  --parte-impacto:#123062; --parte-matematica:#cf3a26;

  /* Letra */
  --lectura:'Newsreader',Georgia,'Times New Roman',serif;
  --interfaz:'Schibsted Grotesk',system-ui,-apple-system,'Segoe UI',sans-serif;
  --codigo:ui-monospace,Menlo,Consolas,monospace;
  /* tamaño/interlínea; cada dos pasos se duplica (razón √2 desde 20) */
  --t-nota:400 14px/20px var(--interfaz);
  --t-control:500 16px/24px var(--interfaz);
  --t-lectura:400 20px/32px var(--lectura);
  --t-entrada:400 28px/36px var(--lectura);
  --t-h3:500 28px/32px var(--lectura);
  --t-h2:500 40px/44px var(--lectura);
  --t-h1:500 56px/56px var(--lectura);
  --t-dato:500 80px/80px var(--lectura);
  --t-cartel:500 112px/104px var(--lectura);
  --columna:592px;            /* unos 66 caracteres reales */

  /* Espacio: ocho pasos sobre base 8 */
  --e-1:4px; --e-2:8px; --e-3:16px; --e-4:24px; --e-5:32px; --e-6:48px; --e-7:64px; --e-8:96px;
  /* Retícula: 12 columnas de 72 con calle de 32 = 1216 */
  --ancho:1216px; --calle:32px; --margen-lateral:max(20px,5vw);
  --radio:3px; --filete:2px; --toque:48px;

  /* Movimiento */
  --m-pulsar:120ms; --m-estado:240ms; --m-figura:1000ms; --m-portada:640ms;
  --curva-entra:cubic-bezier(.2,.7,.2,1);      /* algo que llega */
  --curva-cambia:cubic-bezier(.45,0,.2,1);     /* algo que ya estaba y cambia */
}
:root[data-theme=dark]{
  color-scheme:dark;
  --papel:#14161a; --papel-2:#2a2f37; --tinta:#f2f1ed; --tinta-2:#a9afb8;
  --linea:#3a4049; --linea-control:#7a828e;
  --azul-texto:#86aef0; --rojo-texto:#ff8f7a;
  --escena:#dba72f; --dato-real:#a62616; --eje-1:#a62616; /* la escena baja de luz; el rojo la acompaña */
  --parte-estadistica:#2a5cae; --parte-muestreo:#262b33; --parte-impacto:#1a3a75; --parte-matematica:#d03f2a;
}
@media (max-width:640px){:root{
  --t-lectura:400 19px/30px var(--lectura); --t-entrada:400 23px/32px var(--lectura);
  --t-h3:500 24px/28px var(--lectura); --t-h2:500 32px/36px var(--lectura);
  --t-h1:500 40px/42px var(--lectura); --t-dato:500 64px/64px var(--lectura); --t-cartel:500 64px/62px var(--lectura);
}}
@media (prefers-reduced-motion:reduce){:root{--m-pulsar:0ms;--m-estado:0ms;--m-figura:0ms;--m-portada:0ms}}
```

### Contraste comprobado

Calculado con la fórmula de la norma sobre el archivo de arriba. Todos los pares llegan a su mínimo.

| Par | Mínimo | Claro | Oscuro |
|---|---|---|---|
| tinta sobre papel | 7 | 17.94 | 16.03 |
| tinta sobre papel-2 | 7 | 15.12 | 11.91 |
| tinta-2 sobre papel | 4.5 | 6.95 | 8.20 |
| tinta-2 sobre papel-2 | 4.5 | 5.86 | 6.10 |
| azul-texto sobre papel | 4.5 | 8.54 | 8.04 |
| rojo-texto sobre papel | 4.5 | 6.58 | 8.16 |
| linea-control sobre papel | 3 | 3.73 | 4.67 |
| escena-tinta sobre escena | 7 | 10.46 | 8.19 |
| dato-muestra sobre escena | 3 | 10.46 | 8.19 |
| dato-estimacion sobre escena | 3 | 4.98 | 3.90 |
| dato-real sobre escena | 3 | 3.84 | 3.29 |
| dato-halo sobre dato-estimacion | 3 | 8.54 | 8.54 |
| dato-halo sobre dato-real | 3 | 6.58 | 7.22 |
| dato-poblacion sobre dato-muestra | 3 | 17.94 | 17.94 |
| eje-1 sobre escena | 3 | 3.84 | 3.29 |
| eje-2 sobre escena | 3 | 4.98 | 3.90 |
| p-papel sobre eje-1 | 4.5 | 6.58 | 7.22 |
| p-papel sobre eje-2 | 4.5 | 8.54 | 8.54 |
| p-papel sobre parte-estadistica | 4.5 | 8.54 | 6.48 |
| p-papel sobre parte-muestreo | 4.5 | 17.94 | 14.23 |
| p-papel sobre parte-impacto | 4.5 | 12.92 | 11.02 |
| p-papel sobre parte-matematica | 4.5 | 4.90 | 4.74 |

La línea fina `--linea` queda fuera a propósito: solo separa, nunca delimita un control.

### Letra: qué va en cada tamaño

La escala parte de 20 px y cada dos pasos se duplica (razón √2, la misma del lienzo de las portadas). El 16 queda fuera de la serie: es el tamaño de los controles, porque Schibsted Grotesk a 16 px tiene la x casi tan alta como Newsreader a 20.

| Tamaño e interlínea | Letra | Uso |
|---|---|---|
| 112 / 104 | Newsreader 500 | «Alejandría» en la portada, nada más |
| 80 / 80 | Newsreader 500 | Título de portada de capítulo; número grande de una ficha |
| 56 / 56 | Newsreader 500 | Título de ficha, índice y laboratorio |
| 40 / 44 | Newsreader 500 | Sección |
| 28 / 36 | Newsreader 400 o 500 | Entrada; título menor |
| 20 / 32 | Newsreader 400 | Lectura |
| 16 / 24 | Schibsted Grotesk 500 | Botones, controles, leyendas, notas al margen |
| 14 / 20 | Schibsted Grotesk 400 | Fuentes, ejes y unidades |

- Mantener `font-optical-sizing: auto`: Newsreader cambia de dibujo según el tamaño.
- Cifras tabulares (`font-variant-numeric: tabular-nums`) en todo número que cambia mientras se mueve una regla, para que no baile.
- Guardar las dos letras dentro de la app (paquetes `@fontsource-variable/newsreader` y `@fontsource/schibsted-grotesk`). Así funciona sin conexión.

### Fórmulas

```css
.katex{font-size:1em}
.katex-display>.katex{font-size:1.21em}
```

```js
// Deja marcar partes de la fórmula y escribir tildes. No habilita ninguna otra orden HTML.
const formula = (tex, destacada = true) => katex.renderToString(tex, {
  displayMode: destacada,
  trust: c => c.command === '\\htmlData',
  strict: c => ['htmlExtension', 'unicodeTextInMathMode'].includes(c) ? 'ignore' : 'warn'
});
formula(String.raw`\sqrt{\htmlData{parte=falta}{\left(1-\frac{n}{N}\right)}\,\frac{\htmlData{parte=varian}{S^2}}{\htmlData{parte=cuantos}{n}}}`);
```

Probado con KaTeX 0.19.1: marca las tres partes y genera también la versión para lectores de pantalla. Definir una vez los operadores en español: `\operatorname{EE}`, `\operatorname{máx}`, `\operatorname{Var}`.

### Retícula

Doce columnas de 72 px con calles de 32: 1216 px en total.

| Ancho | Columnas | Para qué |
|---|---|---|
| Lectura | 1 a 6 (592 px) | Texto |
| Nota | 7 a 10 (384 px) | Nota a la altura de su párrafo |
| Lámina | 1 a 12 (1216 px) | Figura normal, sobre amarillo con 32 px de aire |
| Escenario | Borde a borde | Dos figuras por capítulo como máximo |

En el iPad vertical, la nota pasa debajo del párrafo. En el teléfono, una columna con 20 px de margen.

### Figuras

1. Filete de tinta de 2 px en la figura principal, 1 px en la cuadrícula. La población blanca siempre lleva filete: contra el amarillo solo tiene 1.71 a 1.
2. Valor real: línea roja de 4 a 5 px, halo blanco, rótulo rojo arriba. La misma en todas las figuras.
3. Color y forma juntos: el tirador es un disco, la muestra es un bloque de tinta, la estimación es punto o barra azul.
4. Rótulo junto a la cosa. Sin cuadro de leyenda aparte.
5. Toda figura abre con un estado que ya dice algo, sin que haya que tocarla.
6. Al pie: «Figura 1.3», qué muestra y qué se puede mover.
7. Una sola luz en 3D, desde arriba a la izquierda. Sin sombras proyectadas.

### Portadas de capítulo

Reglas del dibujo: lienzo de 800 × 566 (razón √2); módulo de 100 px; giros de 15 en 15 grados; fondo con el color de la parte; blanco y como mucho dos tonos más; una idea; una forma que toca o cruza el borde; nada de amarillo ni de texto dentro.

| Cap. | Idea dibujada | Qué tiene de exacto |
|---|---|---|
| 1 | Bloques sobre una viga y un punto de apoyo | El apoyo está en la media: 23 ÷ 8 = 2.875 |
| 2 | Franjas inclinadas con un bloque elegido en cada una | Cuatro estratos, una elección por estrato |
| 3 | Dos campanas y una línea de corte | El corte está a 1.645 desviaciones de la primera |
| 4 | Un camino que se bifurca; uno solo ocurre | El que no ocurrió va punteado |
| 5 | Hoja girada con sus dos flechas | Las columnas son (1, −0.268) y (0.268, 1) |
| 6 | Un listón y su sombra | La sombra es la proyección perpendicular |
| 7 | Una recta que roza una loma | Es tangente en el punto marcado |
| 8 | Puntos, recta y distancias verticales | Es la recta de mínimos cuadrados de esos siete puntos |
| 9 | Dos rieles paralelos; uno se desvía | La barra roja es el efecto |
| 10 | Una cuesta con un salto en el umbral | La pendiente es igual a ambos lados |
| 11 | Tiras que llenan un área hasta una marca | La acumulada: lo blanco es lo ya sumado |
| 12 | Curvas de nivel y una flecha hacia la cima | La flecha sigue el eje, perpendicular a las curvas |
| 13 | Cinco filas, cada una con un bloque menos | Réplicas que quitan una unidad por vez |
| 14 | Un círculo estirado en elipse | Los ejes miden 3 y 1 veces el radio |
| 15 | Tres campanas que se angostan | Igual área; cada una tiene la mitad de ancho |

En la apertura, el título va a la izquierda en seis columnas y la portada a la derecha en otras seis, pegada al borde inferior de la banda.

### Movimiento

| Momento | Duración | Qué hace |
|---|---|---|
| Pulsar un botón | 120 ms | Baja 1 px |
| Cambiar de estado o de modo | 240 ms | Cambia el relleno; el contenido entra sin deslizarse |
| Cambio dentro de una figura | 1 s por etapa | Primero se mueve el objeto, después el número y al final la frase |
| Entrar a un capítulo | 640 ms, una vez | La forma principal llega a su sitio: el apoyo sube bajo la viga. Pasa de los 400 ms a propósito, porque ocurre una sola vez |
| Portada de la app | Menos de 5 s, una vez | El haz barre 15 grados y se detiene |

Con «reducir movimiento» activado, todo salta al estado final. La figura no pierde información.

## 5. Lo que conviene descartar

- **Imitar un cartel o una letra de Cassandre.** Hay titulares de derechos, y la app ya tiene voz propia.
- **Textura de papel, grano, sombras o vidrio.** Rompen el plano liso, que es lo que le gusta.
- **Un color por capítulo.** Con 15, ninguno significaría nada. Bastan los cuatro de las partes.
- **Un tercer tipo de letra para títulos.** Newsreader ya cambia de dibujo en los tamaños grandes.
- **Cambiar KaTeX por otro motor para usar otra letra.** MathJax ofrece STIX2 y otras diez ([documentación](https://docs.mathjax.org/en/v4.1/output/fonts.html)), pero a tamaño 1.00 KaTeX ya casi calza con Newsreader.
- **Colorear todas las letras de una fórmula.** Es el exceso que se le criticó a Byrne.
- **Mascotas, rachas animadas y confeti.** No van con el tono ni con lo que Gonzalo pidió.

## 6. Límites y decisiones

**No pude comprobar**
- Nada de esto se vio en un navegador real. Las portadas y la muestra se revisaron como imagen; falta mirarlas en la Mac, en el iPad y de noche.
- El aspecto en teléfono: el renderizador no respeta bien ese ancho, así que solo lo juzgué por el código.
- Las distancias de daltonismo son una simulación, no una prueba con personas.
- No pude abrir una tesis irlandesa sobre los carteles de Cassandre ni un artículo de Dezeen por su centenario.
- Los estudios de Elam, Tufte, Heer, Knuth y Rhatigan los leí a través de un extractor de texto, sin ver sus láminas.

**Le toca a Gonzalo**
1. ¿La prueba de entrada y los ejercicios pasan a papel blanco? Es el cambio que más se nota y le quita amarillo a una maqueta que ya le gusta. Recomiendo que sí.
2. ¿Le gustan las 15 portadas? Puede vetar o cambiar una sin tocar las demás.
3. ¿Punto decimal, como R y como recomienda la RAE, o coma, como se acostumbra en el Perú? Recomiendo el punto.
