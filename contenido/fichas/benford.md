---
en: Benford's law
simbolos: ["d"]
alias: [ley de Benford, Benford's law, primer dígito, first digit law, datos inventados, detectar datos falsos, curbstoning]
preguntas: ["¿Se puede notar que un encuestador inventó montos?", "¿Por qué hay más números que empiezan con 1?"]
respuesta: "En montos que van de decenas a miles, 30 % empieza con 1 y menos de 5 % con 9. Quien inventa rara vez lo respeta. Hace sospechar, no prueba."
formula: |
  $$P(d)=\log_{10}\Bigl(1+\frac{1}{\n{1}{d}}\Bigr)$$
  1 abajo | el primer dígito, del 1 al 9
  lee | la probabilidad del dígito de es el logaritmo en base diez de uno más uno entre de.
figura: benford
confunde:
  - [duplicados, "Esa ficha busca entrevistas casi iguales entre sí. Esta mira solo cómo empiezan los números."]
  - [ajuste-distribucion, "Es la prueba que compara lo contado con lo esperado. Aquí se explica de dónde sale lo esperado."]
---
## La idea
Anota montos de facturas, poblaciones de pueblos o hectáreas. Cerca de 3 de cada 10 empiezan con 1. Con 9, uno de cada 22.

**Por qué.** Piensa en algo que crece 10 % cada año desde 100. Tarda más de siete años en llegar a 200, y todo ese tiempo empieza con 1. De 900 a 1000 pasa en poco más de uno. **Cuando los valores recorren varias escalas, pasan más tiempo en los dígitos bajos.**

| Primer dígito | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|:--|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| Esperado | 30.1 | 17.6 | 12.5 | 9.7 | 7.9 | 6.7 | 5.8 | 5.1 | 4.6 |

**Para qué se usa.** Quien inventa números reparte los dígitos de manera pareja, porque así parecen más al azar. Se compara por encuestador, y al que se aparta se le revisan entrevistas.

**Para qué no.** Edades, estaturas, notas y años no recorren varias escalas y no cumplen nunca. Un monto que la gente redondea a 500 tampoco.

## Un ejemplo resuelto
Un encuestador entrega 500 montos de gasto. 90 empiezan con 1: 18 %. Son datos inventados.
:::anota
$$\frac{\n{1}{18-30.1}}{\n{2}{2.05}}=-5.9$$
1 arriba | puntos de menos
2 abajo | error estándar con 500 montos
:::

**Está casi seis errores estándar por debajo.** Antes de acusarlo se compara con sus colegas del mismo distrito. Si todos tienen 18 %, el problema es el tipo de gasto y no el encuestador. Si solo él, se vuelve a visitar una parte de sus hogares.

**Esa segunda visita es la prueba.** El dígito solo dice a quién visitar primero.

## Problemas
### Del uno al tres
¿Qué porcentaje de los montos empieza con 1, 2 o 3, según Benford?
:::respuesta 60.2 0.2 %
Correcto. Con dígitos parejos sería 33 %.
:::
:::si 33.3
Eso supone que los nueve dígitos son igual de comunes.
:::
:::si 30.1
Ese es solo el 1.
:::
:::pista
$30.1+17.6+12.5$, o $\log_{10}4$.
:::
:::solución
$\log_{10}4=0.602$.
:::
### Montos que empiezan con 5
De 200 facturas, ¿cuántas se espera que empiecen con 5?
:::respuesta 15.8 0.2
Correcto.
:::
:::si 22.2
Repartiste las 200 entre nueve dígitos iguales.
:::
:::si 7.9
Ese es el porcentaje.
:::
:::pista
7.9 % de 200.
:::
:::solución
$200\cdot0.0792=15.8$.
:::
### Edades
La edad de los jefes de hogar no cumple la ley: casi nadie empieza con 1. ¿Hay fraude?
:::opciones
- No, la ley no aplica a edades :: Correcto. Van de 18 a 95 y casi todas empiezan entre 2 y 7.
- Sí, faltan los que empiezan con 1 :: Faltan porque casi no hay jefes de 10 a 19 años.
- Habría que ver más casos :: Con más casos seguiría sin cumplir.
:::
:::pista
¿Cuántas escalas recorre una edad?
:::
:::solución
Antes de usarla se comprueba que la variable la cumpla en datos de confianza.
:::

## Cuándo no vale
- **Con variables de rango corto,** códigos o números asignados, como un teléfono.
- **Con montos redondeados o con topes,** muy comunes en encuestas. Cumplir a medias es lo normal.
- **Con pocos montos.** Con 50, el azar mueve cualquier dígito varios puntos.
- **Un buen falsificador copia datos reales** con pequeños cambios, y pasa la prueba.

## En R
```r
d <- 1:9; esperado <- log10(1 + 1 / d); round(100 * esperado, 1)
(0.18 - esperado[1]) / sqrt(esperado[1] * (1 - esperado[1]) / 500)   # -5.9
# primero <- floor(x / 10^floor(log10(x))); chisq.test(table(factor(primero, 1:9)), p = esperado)
```

## Para el informe
"Los montos de dos encuestadores se apartaron del patrón esperado de primeros dígitos. Se volvió a visitar el 20 % de sus hogares para comprobar las entrevistas."

## Dónde leerlo
Un artículo del blog del Banco Mundial cuenta <a href="https://blogs.worldbank.org/en/impactevaluations/checking-survey-quality-benfords-law" target="_blank" rel="noreferrer">qué pasó al probarla en nueve encuestas</a>: las hectáreas y los animales cumplían, y la cosecha no tanto. En inglés.
