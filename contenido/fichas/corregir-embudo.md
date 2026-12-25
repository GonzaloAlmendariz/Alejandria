---
en: publication bias adjustment
simbolos: []
alias: [recortar y completar, trim and fill, PET-PEESE, PET PEESE, corregir el sesgo de publicación, ajuste por sesgo de publicación, efecto corregido por publicación]
preguntas: ["Faltan estudios. ¿Puedo estimar el efecto sin ese sesgo?", "¿Qué es completar el embudo?"]
respuesta: "Hay métodos que estiman qué daría un estudio enorme, o que inventan los estudios que faltan. Sirven para ver si la conclusión resiste, no para dar la cifra verdadera."
confunde:
  - [prueba-egger, "Detecta la asimetría. Aquí se usa para dar otra estimación."]
  - [no-responde, "Los estudios que no se publicaron son la no respuesta de un metaanálisis: tampoco se sabe qué habrían dicho."]
---
## La idea
**Recortar y completar.** Se quitan los estudios chicos que sobran en un lado del embudo, se busca el centro con los que quedan y se agregan sus espejos en el otro lado. Los agregados no existen: son una forma de preguntar cuánto cambiaría el promedio si el embudo fuera simétrico.

**Extrapolar a un estudio perfecto.** Se ajusta una recta del efecto contra el error estándar, y se lee qué efecto tendría un estudio con error cero. Se llama PET. Con el error al cuadrado se llama PEESE.
:::anota
$$y_i=\n{1}{b_0}+b_1\cdot\n{2}{\text{EE}_i}$$
1 arriba | efecto si el error fuera cero
2 abajo | PEESE usa $\text{EE}_i^2$
:::

La regla habitual: si PET no encuentra efecto, se informa PET. Si lo encuentra, PEESE, porque PET se queda corto cuando el efecto existe.

**Los métodos dan cifras distintas, y ninguno es el correcto.** Se presentan juntos. Si todos dicen que hay efecto, la conclusión es firme. Si unos sí y otros no, se dice que depende.

## Un ejemplo resuelto
Cinco estudios inventados, con efectos de 0.14, 0.30, 0.36, 0.50 y 0.60 y errores estándar de 0.10 a 0.50.

| Método | Efecto |
|:--|--:|
| Promedio con pesos | 0.21 |
| PET | 0.03 |
| PEESE | 0.14 |

PET y Egger son la misma recta escrita de dos formas: el 0.03 es el $b$ de aquella.

**Qué se concluye.** El efecto va de casi nada a 0.21 según lo que se suponga sobre los estudios que faltan. Un estudio grande nuevo informa más que cualquiera de estos ajustes.

## Problemas
### Efecto según la recta
En un ajuste PET, un estudio con error estándar de 0.10 tiene un efecto esperado de 0.25 y uno con 0.30, de 0.45. ¿Qué efecto tendría un estudio con error cero?
:::respuesta 0.15 0.001
Correcto.
:::
:::si 0.35
Ese es el punto medio entre los dos.
:::
:::pista
El efecto sube 0.10 por cada 0.10 de error.
:::
:::solución
$0.25-0.10=0.15$.
:::
### Promedio al completar
Seis estudios de igual peso dan 0.10, 0.20, 0.30, 0.40, 0.50 y 0.60. Se cree que faltan los espejos de los dos mayores alrededor de 0.25. ¿Cuál es el promedio al agregarlos?
:::respuesta 0.25 0.005
Correcto.
:::
:::si 0.35
Ese es el promedio sin completar.
:::
:::pista
El espejo de 0.60 alrededor de 0.25 es $-0.10$. El de 0.50, 0.
:::
:::solución
$(2.10-0.10+0)/8=0.25$. Al centro le toca justo lo que se supuso.
:::
### Uso del resultado corregido
El promedio es 0.30 y, al completar el embudo, 0.18. ¿Qué va en el resumen del informe?
:::opciones
- Los dos, con una frase que diga que el efecto se reduce si faltan estudios :: Correcto. El lector ve cuánto depende la conclusión de ese supuesto.
- Solo 0.18, porque ya está corregido :: Está ajustado con estudios que nadie vio. No es la cifra verdadera.
- Solo 0.30, y el otro en un anexo que no se menciona :: Esconde la duda principal del trabajo.
:::
:::pista
¿Qué parte de cada cifra son datos?
:::
:::solución
Un ajuste contesta "¿y si faltaran estos estudios?". Se muestra como lo que es.
:::

## Cuándo no vale
- **Si los efectos cambian mucho de un lugar a otro,** estos métodos fallan. Con un $I^2$ mayor que 80 % o menos de veinte estudios, no se recomienda PET-PEESE.
- **Si los estudios chicos dan más por otra razón,** la corrección quita efecto verdadero.
- **Sin ningún estudio grande,** la recta se extiende hasta donde no hay datos.

## En R
```r
ee <- c(.10, .20, .30, .40, .50); y <- c(.14, .30, .36, .50, .60)
w <- 1 / ee^2
round(c(sum(w * y) / sum(w),
        coef(lm(y ~ ee, weights = w))[1],
        coef(lm(y ~ I(ee^2), weights = w))[1]), 2)      # 0.21, 0.03 y 0.14
# library(metafor); trimfill(rma(y, sei = ee))
```

## Para el informe
"El efecto promedio es 0.21 desviaciones. Los ajustes por estudios no publicados lo dejan entre 0.03 y 0.14, así que la conclusión depende de cuántos falten."

## Dónde leerlo
La <a href="https://doing-meta.guide/pub-bias" target="_blank" rel="noreferrer">guía de Harrer y otros</a> compara varios métodos y dice cuándo falla cada uno. En inglés.
