---
en: income brackets, unfolding brackets
simbolos: ["p_j", "m_j"]
alias: [ingreso por tramos, tramos de ingreso, rangos de ingreso, preguntas en cascada, unfolding brackets, income brackets, marca de clase, datos agrupados]
preguntas: ["¿Qué hago si no quieren decir cuánto ganan?", "¿Cómo calculo el promedio con tramos?"]
respuesta: "Si la persona no da el monto, se le pregunta varias veces si gana más o menos que una cifra. Queda un tramo, que permite estimar un promedio."
formula: |
  $$\bar y\approx\sum_j\n{1}{p_j}\,\n{2}{m_j}$$
  1 abajo | parte de la gente en ese tramo
  2 arriba | un ingreso típico del tramo
  lee | la suma de cada parte por el ingreso típico de su tramo.
figura: ingreso-tramos
confunde:
  - [rangos-respuesta, "**\"Preguntar por tramos o por monto da el mismo promedio.\"** Es falso: el tramo de arriba no tiene techo y hay que suponerle un valor. En la otra ficha los rangos cambian lo que la gente contesta. Aquí se usan porque sin ellos muchos no contestan nada."]
---
## La idea
"¿Cuánto ganó el mes pasado?" Unos no saben y otros no quieren. Si se deja así, queda un vacío.

**Se pregunta en cascada,** solo a quien no dio el monto:

1. ¿Fue más de 2000 soles? Sí.
1. ¿Más de 4000? No.
1. ¿Más de 3000? No.

Queda entre 2000 y 3000. **Con $k$ preguntas se separan $2^k$ tramos:** tres preguntas, ocho tramos.

**Cuánto ayuda.** Una revisión de la Oficina del Censo de Estados Unidos cuenta que, en las preguntas sobre ingresos de ahorros e inversiones, los tramos suelen dejar los vacíos totales **por debajo del 10 %**. En la encuesta de empleo de ese país faltaba entre el 20 % y casi el 50 % según el tipo de ingreso.

**La primera cifra arrastra.** Si se empieza por 5000, la gente termina en tramos más altos que si se empieza por 1000. **La primera cifra se sortea** entre dos o tres.

**Primero, siempre el monto.** Si los tramos se ofrecen de entrada, los encuestadores dejan de insistir en el monto. En una encuesta de Estados Unidos los montos exactos bajaron mucho al agregar los tramos.

## Un ejemplo resuelto
Son datos inventados, en soles al mes:

| Tramo | Parte | Ingreso típico |
|:--|--:|--:|
| 0 a 1000 | 30 % | 500 |
| 1000 a 2000 | 50 % | 1500 |
| 2000 a más | 20 % | 3000 |

:::anota
$$0.3\cdot500+0.5\cdot1500+0.2\cdot\n{1}{3000}=1500$$
1 arriba | este número es un supuesto
:::
**El promedio es 1500 soles.** En los dos primeros tramos se usa la mitad. El último no tiene techo: se usa el promedio de los que sí dieron su monto y ganan más de 2000.

**Si fuera 5000 en vez de 3000,** el promedio subiría a 1900. Por eso se informa qué valor se puso. La mediana no depende de él: está entre 1000 y 2000 en los dos casos.

## Problemas
### Promedio con dos tramos
El 40 % gana entre 0 y 1000 soles, y el 60 %, entre 1000 y 3000. Con la mitad de cada tramo, ¿cuál es el promedio?
:::respuesta 1400 soles
Correcto.
:::
:::si 1250
Promediaste las dos mitades por igual. En el segundo tramo hay más gente.
:::
:::si 2200
Usaste el límite de arriba de cada tramo.
:::
:::pista
Las mitades son 500 y 2000.
:::
:::solución
$$0.4\cdot500+0.6\cdot2000=1400$$
:::
### Preguntas de una cascada
Se quieren separar 16 tramos con preguntas de "más o menos que". ¿Cuántas hace falta hacerle a cada persona?
:::respuesta 4
Correcto.
:::
:::si 15
Son las cifras que separan los tramos. Cada persona solo escucha las que siguen su camino.
:::
:::si 8
Dividiste entre 2 una vez. Cada pregunta vuelve a partir a la mitad.
:::
:::pista
2, 4, 8, y falta una.
:::
:::solución
$$2^4=16$$
:::
### Tramo de arriba con mucha gente
En una zona de oficinas, el 45 % cae en "más de 5000". ¿Qué problema hay?
:::opciones
- El promedio depende de lo que se suponga para casi la mitad :: Correcto. Hacen falta más cortes arriba. Se ve en el piloto.
- Ninguno, se usa 5000 :: Es el mínimo de ese grupo. El promedio saldría bajo.
- Hay que quitar a ese 45 % :: Son justo los que más ganan.
:::
:::pista
¿De cuánta gente no se conoce el techo?
:::
:::solución
La primera. Mientras tanto, se informa la mediana si cae en un tramo cerrado.
:::

## Cuándo no vale
- **La mitad del tramo no es lo típico.** Si la mayoría gana el sueldo mínimo, el ingreso típico de su tramo es ese.
- **Ingresos de un hogar con varias personas.** Un tramo para todo el hogar esconde a quien trabaja por días. Se pregunta persona por persona.
- **Se mide desigualdad.** Los tramos borran las diferencias dentro de cada uno y el resultado sale más parejo.
- **Los tramos cambian de un año a otro.** Con inflación hay que moverlos, y entonces se comparan montos y no tramos.

## En R
```r
c(ejemplo = sum(c(.3, .5, .2) * c(500, 1500, 3000)), con_5000 = sum(c(.3, .5, .2) * c(500, 1500, 5000)))   # 1500 1900
sum(c(.4, .6) * c(500, 2000))      # 1400
log2(16)                           # 4
```

## Para el informe
:::anota
"El 71 % dio su ingreso exacto y {1:otro 21 %, por tramos}. {2:La primera cifra se sorteó entre 1500 y 3000 soles}. {3:Al tramo sin techo se le asignó 6200, el promedio de quienes dieron monto ahí}."
1 arriba | cuántos se recuperaron
2 abajo | para no arrastrar a nadie
3 abajo | el supuesto, a la vista
:::

## Dónde leerlo
- <a href="https://www.census.gov/content/dam/Census/library/working-papers/2001/adrm/rsm2001-03.pdf" target="_blank" rel="noreferrer">Moore y Loomis (2001)</a>, abierto y en inglés. Qué se sabe de los tramos y una alternativa.
- <a href="https://nber.org/papers/t0219" target="_blank" rel="noreferrer">Hurd (1998)</a>, resumen abierto y en inglés. Cómo arrastra la primera cifra.
