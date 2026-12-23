# Conceptos visuales y animaciones

Investigación del 23 de diciembre de 2026. Los tres prototipos se mueven aquí: https://claude.ai/artifact/My9idbkYzcLfybhFpdxfSC (privado). El código está en `docs/investigacion/prototipos/`.

**En una frase:** las figuras de Alejandría ya eligen bien qué dibujar; lo que falta es que se vea cómo ese dibujo se convierte en la fórmula, paso a paso y con vuelta atrás.

Los informes 14, 16, 23 y 24 de `docs/diseno/` ya cubren videos, apuestas antes de ver, 3D, librerías y accesibilidad. Aquí va solo lo nuevo. Leí las figuras de los 20 capítulos en su código y miré nueve en el navegador, antes de los cambios que otros hilos están haciendo hoy.

## 1. Lo que encontré en la app

- **Casi todo salta.** De 156 figuras, 17 mueven algo entre un estado y otro. En las demás, al tocar un botón el dibujo cambia de golpe, y toca adivinar qué pasó con cada pieza.
- **La fórmula y la figura no se hablan.** En error estándar hay botones para encender partes de la fórmula, pero están al final de la figura y la fórmula está en otra columna.
- **Hogares y promedios se parecen demasiado.** En límite central, los hogares son una montaña blanca y los promedios, una montaña azul igual. Es el parecido que más confunde, según el estudio de Weitnauer que sigue.
- **En covarianza el azul no se ve azul.** Los rectángulos son azules al 55 % sobre amarillo y salen grises, mientras el texto dice "azul suma".

## 2. Mejoras, en orden de utilidad

| # | Mejora | Por qué | Esfuerzo |
|---|---|---|---|
| 1 | **Contar por pasos las figuras que terminan en una fórmula.** Cada paso queda quieto y completo, se puede volver atrás, y todos los textos siguen a la vista | Partir en tramos ayudó a recordar y a aplicar, con efecto de chico a mediano, en [56 investigaciones](https://www.doi.org/10.1007/S10648-018-9456-4). También toma más tiempo | Medio. La pieza está hecha: `recorrido.ts` |
| 2 | **Unir fórmula y figura en los dos sentidos.** El paso enciende su parte de la fórmula, y tocar la parte lleva a su paso | Señalar qué mirar da 0.53 en recordar y 0.33 en aplicar, en [103 estudios](https://inspire.acu.edu.au/articles/signalling). Que el vínculo sirva en los dos sentidos ayudó en tareas de procedimiento en [un estudio de 24 personas](https://pmc.ncbi.nlm.nih.gov/articles/PMC6302858/): es una pista, no una prueba | Bajo, junto con la 1 |
| 3 | **Un hogar es una casa; un promedio es un octágono.** En toda la app, y nunca dos montañas iguales | Con montañas parecidas, el [12 % del grupo que usó la simulación](https://pcl.sitehost.iu.edu/papers/groundedSimulations.pdf) aprendió algo falso: que la desviación crece con la muestra. En el grupo sin simulación, nadie. Los autores piden objetos distintos y ver cómo se juntan en su promedio | Bajo |
| 4 | **Corregir el azul de covarianza.** Azul entero con borde blanco | Se ve en la captura. El color es la clave para leer esa figura | Muy bajo |
| 5 | **Mover, y no saltar, cuando las piezas son las mismas.** Empezar por `mudanza`, `baraja`, `calibracion`, `conglomerados`, `escalera` y `emparejar` | Para seguir objetos entre dos gráficos, [animar ganó en todos los casos](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf). Al explicar por qué un promedio se invierte al separar grupos, la animación llevó las respuestas correctas de [47 % a 68 %](https://xiaoyingpu.github.io/files/pu2021datamation.pdf), con unas 700 personas. Con tablas animadas no hubo mejora | Medio, figura por figura |
| 6 | **Dejar huella.** Donde estuvo cada pieza queda en punteado, y al cambiar un mando la montaña anterior queda debajo, en la misma escala | Lo que se mueve [desaparece antes de que uno lo mire](https://link.springer.com/content/pdf/10.1007/s10648-009-9098-7.pdf). La huella como remedio es idea mía | Bajo |
| 7 | **Llevar el cuadrado de áreas a la ficha de Bayes.** Ya existe en independencia (`cuadro`) | Con el cuadrado, el puntaje en cuatro problemas de Bayes fue [2.93 contra 1.72 con el árbol](https://pmc.ncbi.nlm.nih.gov/articles/PMC5226638/) (143 universitarios). Funciona peor si algo es muy raro; ahí sirven los mil puntos de `alerta` | Bajo |

Haría la 4 ya. Las 1, 2 y 3, primero en seis fichas: error estándar, covarianza, varianzas, efecto de diseño, estratos y proyección. Las demás, cuando esas se hayan usado un tiempo.

## 3. Cuándo mover y cuándo no

El informe 23 ya trae el dato que obliga a la prudencia: en matemática, animar no superó en promedio a una buena figura quieta. Mover vale la pena por lo que enseña, no por verse bien.

| Mueve | No muevas |
|---|---|
| Una operación: juntar, restar, repartir, proyectar | Una definición o una comparación de dos números |
| La misma pieza cuando cambia de lugar o de gráfico | La escala y los datos a la vez |
| El azar, para ver que cada sorteo da otra cosa | Barras que crecen al abrir la página |
| Lo que la frase está contando | Letras, números que giran, fondos |

Reglas para construir:

1. **Una acción por paso,** de uno a dos segundos, y nada empieza solo.
2. **De tres a seis pasos.** Si hacen falta más, son dos figuras.
3. **Cada paso se entiende como foto.** Con "reducir movimiento" se salta de foto en foto y no se pierde nada.
4. **El área, el largo y la escala se respetan durante el camino.** Un rectángulo que cambia de forma conserva su área.
5. **La nota a mano aparece cuando la figura para,** nunca sobre algo que se mueve.
6. **La figura es una función del avance** (`dibuja(t)`), y no una cadena de animaciones. Así retrocede, se prueba y se puede imprimir en tres cuadros.

Sobre las notas a mano: ver una mano dibujando ayudó en [un estudio](https://escholarship.org/content/qt4mb742tm/qt4mb742tm.pdf), pero a las tres semanas la ventaja no se sostuvo. En [otra serie de cinco](https://alexandria.ucsb.edu/lib/ark:/48907/f37d2sbv), el trazo animado sin la mano no superó con claridad al dibujo quieto. Conviene que las flechas aparezcan completas: animar el trazo cuesta y no hay prueba de que enseñe.

## 4. De la figura a la fórmula

El orden que uso en los tres prototipos:

1. **Las cosas:** casas, entrevistas, puntos. Sin símbolos.
2. **La medida:** una distancia o un área que ya se ve en el dibujo.
3. **La operación:** las piezas se juntan, se restan o se reparten. Aquí se enciende cada símbolo.
4. **El resultado en el mismo dibujo:** el número sale del largo o del área que quedó, no de un cuadro aparte.
5. **Cambiar un mando** y ver qué parte de la fórmula responde.

La fórmula está visible desde el principio, porque Gonzalo pidió la teoría de frente. La figura la recorre en el orden en que se calcula, que casi nunca es el orden en que se lee.

## 5. Qué imagen para cada concepto

Una por capítulo. Es criterio mío, salvo las filas 1, 2 y 11, que se apoyan en los estudios de arriba. Los nombres son los de las figuras actuales.

| Cap. | Concepto | La imagen que lo hace evidente | Hoy |
|--:|---|---|---|
| 1 | Error estándar | Casas que se juntan en un octágono, y octágonos que se amontonan más apretados | `ciudad-error`. Prototipo 1 |
| 2 | Condicional y Bayes | Un cuadrado partido: te quedas con una franja y vuelves a medir | `cuadro` está en otra ficha |
| 3 | Sesgo de selección | Dos alturas por casa, la que pasó y la que no; el sorteo reparte las de abajo parejo | `contrafactual`. Falta mover |
| 4 | Valor p | Las etiquetas se barajan y tu resultado queda marcado en la montaña | `baraja`. Falta mover |
| 5 | Peso | Cada casa sorteada abre un abanico con las que representa | `peso-idea`. Falta mover |
| 6 | Efecto de diseño | Una tabla de entrevistas contra entrevistas: los vecinos llenan cuadros de más | `cuantas-valen`. Prototipo 3 |
| 7 | Réplicas | Quitar un aula, ver moverse el total, devolverla | `replicas`. Falta mover |
| 8 | Calibración | Filas y columnas que se estiran por turnos hasta cuadrar | `calibracion`. Falta mover |
| 9 | Sesgo contra varianza | Un triángulo: un lado es sesgo, otro es error estándar | `triangulo-ecm`. Bien quieta |
| 10 | Muchos datos mal elegidos | El intervalo se angosta alrededor del lugar equivocado | `mal-elegidos`. Bien con su mando |
| 11 | Variable omitida | La nube de frente sube; al abrirla por distrito, sube menos | `sombra`. Bien, ya se mueve |
| 12 | Errores por conglomerado | La misma tabla del capítulo 6, ahora con aulas | `agrupados`. Reusar el prototipo 3 |
| 13 | Diferencias en diferencias | La línea del control se copia y se apoya en el punto de partida del tratado | `did`. Falta mover |
| 14 | Regresión discontinua | Una lupa que se cierra sobre el corte | `rd`. Bien con su mando |
| 15 | Matriz | La hoja cuadriculada se inclina y las flechas van con ella | `matriz`. Bien, ya se mueve |
| 16 | Proyección | La sombra a plomo, y la soga más corta | `proyeccion`. Bien, sumar los pasos |
| 17 | Derivada | La curva se vuelve recta al acercarse | `derivada`. Falta mover la lupa |
| 18 | Densidad | El mismo rectángulo, más ancho y más bajo, con igual área | `altura-prob`. Bien, ya se mueve |
| 19 | Valores propios | Una aguja que gira hasta que la matriz ya no la desvía | `propios`. Bien, ya se mueve |
| 20 | Curvatura | Cerro puntiagudo, poca duda; cerro chato, mucha | `curvatura`. Bien con su mando |

## 6. Los tres prototipos

- **Del hogar al promedio (cap. 1).** Nueve casas se juntan en un octágono y bajan a otra recta. A las 200 encuestas se comparan dos anchos: 9.0 soles para un hogar, 3.0 para un promedio. Con 25 hogares, la montaña de 9 queda en punteado.
- **La covarianza con rectángulos (cap. 1).** Los rectángulos viajan a una columna sin cambiar de área, los blancos tapan a los azules y lo que queda se parte en cuatro: 25 entre 4 es 6.25. Los puntos se pueden mover en cualquier paso.
- **Lo que se repite entre vecinos (cap. 6).** Una tabla de doce por doce. Al empujar cada fila, su largo es 1 + (b − 1)ρ. Es la demostración del paso 3 de la ficha, dibujada.

**Probado:** todos los números, con cuentas aparte en `comprobar.py`. Cada paso y cada mando, en Chromium, en tres anchos (1360, 820 y 390 píxeles), de día y de noche: sin letras cortadas ni encimadas y sin valores rotos. Teclado, arrastre con mouse y "reducir movimiento".

**No probado:** Safari, un iPad o un teléfono de verdad, y un lector de pantalla. Tampoco si a Gonzalo le enseñan algo, que es lo que importa.

```
npx vite build -c docs/investigacion/prototipos/vite.config.mjs   # queda en out/prototipos/index.html
python3 docs/investigacion/prototipos/comprobar.py
node docs/investigacion/prototipos/revisar.cjs                    # necesita Playwright aparte
```

Pasar uno a la app es mover su archivo a `src/figuras/capNN.ts` y `recorrido.ts` junto a `kit.ts`. No agregan dependencias.

## 7. Qué tan firme es la evidencia

- Casi todos los estudios son con universitarios y sesiones cortas. Ninguno es con alguien que estudia muestreo por su cuenta.
- El 12 % de Weitnauer sale de una sola respuesta abierta. En las preguntas con gráficos, [aprender con simulación y con explicación directa empataron](https://escholarship.org/content/qt67x0g266/qt67x0g266.pdf?t=reckjr). La versión con objetos distintos se probó con 9 personas y sin grupo de comparación.
- Pintar con el mismo color la fórmula y el dibujo [gusta mucho](https://arxiv.org/pdf/2411.14605), pero ese estudio midió opiniones, no aprendizaje.
- Leí las fuentes con una herramienta que extrae y resume el texto. De los metaanálisis de tramos y de señales vi un resumen, no el artículo completo.
- No encontré ningún estudio sobre covarianza con rectángulos ni sobre efecto de diseño con una tabla. Ahí los prototipos son propuesta mía.
