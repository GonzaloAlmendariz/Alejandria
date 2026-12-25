---
en: what works, rural roads
simbolos: ["C", "g"]
alias: [qué funciona en caminos, caminos rurales, carreteras rurales, impacto de una carretera, infraestructura vial, rural roads, feeder roads, PMGSY]
preguntas: ["¿Una carretera rural reduce la pobreza?", "¿En cuánto tiempo se paga un camino?"]
respuesta: "Un camino facilita salir a trabajar. Subir el ingreso del pueblo es menos seguro: depende de que haya algo al otro lado y de cuán aislado estaba."
formula: |
  $$\text{años}=\frac{\n{1}{C}}{\n{2}{g}}$$
  1 arriba | lo que costó el camino
  2 abajo | lo que gana el pueblo cada año
  lee | los años en que se recupera son el costo entre la ganancia de cada año.
figura: funciona-caminos
confunde:
  - [rd, "Esa explica el método con que se evaluó el programa de la India: comparar pueblos apenas por encima y apenas por debajo de un tamaño."]
  - [did, "**\"Los pueblos con carretera son más ricos, así que la carretera los enriqueció.\"** Es falso que se sepa. Los caminos se hacen donde ya hay movimiento. La otra ficha compara cambios, y tampoco basta si esos pueblos ya venían creciendo."]
---
## La idea
Un camino es la obra que más se defiende con una frase: "traerá desarrollo". Los estudios dicen algo más preciso.

**Una revisión de 56 estudios** encontró que los caminos nuevos suelen subir el ingreso y el empleo fuera del campo. La mejora es mayor donde casi no había caminos. Entre los pocos que calcularon costos, cada dólar devolvió desde 9.1 en una zona aislada de Tanzania hasta 0.9 en una zona ya conectada de Tailandia.

Casi todos esos estudios comparan zonas donde alguien decidió construir. Puede que ya estuvieran creciendo.

**El caso con mejor comparación fue más modesto.** La India conectó más de 100 000 pueblos con unos 40 000 millones de dólares. La regla daba prioridad a los que pasaban cierto número de habitantes. Se compararon pueblos apenas por encima y apenas por debajo:

| Resultado | Qué pasó |
|:--|:--|
| Trabajo | Bastante gente dejó el campo por otro empleo, casi siempre fuera del pueblo |
| Cosechas e inversión agrícola | Sin cambio |
| Consumo | +2 %, y se descarta una mejora de 10 % |

Un camino da salida. Si no hay empleo cerca, la salida lleva a poco.

La cuenta de cuándo se paga usa $C$, el costo por pueblo, y $g$, lo que gana el pueblo cada año.

## Un ejemplo resuelto
En la India, conectar un pueblo costó cerca de 150 000 dólares. La ganancia estimada fue de 3945 dólares al año en todo el pueblo:
:::anota
$$\frac{\n{1}{150\,000}}{\n{2}{3945}}=38$$
1 arriba | dólares por pueblo
2 abajo | más consumo, cada año
:::
Son **38 años**, sin contar el mantenimiento. Un camino de tierra dura menos si nadie lo cuida.

**Qué falta en esa cuenta.** Llegar a un hospital, que los niños sigan estudiando o votar sin caminar un día. Un trabajo aparte encontró que los niños de esos pueblos se quedaron más tiempo en la escuela. Si el motivo del camino es ese, eso es lo que se mide.

## Problemas
### Años para recuperar
Un camino cuesta 600 000 soles y el distrito gana 25 000 más al año. ¿En cuántos años se recupera?
:::respuesta 24
Correcto.
:::
:::si 0.042
Es la división al revés: la parte que se recupera cada año.
:::
:::pista
$C/g$.
:::
:::solución
$600\,000/25\,000=24$.
:::
### Con mantenimiento
El mismo camino necesita 10 000 soles al año de mantenimiento. ¿En cuántos años se recupera ahora?
:::respuesta 40
Correcto. Lo que gana cada año baja a 15 000.
:::
:::si 24
Falta descontar el mantenimiento de cada año.
:::
:::si 24.4
Lo sumaste una sola vez al costo. Se paga todos los años.
:::
:::pista
¿Cuánto queda cada año después de mantenerlo?
:::
:::solución
$600\,000/(25\,000-10\,000)=40$.
:::
### Dónde construir primero
Hay dinero para un camino. La zona A tiene tres rutas de salida, malas. La zona B no tiene ninguna, y a dos horas hay una ciudad con empleo. ¿Dónde se espera más?
:::opciones
- En B, porque estaba aislada y hay adónde ir :: Correcto. La mejora suele ser mayor donde no había caminos, y el camino sirve si lleva a algo.
- En A, porque ya tiene movimiento :: Mejorar una cuarta ruta suele agregar poco.
- En las dos igual :: El efecto depende de lo que había antes.
:::
:::pista
¿Qué puede hacer la gente con el camino que hoy no puede?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La India no es el Perú.** Allá se llegaba a pueblos de unos 700 habitantes, muchos cerca de una ciudad. En la sierra las distancias son otras.
- **El efecto puede tardar.** Una empresa no se muda el año en que llega el camino.
- **La ganancia no se reparte igual.** Quien tiene camión gana antes que quien camina.

## Para el informe
:::anota
"El camino {1:facilitará trabajar fuera del distrito}. Con lo visto en otros países, {2:no conviene prometer un aumento grande del ingreso}. {3:Proponemos medir también el tiempo para llegar al hospital y la asistencia a secundaria}."
1 arriba | lo que suele pasar
2 abajo | lo que casi no se ha visto
3 abajo | otros motivos para construirlo
:::

## Dónde leerlo
- 3ie, <a href="https://www.3ieimpact.org/blogs/building-roads-where-few-exist-can-pay-big-dividends-raising-peoples-incomes" target="_blank" rel="noreferrer">resumen de la revisión de 56 estudios</a>, en inglés.
- Asher y Novosad, <a href="https://g2lm-lic.iza.org/wp-content/uploads/2019/05/GLMLIC-Policy-Brief_030-1.pdf" target="_blank" rel="noreferrer">resumen del estudio de la India</a>, en inglés. El artículo completo no se leyó.
