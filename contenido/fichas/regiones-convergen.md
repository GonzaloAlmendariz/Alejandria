---
en: beta and sigma convergence
simbolos: ["B", "v", "t"]
alias: [convergencia regional, convergencia beta, convergencia sigma, brecha entre regiones, desigualdad regional, vida media de una brecha]
preguntas: ["¿Las regiones pobres alcanzan a las ricas?", "¿Cuánto tarda en cerrarse una brecha?"]
respuesta: "Hay convergencia si los lugares pobres crecen más rápido. En varios países la brecha se cierra 2 % al año: tarda unos 35 años en llegar a la mitad."
formula: |
  $$\text{brecha}=\n{1}{B}\,(1-\n{2}{v})^{\n{3}{t}}$$
  1 abajo | brecha de hoy
  2 arriba | parte que se cierra cada año
  3 arriba | años
  lee | la brecha después de unos años es la de hoy, por uno menos la parte que se cierra cada año, elevado al número de años.
figura: regiones-convergen
confunde:
  - [regresion-media, "**\"Las regiones más pobres en 2010 crecieron más, así que la desigualdad baja.\"** Puede ser falso. Si 2010 fue un mal año para ellas, su salto es una vuelta a lo normal."]
---
## La idea
Un plan nacional promete cerrar la brecha entre regiones en diez años. ¿Es posible? Conviene saber a qué velocidad se han cerrado otras.

Entre los estados de Estados Unidos y entre regiones de Europa, la brecha se achicó cerca de **2 % al año.** Parece poco y lo es: *la mitad de la brecha tarda 35 años.*

**Hay dos preguntas distintas:**

- **¿Crecen más rápido los pobres?** Se llama convergencia beta.
- **¿Se parecen más entre sí?** Se llama convergencia sigma. Se mira si la dispersión baja.

La primera puede cumplirse sin la segunda: mientras unos alcanzan, una crisis o una mina abre brechas nuevas.

**En el Perú** un estudio publicado por el INEI con 24 regiones, de 2000 a 2020, no encontró que se cerrara la distancia en valor agregado por persona. En productividad la brecha creció en 18 de 24.

## Un ejemplo resuelto
Dos regiones inventadas. En una se producen 10 mil soles más por persona. La brecha se cierra 2 % al año. ¿Cuánto queda en 20 años?
:::anota
$$\n{1}{10\,000}\cdot\n{2}{0.98}^{20}\approx\n{3}{6676}$$
1 abajo | brecha de hoy
2 abajo | lo que queda cada año
3 abajo | todavía dos tercios
:::
**¿Y si el plan logra el doble, 4 %?** En 20 años quedarían 4420. Ni así se cierra en una gestión. Un plan honesto promete velocidad, no cierre.

## Problemas
### Brecha tras dos años
Una brecha de 1000 soles se cierra 10 % cada año. ¿Cuánto queda a los dos años?
:::respuesta 810
Correcto.
:::
:::si 800
Quitaste dos veces 100. El segundo año se quita 10 % de lo que quedaba.
:::
:::pista
¿Cuánto queda al final del primer año?
:::
:::solución
$1000\cdot0.9\cdot0.9=810$.
:::
### Velocidad de una brecha
Una brecha pasó de 500 a 475 soles en un año. ¿Qué porcentaje se cerró?
:::respuesta 5
Correcto.
:::
:::si 25
Son soles, no porcentaje.
:::
:::pista
¿Qué parte de 500 es lo que se cerró?
:::
:::solución
$25/500=0.05$.
:::
### Pobres que crecen más
Entre 2015 y 2020 crecieron más las regiones que en 2015 eran más pobres. ¿Qué falta mirar?
:::opciones
- Si 2015 fue un año raro y si la dispersión bajó :: Correcto. Un mal año inicial fabrica convergencia.
- Nada, es convergencia :: Puede ser la vuelta a lo normal tras un mal año.
- El tamaño de cada región :: Ayuda, pero no es lo que más engaña aquí.
:::
:::pista
¿Qué pasa después de un año muy malo?
:::
:::solución
La primera. Se repite la cuenta empezando en 2013, 2014 y 2016. Si cambia mucho, no era convergencia.
:::

## Cuándo no vale
- **Producción no es ingreso.** Una mina sube lo que produce una región y sus ganancias se van. Para hogares se usa el [[producto-interno|ingreso, no el producto]].
- **Migración.** Si los más pobres se van, el promedio de la región sube sin que nadie mejore.
- **No es una ley.** El 2 % se vio en algunos grupos de países y regiones. En otros no hay nada que se cierre.

## Para el informe
:::anota
"La brecha se redujo {1:1.5 % al año entre 2010 y 2022}. {2:A ese paso, llegaría a la mitad en unos 46 años}."
1 arriba | velocidad y periodo
2 abajo | qué significa esa velocidad
:::

## Dónde leerlo
- Barro y Sala-i-Martin, <a href="https://www.brookings.edu/wp-content/uploads/1991/01/1991a_bpea_barro_salaimartin_blanchard_hall.pdf" target="_blank" rel="noreferrer">Convergence across states and regions</a>, 1991, en inglés.
- Barro, <a href="https://www.nber.org/papers/w18295" target="_blank" rel="noreferrer">Convergence and Modernization Revisited</a>, 2012, en inglés. Se leyó el resumen.
- INEI, <a href="https://www.inei.gob.pe/media/MenuRecursivo/investigaciones/cide_converg_crecim_y-brec_productiv_1.pdf" target="_blank" rel="noreferrer">convergencia y brecha productiva regional, 2000 a 2020</a>. Se leyó en parte.
