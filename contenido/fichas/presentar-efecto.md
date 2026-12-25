---
en: communicating effect sizes, number needed to treat
simbolos: ["p_1", "p_0", NNT]
alias: [comunicar resultados, comunicación de resultados, número necesario a tratar, number needed to treat, NNT, puntos porcentuales, interpretación del efecto, magnitud]
preguntas: ["¿Cómo le cuento este resultado a alguien que no sabe estadística?", "¿0.15 desviaciones estándar es mucho o poco?"]
respuesta: "Es decir el mismo resultado en una unidad que el lector pueda imaginar, con su punto de partida, su margen y algo conocido con que compararlo."
formula: |
  $$\text{participantes por cada resultado}=\frac1{\n{1}{p_1}-\n{2}{p_0}}$$
  1 arriba | la parte que lo logra con programa
  2 abajo | la parte que lo habría logrado igual
  lee | uno dividido entre la diferencia de las dos proporciones.
figura: presentar-efecto
confunde:
  - [log, "**\"Pasar de 20 % a 30 % es una mejora de 10 %.\"** Es falso. Son 10 **puntos porcentuales**, o un aumento de 50 % respecto del punto de partida. Las dos cifras son ciertas y se dicen con su nombre."]
  - [emd, "El efecto mínimo detectable dice qué puede ver un estudio. Que un efecto se detecte no quiere decir que importe, y uno que importa puede no detectarse."]
---
## La idea
"El programa tuvo un efecto de 0.09, significativo al 5 %". Nadie que decida un presupuesto puede usar esa frase. Un mismo resultado se puede decir de varias formas, y conviene elegir la que su lector entienda **sin que parezca más grande ni más chico**.

Con programa consigue empleo el 45 %; sin él, el 36 %:

| Forma | Frase | Cuidado |
|---|---|---|
| Puntos porcentuales | 9 puntos más | Decir "puntos", no "por ciento" |
| Porcentaje de aumento | 25 % más | Suena grande si se parte de poco. Va siempre con el 36 % |
| De cada 100 | De cada 100 participantes, 9 consiguieron empleo gracias al programa | No se sabe cuáles 9 |
| Participantes por resultado | Un empleo adicional por cada 11 participantes | Es un promedio |

:::anota
$$\frac1{\n{1}{0.45}-\n{2}{0.36}}=\n{3}{11.1}$$
1 arriba | con programa
2 abajo | sin programa
3 arriba | participantes por cada empleo adicional
:::

- $p_1,\;p_0$ | **La proporción que logra el resultado** con programa y sin él. |

### Resultados sin una unidad conocida
Los puntajes de una prueba o de una escala no significan nada para quien no la conoce. Se usa el [[tamano-efecto|tamaño del efecto en desviaciones estándar]], y después se traduce:

- **En posiciones.** Un efecto de 0.15 desviaciones lleva a un alumno del medio del puesto 50 al 56 de cada 100. Con 0.5 llegaría al 69.
- **Con lo que se avanza sin programa.** Si en un año normal los alumnos avanzan 0.40, un efecto de 0.10 es la cuarta parte de un año. Úsalo con cuidado: ve los límites.
- **Con otras evaluaciones.** Matthew Kraft reunió 1942 efectos de 747 experimentos en educación. La mediana fue 0.10 desviaciones. Propuso llamar grande a un efecto de 0.20 o más, y chico a uno menor de 0.05. En países en desarrollo la mediana también fue 0.10.

La escala antigua de 0.2, 0.5 y 0.8 para "chico, mediano y grande" exige demasiado a un programa social.

## Un ejemplo resuelto
Un programa sube la nota 6 puntos. La desviación estándar es 40 y el intervalo va de 1 a 11.

1. **El número con su unidad:** 6 puntos en una prueba donde el promedio es 300.
1. **Estandarizado:** $6/40=0.15$ desviaciones.
1. **Una traducción:** el alumno del medio pasa del puesto 50 al 56 de cada 100.
1. **El margen:** puede haber sido tan poco como 1 punto o tanto como 11.
1. **Una comparación:** es algo más que la mediana de otros programas educativos, 0.10.
1. **El costo:** 25 soles por alumno.

Las seis cosas caben en tres frases, y ninguna es "estadísticamente significativo".

## Problemas
### Participantes por resultado
Con programa se vacuna el 80 %. Sin él, el 75 %. ¿Cuántos participantes hacen falta por cada niño vacunado adicional?
:::respuesta 20
Correcto.
:::
:::si 5
Esos son los puntos de diferencia. Falta calcular uno entre 0.05.
:::
:::si 1.25
Dividiste entre 0.80. El 75 % se habría vacunado igual.
:::
:::pista
$1/(0.80-0.75)$.
:::
:::solución
$1/0.05=20$. Si atender a cada uno cuesta 10 soles, cada vacunado adicional cuesta 200, no 12.50.
:::
### Puntos y porcentajes
La anemia baja de 40 % a 34 %. ¿De cuánto por ciento es la reducción respecto del punto de partida?
:::respuesta 15 %
Correcto. También son 6 puntos porcentuales.
:::
:::si 6
Esos son puntos porcentuales.
:::
:::si 17.6
Dividiste entre 34. El punto de partida es 40.
:::
:::pista
$6/40$.
:::
:::solución
$6/40=0.15$. La frase completa es "bajó 6 puntos, de 40 % a 34 %".
:::
### Frase que no exagera
El efecto es de 3 puntos, con intervalo de $-1$ a $7$. ¿Qué frase es correcta?
:::opciones
- El resultado va desde una baja de 1 punto hasta una subida de 7: con estos datos no se puede asegurar que haya mejorado :: Correcto. Da el rango y dice qué no se sabe.
- El programa no tuvo efecto :: El intervalo incluye el cero y también el 7. No se demostró que no haya efecto.
- El programa mostró una tendencia positiva de 3 puntos :: "Tendencia" sugiere un hallazgo que los datos no permiten afirmar.
:::
:::pista
¿Qué valores siguen siendo posibles?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Traducir a "meses" o "años de aprendizaje"** suena claro y es poco fiable. Pane y Baird, de RAND, mostraron que según el método un mismo efecto equivale a entre 5 y 15 semanas, y que en secundaria salen cifras absurdas.
- **Uno de cada 11** no quiere decir que a los otros 10 no les sirvió en nada. Se cuenta solo ese resultado.
- **Un efecto chico puede valer mucho** si el programa es barato o llega a millones. Un efecto grande puede no convenir si cuesta demasiado: ve [[costo-efectividad|costo-efectividad]].
- **Las comparaciones con otros estudios** solo sirven si midieron algo parecido. Las pruebas hechas por los propios autores dan efectos mucho mayores que las pruebas generales.
- **Palabras como "probable"** necesitan su número al lado: [[palabras-probabilidad]].
- **Para saber cuántos casos evitaría un programa en toda la población** hace falta también cuánta gente está expuesta: [[fraccion-atribuible]].

## En R
```r
frases <- function(p1, p0) c(puntos = 100 * (p1 - p0), aumento = 100 * (p1 - p0) / p0, por_resultado = 1 / (p1 - p0))
round(frases(0.45, 0.36), 1)              # 9, 25 y 11.1
round(100 * pnorm(c(0.10, 0.15, 0.50)))   # puesto del alumno del medio: 54, 56 y 69
```

## Para el informe
:::anota
"De cada 100 jóvenes que llevaron el curso, 45 consiguieron empleo. {1:Sin el curso lo habrían conseguido 36}. {2:La diferencia, de 9, puede estar entre 4 y 14}."
1 arriba | el punto de partida, siempre
2 abajo | el margen, en la misma unidad
:::

## Dónde leerlo
- Kraft, 2020, <a href="https://vincentbagilet.github.io/metrics_m2/content/assignments/papers/kraft_2020.pdf" target="_blank" rel="noreferrer">Interpreting effect sizes of education interventions</a>, en inglés, con las cifras de referencia y los precios por alumno.
- Lipsey y otros, 2012, <a href="https://ies.ed.gov/use-work/resource-library/report/technical-methods-report/translating-statistical-representation-effects-education-interventions-more-readily-interpretable" target="_blank" rel="noreferrer">Translating the statistical representation of the effects of education interventions</a>, en inglés. Explica cada traducción paso por paso.
- Pane y Baird, 2019, <a href="https://www.rand.org/blog/2019/07/research-rigor-is-undermined-by-translating-into-years.html" target="_blank" rel="noreferrer">comentario sobre los "años de aprendizaje"</a>, RAND, en inglés.
- La mediana en países en desarrollo está en <a href="https://www.cgdev.org/blog/how-big-are-impacts-international-education-interventions" target="_blank" rel="noreferrer">una entrada del Center for Global Development</a>, en inglés.
