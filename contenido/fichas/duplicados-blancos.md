---
en: field duplicates and blanks
simbolos: [DPR]
alias: [control de calidad del laboratorio, muestra duplicada, blanco de campo, diferencia porcentual relativa, recuperación, RPD, blancos y duplicados, field blank, duplicate sample, QA/QC]
preguntas: ["¿Cómo sé si puedo confiar en el laboratorio?", "¿Para qué se manda agua limpia a analizar?"]
respuesta: "Son muestras de control mezcladas con las demás. El duplicado dice cuánto cambia una misma medida. El blanco dice si algo se contaminó en el camino."
formula: |
  $$\text{DPR}=\frac{\n{1}{|A-B|}}{\n{2}{(A+B)/2}}$$
  1 arriba | diferencia entre los dos resultados
  2 abajo | su promedio
  lee | cuánto difieren dos análisis de lo mismo, como parte de su promedio.
figura: duplicados-blancos
confunde:
  - [duplicados, "**\"Hay una muestra repetida en la base: se borra.\"** Es falso si es un control. La otra ficha busca casos repetidos por error. Aquí se repiten a propósito para medir el error."]
---
## La idea
Mandas 60 frascos al laboratorio y te devuelven 60 números. ¿Son buenos? **La única manera de saberlo es mandar algunos frascos cuya respuesta ya conoces.** El laboratorio no sabe cuáles son.

- **Duplicado.** Dos frascos del mismo pozo, con códigos distintos. Deberían salir parecidos.
- **Blanco.** Agua limpia que hace todo el viaje. Debería salir en cero.
- **Muestra con cantidad conocida.** Se le agrega algo medido y se mira cuánto encuentra. Eso es la **recuperación.**

**Qué se acepta.** La guía ambiental de Hawái usa estos valores cuando el laboratorio no tiene los suyos: duplicados de laboratorio con 20 % de diferencia como mucho, y recuperación entre 70 y 130 %. Dos frascos de campo pueden diferir más, porque el agua o la tierra también cambian: entre 10 y 35 %.

**Si el blanco sale con algo,** los valores altos todavía sirven. Esa guía duda de los que no llegan a cinco veces lo del blanco.

**Cuántos mandar:** al menos uno de cada diez, y uno por día de campo.

## Un ejemplo resuelto
Son datos inventados. Un duplicado dio 10 y 12:
:::anota
$$\frac{\n{1}{2}}{\n{2}{11}}=18\,\%$$
1 arriba | diferencia
2 abajo | promedio de los dos
:::
Con cinco pares se calcula además cuánto varía una medida. Las diferencias fueron 2, 1, 3, 2 y 0:
:::anota
$$s=\sqrt{\frac{4+1+9+4+0}{\n{1}{2\cdot5}}}=1.34$$
1 abajo | dos por cada par
:::
**Una sola medida se mueve cerca de 1.3 hacia cada lado.** Se divide entre dos veces los pares porque en cada resta hay dos medidas con error.

## Problemas
### Diferencia de un duplicado
Dos frascos del mismo pozo dieron 45 y 55. ¿Cuál es la diferencia relativa, en porcentaje?
:::respuesta 20
Correcto. Está justo en el límite que se acepta.
:::
:::si 22.2
Dividiste entre el primero. Se usa el promedio de los dos.
:::
:::si 10
Esa es la diferencia sin dividir.
:::
:::pista
El promedio es 50.
:::
:::solución
$$\frac{10}{50}=20\,\%$$
:::
### Recuperación
Un agua tenía 4. Se le agregaron 10 y el laboratorio encontró 12. ¿Qué porcentaje de lo agregado recuperó?
:::respuesta 80
Correcto. Encontró 8 de los 10.
:::
:::si 120
Dividiste 12 entre 10. Los 4 ya estaban.
:::
:::si 85.7
Dividiste 12 entre 14. Se mira solo lo agregado.
:::
:::pista
De los 12, 4 ya estaban antes.
:::
:::solución
$$\frac{12-4}{10}=80\,\%$$
Está entre 70 y 130.
:::
### Blanco con plomo
Un blanco de campo salió con 0.5 de plomo. Las muestras van de 0.8 a 40. ¿Qué se hace?
:::opciones
- Desconfiar de los valores chicos, como 0.8, y buscar de dónde salió :: Correcto. Cinco veces 0.5 es 2.5. Un 40 no se explica por el blanco.
- Restar 0.5 a todas :: No todas se contaminaron igual. Restar esconde el problema.
- Botar todo el lote :: Los valores altos siguen diciendo que hay plomo.
:::
:::pista
¿Qué valores podrían venir de la contaminación?
:::
:::solución
La primera. Se revisan los frascos, los guantes y el agua usada.
:::

## Cuándo no vale
- **Valores cerca del límite de detección.** 1 y 2 difieren 67 % y puede no importar. Ahí se mira la diferencia y no el porcentaje.
- **El laboratorio sabe cuáles son.** Los códigos no deben delatarlos.
- **Un control dice qué falla, no lo corrige.** Si hay errores se repite el análisis. No se ajustan los números a ojo.
- **En encuestas es lo mismo:** se vuelve a entrevistar a una parte. Está en [[supervision|supervisión y revisitas]].

## En R
```r
dpr <- function(a, b) 100 * abs(a - b) / ((a + b) / 2)
round(c(dpr(10, 12), dpr(45, 55)), 1)                          # 18.2 20.0
d <- c(2, 1, 3, 2, 0); round(sqrt(sum(d^2) / (2 * length(d))), 2)      # 1.34
100 * (12 - 4) / 10                                            # 80
```

## Para el informe
:::anota
"Se enviaron {1:seis duplicados y tres blancos entre 60 muestras}. {2:La diferencia media de los duplicados fue de 12 %}. {3:Ningún blanco tuvo plomo detectable}."
1 arriba | cuántos controles
2 abajo | cuánto varía lo mismo
3 abajo | sin contaminación en el camino
:::

## Dónde leerlo
- <a href="https://health.hawaii.gov/heer/files/2021/09/Section10.pdf" target="_blank" rel="noreferrer">Hawái, control de calidad en estudios ambientales</a>, abierto. Tipos de control, cuántos y qué se acepta.
- <a href="https://pubs.usgs.gov/tm/04/c04/pdf/tm4c4.pdf" target="_blank" rel="noreferrer">USGS, blancos y réplicas en agua</a>, abierto. Dónde y cuándo tomarlos. Se leyó en parte.
