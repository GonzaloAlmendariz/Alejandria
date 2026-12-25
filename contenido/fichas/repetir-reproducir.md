---
en: repeatability and reproducibility, gauge R&R
simbolos: []
alias: [repetibilidad, reproducibilidad de una medición, gauge R&R, gage R&R, estudio R&R, variación del medidor, error de medición entre operadores, componentes de varianza]
preguntas: ["¿La diferencia viene del instrumento o de quien mide?", "¿Mi medición es lo bastante precisa?"]
respuesta: "Separa el error de medir en dos: lo que cambia si la misma persona repite y lo que cambia de una persona a otra. Cada parte se corrige distinto."
formula: |
  $$\sigma^2_{\text{medir}}=\n{1}{\sigma^2_{\text{repetir}}}+\n{2}{\sigma^2_{\text{personas}}}$$
  1 arriba | la misma persona mide otra vez
  2 abajo | mide otra persona
  lee | la varianza de medir es la de repetir más la que hay entre personas que miden.
confunde:
  - [analisis-reproducible, "Usa la misma palabra para otra cosa: que otro pueda rehacer un análisis con los mismos datos."]
  - [limites-acuerdo, "Compara dos formas de medir y dice cuánto se apartan. Aquí se averigua de dónde viene el error."]
  - [icc, "Es la parte de la variación que corresponde a los grupos. Con esa misma cuenta se resume qué tan buena es una medición."]
---
## La idea
Se mide la talla de niños en sus casas. La cifra cambia por tres razones: los niños son distintos, la misma persona no lee dos veces lo mismo y cada persona tiene su manera de medir. Solo la primera interesa.

**Para separarlas se hace una prueba antes del campo:** varias personas miden a los mismos niños, dos veces cada una, sin ver la medida anterior.

| Lo que varía | Se llama | Cómo se reduce |
|:--|:--|:--|
| La misma persona, al repetir | Repetibilidad | Mejor instrumento, o medir dos veces y promediar |
| De una persona a otra | Reproducibilidad | Capacitación y un procedimiento común |

**Promediar dos medidas de la misma persona no quita su costumbre.** Si alguien siempre lee medio centímetro de más, el promedio también.

## Un ejemplo resuelto
Cuatro personas miden a los mismos 10 niños, dos veces cada una. Con datos inventados:

- Al repetir, la misma persona varía con una desviación de 0.4 cm.
- Los promedios de cada una, con sus 20 medidas, son 101.0, 101.4, 100.6 y 101.0 cm.

La varianza de esos cuatro promedios es 0.107. Una parte es azar de repetir, y se descuenta:
:::anota
$$\sigma^2_{\text{personas}}=0.107-\frac{\n{1}{0.4^2}}{\n{2}{20}}=0.099$$
1 arriba | la varianza de repetir
2 abajo | las medidas de cada promedio
:::
:::anota
$$\sqrt{\n{1}{0.16}+\n{2}{0.099}}=0.51\text{ cm}$$
1 arriba | repetir
2 abajo | personas
:::

**¿Es mucho?** Entre niños de la misma edad la talla varía unos 4 cm. La medición aporta $0.259/(16+0.259)=1.6$ % de la variación. Para una encuesta alcanza. Para saber si un niño creció 1 cm en un mes, no.

## Problemas
### Error total de medir
Al repetir, la desviación es de 0.6 unidades. Entre personas, de 0.8. ¿Cuál es la desviación total de medir?
:::respuesta 1 0
Correcto.
:::
:::si 1.4
Sumaste las desviaciones. Lo que se suma son las varianzas.
:::
:::si 0.7
Eso es el promedio de las dos.
:::
:::pista
$\sqrt{0.6^2+0.8^2}$.
:::
:::solución
$\sqrt{0.36+0.64}=1$.
:::
### Medir dos veces
La desviación al repetir es de 3 puntos y entre evaluadores, de 4. Cada caso lo mide dos veces el mismo evaluador y se promedia. ¿Cuál es la desviación del resultado?
:::respuesta 4.53 0.01 puntos
Correcto. Bajó poco: de 5 a 4.5.
:::
:::si 3.54
Dividiste todo entre dos. Lo del evaluador no baja, porque es el mismo.
:::
:::si 5
Esa es la de una sola medida.
:::
:::pista
Solo la varianza de repetir se divide entre 2.
:::
:::solución
$\sqrt{16+9/2}=\sqrt{20.5}=4.53$. Con dos evaluadores distintos serían $\sqrt{25/2}=3.54$.
:::
### Una varianza negativa
La varianza entre los promedios de los medidores es 0.02 y lo que se descuenta por repetir es 0.03. Sale −0.01. ¿Qué se informa?
:::opciones
- Que no se ve diferencia entre medidores, con una varianza de cero :: Correcto. Los promedios se parecen incluso más de lo que haría el azar.
- Que hay un error en la cuenta :: Puede pasar sin error cuando la diferencia real es pequeña y hay pocos medidores.
- Que los medidores se compensan entre sí :: Una varianza no puede ser negativa. Es solo el azar de la estimación.
:::
:::pista
¿Qué pasa si los medidores son casi iguales?
:::
:::solución
Se escribe cero y se dice con cuántas personas se estimó. Con tres o cuatro medidores, esta varianza se conoce muy mal.
:::

## Cuándo no vale
- **Si se puede recordar la primera medida,** la segunda se le parece demasiado. Se mezcla el orden y se esconde lo anotado.
- **No detecta un error común.** Si todos usan un tallímetro mal armado, coinciden y se equivocan. Eso se ve contra un valor conocido.
- **Con categorías** en lugar de números se usa [[kappa]].
- **Puede haber una tercera parte:** personas que miden distinto solo a algunos niños, como los más inquietos.

## En R
```r
prom <- c(101.0, 101.4, 100.6, 101.0); rep2 <- 0.4^2
per2 <- max(0, var(prom) - rep2 / 20); per2             # 0.099
sqrt(rep2 + per2)                                       # 0.51 cm
# desde la base: lme4::lmer(talla ~ 1 + (1 | nino) + (1 | persona), base)
```

## Para el informe
"Antes del campo, cuatro medidores midieron dos veces a los mismos 10 niños. El error de medición fue de 0.5 cm, repartido entre la lectura y las diferencias entre medidores."

## Dónde leerlo
El manual del NIST calcula la <a href="https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc441.htm" target="_blank" rel="noreferrer">repetibilidad</a> y la <a href="https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc442.htm" target="_blank" rel="noreferrer">reproducibilidad</a> con ejemplos, uno de ellos con varianza negativa. En inglés.
