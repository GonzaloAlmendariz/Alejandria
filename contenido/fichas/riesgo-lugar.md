---
en: disaster risk, hazard, exposure, vulnerability
simbolos: ["P", "E", "V"]
alias: [riesgo de desastre, peligro, vulnerabilidad, exposición, gestión del riesgo de desastres, zona de riesgo, evaluación de riesgos, EVAR, CENEPRED, disaster risk, hazard]
preguntas: ["¿Qué diferencia hay entre peligro y riesgo?", "¿Cómo se mide el riesgo de desastre de un lugar?"]
respuesta: "El peligro es lo que puede pasar. El riesgo es lo que se perdería: depende también de cuánto hay ahí y de qué tan fácil se daña."
formula: |
  $$\text{riesgo}=\n{1}{P}\cdot\n{2}{E}\cdot\n{3}{V}$$
  1 arriba | probabilidad de que ocurra en un año
  2 abajo | valor de lo que está en el lugar
  3 arriba | parte que se daña si ocurre
  lee | el riesgo es la probabilidad por el valor expuesto por la parte que se daña.
figura: riesgo-lugar
confunde:
  - [matriz-riesgos, "Aquella ordena los riesgos de un proyecto con notas de 1 a 5. Esta calcula pérdidas en soles de un lugar."]
  - [periodo-retorno, "**\"Es una zona de alto peligro, así que es la de más riesgo.\"** Es falso si no hay nada construido. Un huaico en una quebrada vacía no es un desastre."]
---
## La idea
Tres palabras que se usan como si fueran una:

- **Peligro.** Lo que puede ocurrir: una crecida, un sismo, un huaico.
- **Exposición.** Lo que está en su camino: casas, gente, una carretera.
- **Vulnerabilidad.** Qué tanto se daña. Una casa de adobe y una de concreto reciben distinto el mismo sismo.

**Multiplicadas dan el riesgo. Si una es cero, no hay riesgo.**

Sirve para decidir, porque cada una se cambia con una obra distinta. La lluvia no se evita. Se puede no construir en la quebrada, y eso baja la exposición. O reforzar las casas, y eso baja la vulnerabilidad.

En el Perú, los lineamientos oficiales escriben el riesgo en función del peligro y la vulnerabilidad, y ponen la exposición **dentro** de la vulnerabilidad. Al leer un informe se mira cuál usa.

## Un ejemplo resuelto
Dos barrios inventados. La crecida llega en promedio una vez cada 50 años.
:::anota
$$\n{1}{0.02}\cdot\n{2}{50}\cdot\n{3}{0.30}=0.30$$
1 arriba | 1 entre 50
2 abajo | millones de soles en casas
3 arriba | se pierde el 30 %
:::
Son 0.30 millones al año. El otro barrio está más lejos del río, con crecida cada 100 años, pero vale 200 millones y es de adobe: se pierde el 40 %. Su riesgo es $0.01\cdot200\cdot0.40=0.80$. **El de menos peligro tiene más riesgo.**

## Problemas
### Riesgo de un barrio
Una crecida ocurre con probabilidad 0.05 al año. Hay casas por 40 millones de soles y se dañaría el 20 %. ¿Cuántos millones se pierden al año en promedio?
:::respuesta 0.4
Correcto.
:::
:::si 8
Es la pérdida si la crecida ocurre.
:::
:::si 2
Falta la parte que se daña.
:::
:::pista
Multiplica los tres.
:::
:::solución
$0.05\cdot40\cdot0.20=0.4$ millones.
:::
### Reforzar casas
El riesgo de un barrio es 600 mil soles al año. Reforzar baja la parte dañada de 30 a 10 %. ¿Cuántos miles de soles quedan de riesgo?
:::respuesta 200
Correcto.
:::
:::si 400
Es lo que baja, no lo que queda.
:::
:::si 480
Restaste 20 %. La parte dañada baja a la tercera parte.
:::
:::pista
¿Por cuánto se multiplica el 30 %?
:::
:::solución
$600\cdot10/30=200$.
:::
### Mapa de peligro
Un mapa marca en rojo un cerro donde puede haber deslizamientos. Nadie vive ahí. ¿Qué se informa?
:::opciones
- Peligro alto y riesgo bajo hoy :: Correcto. Y se recomienda que siga sin construirse.
- Riesgo alto :: No hay nada que perder, por ahora.
- Que no hace falta mirarlo :: Si se construye, el riesgo aparece de golpe.
:::
:::pista
¿Qué se dañaría hoy?
:::
:::solución
La primera. El mapa de peligro sirve para que no se construya ahí.
:::

## Cuándo no vale
- **Solo en soles.** Un barrio pobre vale menos en dinero y sale con menos riesgo. Se cuenta también a las personas y sus vidas.
- **Con notas en vez de cantidades.** Multiplicar un 4 de peligro por un 3 de vulnerabilidad ordena, pero 12 no es el doble de 6.
- **Con una sola crecida.** Las chicas son frecuentes y las grandes, raras. Se juntan en la [[perdida-anual|pérdida anual]].

## Para el informe
:::anota
"El barrio alto tiene {1:la mitad de probabilidad de crecida} y {2:casi tres veces más riesgo, porque vale más y es de adobe}."
1 arriba | el peligro
2 abajo | el riesgo y su razón
:::

## Dónde leerlo
- CENEPRED, <a href="https://cenepred.gob.pe/web/wp-content/uploads/Guia_Manuales/LINEAMIENTOS-PROCESOS-ESTIMACION.pdf" target="_blank" rel="noreferrer">lineamientos para estimar el riesgo de desastres</a>.
