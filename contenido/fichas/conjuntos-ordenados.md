---
en: ranked set sampling
simbolos: [m, "σ²"]
alias: [muestreo por conjuntos ordenados, muestra de conjuntos ordenados, ordenar a ojo, muestreo con orden previo, ranked set sampling, RSS]
preguntas: ["Medir cuesta mucho pero ordenar a ojo es fácil, ¿sirve?", "¿Cómo mido menos parcelas con el mismo error?", "¿Qué pasa si me equivoco al ordenar?"]
respuesta: "Es ordenar a ojo grupos chicos sorteados y medir solo una unidad de cada grupo, siempre de un puesto distinto. Da menos error con las mismas mediciones."
formula: |
  $$V(\bar y)=\frac1{\n{1}{m}}\Bigl[\n{2}{\sigma^2}-\n{3}{\frac1m\sum_r(\mu_r-\mu)^2}\Bigr]$$
  1 abajo | unidades medidas
  2 arriba | la varianza de siempre
  3 abajo | cuánto difieren entre sí los puestos
  lee | la varianza de una muestra simple, menos lo que ya se sabe por el orden.
figura: conjuntos-ordenados
confunde:
  - [dos-fases, "**\"Se elige a ojo, así que no es una muestra al azar.\"** Es falso. Los grupos se sortean y el puesto se decide antes. El ojo solo ordena. En la otra ficha se mide algo barato a muchos, con un número. Aquí basta con saber cuál es mayor."]
---
## La idea
Pesar la cosecha de una parcela toma medio día. Pero un agricultor mira tres parcelas y dice de inmediato cuál rinde más.

**Cómo se hace,** con grupos de tres:
1. Se sortean tres grupos de tres parcelas.
2. Cada grupo se ordena a ojo, de menor a mayor.
3. Del primer grupo se mide la menor. Del segundo, la del medio. Del tercero, la mayor.
4. Se promedian las tres. Se repite todo hasta tener la muestra que hace falta.

Se vieron nueve y se midieron tres. **La muestra tiene siempre una chica, una mediana y una grande,** y por eso el promedio varía menos.

**La ganancia tiene un máximo.** Con grupos de $m$, equivale como mucho a multiplicar la muestra por $(m+1)/2$: el doble con grupos de tres.

**Si se ordena mal, no hay sesgo.** Solo se pierde ganancia. En el peor caso queda como una muestra simple.

## Un ejemplo resuelto
Con cuatro casas que gastan 2, 4, 6 y 8. Se sortea una pareja y se mide la que parece gastar menos. Se sortea otra pareja y se mide la que parece gastar más.
:::anota
$$\frac{\n{1}{3.33}+\n{2}{6.67}}2=5$$
1 arriba | en promedio, la menor de una pareja
2 abajo | en promedio, la mayor
:::
Acierta en promedio: 5 es la media real. El error estándar es 1.05. Midiendo dos casas sorteadas sin más, es 1.29.

**Con datos reales.** En un estudio de forraje, la varianza del promedio pasó de 4.55 con una muestra simple a 2.18 con grupos ordenados: menos de la mitad, con las mismas mediciones.

## Problemas
### Mediciones que se ahorran
Con una muestra simple harían falta 50 mediciones. ¿Cuántas bastan con grupos de 4, en el mejor caso?
:::respuesta 20
Correcto.
:::
:::si 12.5
Dividiste entre 4. La ganancia máxima es $(4+1)/2$.
:::
:::si 10
Dividiste entre 5. Falta la mitad.
:::
:::pista
$(4+1)/2=2.5$.
:::
:::solución
$$\frac{50}{2.5}=20$$
Se miden 20 y se miran 80.
:::
### Orden dudoso
En una de las provincias el que ordena no conoce el cultivo y acierta poco. ¿Qué se hace con esos datos?
:::opciones
- Se usan igual, y se espera menos ganancia ahí :: Correcto. El promedio sigue acertando. Solo se parece más a una muestra simple.
- Se descartan :: No hay sesgo. Se perderían mediciones buenas.
- Se cambia el orden después de medir :: El puesto se decide antes de medir. Cambiarlo después sí mete sesgo.
:::
:::pista
¿Cómo quedaría la muestra si se ordenara al azar?
:::
:::solución
La primera. Ordenar al azar es lo mismo que sortear una de cada grupo.
:::

## Cuándo no vale
- **Mirar cuesta casi lo mismo que medir.** Si hay que viajar a cada parcela, ver nueve para medir tres no ahorra.
- **Grupos grandes.** Ordenar ocho a ojo es difícil. Se usan grupos de 2 a 5.
- **Se elige al que "se ve típico".** Eso ya es una muestra a criterio. El puesto se fija antes.
- **Encuestas a personas.** Casi nunca se puede ordenar a la gente a la vista, y puede ser ofensivo. Se usan [[estratos|estratos]].
- **Hay un número barato de todas las unidades,** como una imagen de satélite. Se aprovecha mejor con [[estimador-regresion|regresión]] o estratos.

## En R
```r
y <- c(2, 4, 6, 8); s <- combn(4, 2)
menor <- apply(matrix(y[s], 2), 2, min); mayor <- apply(matrix(y[s], 2), 2, max)
v <- outer(menor, mayor, "+") / 2                          # las 36 muestras posibles
round(c(media = mean(v), EE = sqrt(mean((v - 5)^2)), simple = sqrt(5 / 2 * 2 / 3)), 2)    # 5.00 1.05 1.29
```

## Para el informe
:::anota
"Se sortearon 180 parcelas {1:en grupos de tres}. Un técnico las ordenó por su rendimiento aparente y se pesó {2:una por grupo, de un puesto fijado antes}. Se midieron 60. {3:Los errores de orden no sesgan el promedio}."
1 arriba | el sorteo
2 abajo | la regla que evita elegir a gusto
3 abajo | la duda que tendrá el lector
:::

## Dónde leerlo
- <a href="https://clu-in.org/conf/tio/ISM1/EPA-ranked-sampling-guidance-1995.pdf" target="_blank" rel="noreferrer">Guía de la EPA de Estados Unidos (1995)</a>, abierta y en inglés. El procedimiento, la ganancia máxima y varios estudios de campo, entre ellos el de forraje.
