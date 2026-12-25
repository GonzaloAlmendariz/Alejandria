---
en: alcohol consumption, AUDIT, standard drink
simbolos: [AUDIT]
alias: [consumo de alcohol, audit, trago estándar, cerveza, gramos de alcohol, borrachera, consumo de riesgo, standard drink]
preguntas: ["¿Cómo pregunto por el consumo de alcohol?", "¿Cuántos tragos hay en una botella de cerveza?"]
respuesta: "Se pregunta por bebida y tamaño, y todo se pasa a gramos de alcohol. Diez preguntas, el AUDIT, señalan un consumo de riesgo. Lo declarado es menos que lo vendido."
formula: |
  $$\text{gramos}=\n{1}{\text{mililitros}}\cdot\n{2}{\text{grado}}\cdot\n{3}{0.79}$$
  1 abajo | lo que tomó esa persona
  2 arriba | 5 % se escribe 0.05
  3 abajo | un mililitro de alcohol pesa 0.79 gramos
  lee | cuánto tomó, qué parte era alcohol y cuánto pesa ese alcohol.
figura: consumo-alcohol
confunde:
  - [consumo-ventas, "**\"Tomó dos vasos, son dos tragos.\"** Es falso: depende del vaso y de la bebida. La otra ficha compara lo declarado con las ventas de cualquier producto. Aquí, además, se pasa cada bebida a la misma unidad."]
---
## La idea
"¿Cuánto toma?" no tiene una buena respuesta. Una persona piensa en vasos, otra en botellas y otra en la caja que compraron entre seis. **Todo se pasa a gramos de alcohol puro.** Un trago estándar son 10 gramos, según el manual del AUDIT.

**En el Perú la botella se comparte.** Se pregunta cuántas botellas hubo y entre cuántas personas, y después se divide.

**El AUDIT** tiene diez preguntas y va de 0 a 40 puntos. Con 8 o más se habla de un consumo de riesgo. El manual sugiere 7 para mujeres y para hombres mayores de 65.

| Puntos | Qué recomienda el manual |
|:--|:--|
| 0 a 7 | Información |
| 8 a 15 | Consejo |
| 16 a 19 | Consejo y seguimiento |
| 20 a 40 | Un especialista |

**La encuesta ve poco.** En 39 encuestas de 23 países europeos, lo declarado llegaba en promedio al 36.5 % de lo que se consume. La gente no recuerda, no calcula bien o prefiere no decirlo. Y quienes más toman suelen no estar en casa.

**Para el total de un país se usan las ventas.** La encuesta dice quiénes, cuándo y dónde.

## Un ejemplo resuelto
Son datos inventados. Cuatro amigos toman seis botellas de cerveza de 620 mililitros, de 5 grados. A cada uno le tocan 930 mililitros:
:::anota
$$\n{1}{930}\cdot0.05\cdot0.79=\n{2}{36.7\text{ gramos}}$$
1 arriba | seis botellas entre cuatro
2 abajo | casi cuatro tragos
:::
**Si el cuestionario pregunta "cuántos vasos", contestan ocho.** Con la botella y el número de personas sale una cuenta que se puede revisar.

## Problemas
### Una lata
Una lata trae 330 mililitros de cerveza de 5 grados. ¿Cuántos gramos de alcohol son?
:::respuesta 13 0.1
Correcto. Un poco más de un trago estándar.
:::
:::si 16.5
Esos son mililitros de alcohol. Falta multiplicar por 0.79.
:::
:::si 1303.5
El grado es un porcentaje: 5 se escribe 0.05.
:::
:::pista
$330\cdot0.05\cdot0.79$.
:::
:::solución
$$16.5\cdot0.79=13.0$$
:::
### Parte que capta la encuesta
Según las ventas, se consumen 6 litros de alcohol puro por adulto al año. Lo declarado en la encuesta suma 2.1. ¿Qué porcentaje capta?
:::respuesta 35
Correcto. Es parecido a lo que se vio en Europa.
:::
:::si 65
Esa es la parte que falta.
:::
:::si 285.7
Dividiste al revés.
:::
:::pista
Lo declarado, entre lo vendido.
:::
:::solución
$$2.1/6=35\,\%$$
:::
### Baja después de una campaña
Tras una campaña contra el alcohol, lo declarado bajó 20 % y las ventas no cambiaron. ¿Qué pasó?
:::opciones
- Puede haber cambiado lo que la gente dice, más que lo que toma :: Correcto. La campaña enseña qué respuesta queda bien.
- La campaña funcionó: la gente toma menos :: Entonces las ventas habrían bajado, salvo que ahora compren sin boleta.
- La encuesta está mal hecha :: Puede estar bien hecha y recoger respuestas que cambiaron.
:::
:::pista
¿Cuál de los dos números no depende de lo que se contesta?
:::
:::solución
La primera. Antes de decidir se revisa también la venta informal.
:::

## Cuándo no vale
- **Bebidas caseras.** El grado de una chicha o de un cañazo no está en la etiqueta. Se mide o se usa un rango.
- **Como diagnóstico.** El AUDIT señala a quién conviene evaluar.
- **Con otros escuchando.** Se contesta a solas o en una pantalla: [[sensible|preguntas sensibles]].
- **Comparar tragos de dos países.** En unos el trago estándar son 10 gramos y en otros, 13 o 14. Se compara en gramos.

## En R
```r
gramos <- function(ml, grado) ml * grado / 100 * 0.79
round(c(gramos(6 * 620 / 4, 5), gramos(330, 5)), 1)      # 36.7 13.0
100 * 2.1 / 6                                            # 35
```

## Para el informe
:::anota
"El 18 % de los adultos tuvo {1:8 puntos o más en el AUDIT, un consumo de riesgo}. {2:El consumo es el declarado, y suele ser bastante menor que el real}."
1 arriba | instrumento y corte
2 abajo | la advertencia, junto a la cifra
:::

## Dónde leerlo
- <a href="https://www.paho.org/sites/default/files/Auditmanual_ENG.pdf" target="_blank" rel="noreferrer">OMS, manual del AUDIT</a>, abierto. Las preguntas, los puntos y cómo pasar a gramos.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7427154" target="_blank" rel="noreferrer">Cuánto captan 39 encuestas europeas</a>, abierto. Por país y por bebida.
