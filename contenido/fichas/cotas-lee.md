---
en: Lee bounds, trimming bounds
simbolos: ["r_1", "r_0"]
alias: [cotas de Lee, Lee bounds, recorte por pérdida, trimming, cotas angostas]
preguntas: ["Perdí más gente en un grupo que en el otro, ¿entre qué valores está el efecto?"]
respuesta: "Son dos valores entre los que está el efecto cuando se perdió más gente de un lado. Se obtienen recortando al grupo que conservó más."
formula: |
  $$\text{recorte}=\frac{\n{1}{r_1-r_0}}{\n{2}{r_1}}$$
  1 arriba | cuánto más respondió un grupo que el otro
  2 abajo | la parte que respondió en el que conservó más
  lee | la diferencia entre las dos tasas de respuesta, dividida entre la mayor.
figura: cotas-lee
confunde:
  - [perdidos, "**\"Las cotas dan el efecto en todos los sorteados.\"** Es falso. Valen para quienes habrían respondido en cualquiera de los dos grupos. Las del peor caso, de la otra ficha, valen para todos y por eso son más anchas."]
---
## La idea
Se sortearon 12 personas por grupo. Al final respondieron 10 con programa y 8 sin él. Si el programa hizo que respondiera gente que de otro modo se habría ido, en el grupo con programa hay 2 personas **de más**, y no se sabe cuáles son.

El procedimiento de Lee (*Lee bounds*) prueba los dos extremos. Primero supone que las de más son las que tienen los resultados más altos, y las quita. Después, que son las de resultados más bajos.

**Qué parte se recorta.** Respondieron $10/12$ y $8/12$:
:::anota
$$\frac{\n{1}{10/12-8/12}}{\n{2}{10/12}}=\n{3}{0.2}$$
1 arriba | lo que respondió de más
2 abajo | todos los que respondieron con programa
3 arriba | se quita el 20 %: 2 de 10
:::

**El supuesto.** El programa influye en la respuesta en una sola dirección: hace que algunos respondan y no hace que nadie deje de responder. Si a unos los retiene y a otros los aleja, las cotas no valen.

## Un ejemplo resuelto
Horas de trabajo por semana, ordenadas:

- **Con programa:** 4, 5, 6, 6, 7, 7, 8, 9, 10, 12. Promedio 7.4.
- **Sin programa:** 5, 5, 6, 6, 6, 7, 7, 8. Promedio 6.25.

La diferencia simple es 1.15. Ahora se recortan dos del primer grupo.

:::anota
$$\n{1}{\frac{52}{8}}-6.25=0.25\qquad\n{2}{\frac{65}{8}}-6.25=1.875$$
1 arriba | sin el 10 y el 12, los más altos
2 abajo | sin el 4 y el 5, los más bajos
:::

El efecto en quienes habrían respondido de todas formas está entre 0.25 y 1.88 horas. Las dos cotas son positivas: la pérdida, por sí sola, no explica la diferencia. A eso se le suma el error de muestreo, que con tan poca gente sería enorme.

## Problemas
### Parte que se recorta
Con programa respondió el 90 % y sin él, el 81 %. ¿Qué porcentaje del grupo con programa se recorta?
:::respuesta 10 %
Correcto.
:::
:::si 9
Esa es la diferencia de tasas. Se divide entre la tasa del grupo que se recorta, porque ahí solo están los que respondieron.
:::
:::si 11.1
Dividiste entre 81. El recorte se aplica al grupo que respondió más.
:::
:::pista
$(90-81)/90$.
:::
:::solución
$9/90=0.10$. De 200 sorteados, respondieron 180 con programa y 162 sin él. Se quitan 18, el 10 % de 180, y quedan 162 de cada lado.
:::
### Cota inferior
Con programa respondieron cinco: 3, 5, 6, 8 y 13. Sin programa, cuatro: 4, 5, 6 y 7. Se sorteó la misma cantidad en cada grupo. ¿Cuál es la cota inferior del efecto?
:::respuesta 0
Correcto. Con estas pérdidas, el efecto podría ser cero.
:::
:::si 1.5
Esa es la diferencia simple, sin recortar.
:::
:::si 2.5
Esa es la cota superior: quitaste el más bajo.
:::
:::pista
Se recorta uno de cinco. Para la cota inferior se quita el más alto.
:::
:::solución
Sin el 13 quedan 3, 5, 6 y 8, con promedio 5.5. El otro grupo tiene $22/4=5.5$. La diferencia es 0. Quitando el 3 quedaría $32/4=8$ y la cota superior sería 2.5.
:::
### Supuesto que no se cumple
Un curso retiene a los desempleados, que van porque tienen tiempo, y pierde a quienes consiguen trabajo gracias a él. ¿Sirven estas cotas?
:::opciones
- No, porque el curso hace que unos respondan y que otros dejen de responder :: Correcto. El supuesto pide una sola dirección. Se pueden usar las del peor caso.
- Sí, si se pierde más gente en un grupo que en el otro :: Eso se ve en los datos y no basta. Importa que nadie se mueva en la dirección contraria.
- Sí, si la muestra es grande :: Más muestra reduce el error de cada cota. No arregla el supuesto.
:::
:::pista
¿El curso empuja a todos en la misma dirección?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con tasas de respuesta iguales** no se recorta nada y las dos cotas coinciden con la diferencia simple. Eso no prueba que se hayan ido las mismas personas: ve [[perdidos|casos perdidos]].
- **Con un resultado de sí o no** casi todos están empatados y no hay a quién recortar en orden. Existe una versión para ese caso.
- **Si se sortearon conglomerados o estratos,** el recorte tiene que respetarlos, y muchos programas no lo hacen solos.

## En R
```r
lee <- function(y1, y0, n1, n0) {              # respuestas y número de sorteados; se recorta el primero
  q <- round(length(y1) * (1 - (length(y0) / n0) / (length(y1) / n1))); y <- sort(y1); m <- length(y)
  c(baja = mean(y[seq_len(m - q)]), alta = mean(y[(q + 1):m])) - mean(y0)
}
lee(c(4,5,6,6,7,7,8,9,10,12), c(5,5,6,6,6,7,7,8), 12, 12)     # 0.250 1.875
```

## Para el informe
:::anota
"Respondió el 83 % del grupo con programa y el 67 % del otro. {1:Al corregir por esa diferencia}, el efecto estaría {2:entre 0.3 y 1.9 horas}, para quienes habrían respondido en ambos casos."
1 arriba | por qué hay dos números
2 abajo | los dos extremos, y para quién valen
:::

## Dónde leerlo
- <a href="https://blogs.worldbank.org/en/impactevaluations/lee-bounds-in-practice" target="_blank" rel="noreferrer">Lee bounds in practice</a>, blog del Banco Mundial, con un caso paso por paso. En inglés.
- Lee, 2009, "Training, wages, and sample selection", el artículo original. Hay una <a href="https://www.nber.org/system/files/working_papers/w11721/w11721.pdf" target="_blank" rel="noreferrer">versión de trabajo</a> que no se leyó completa.
