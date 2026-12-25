---
en: split-plot design
simbolos: []
alias: [parcelas divididas, split-plot, split plot, factor difícil de cambiar, dos tamaños de unidad, sorteo en dos niveles de unidad, parcela grande y subparcela]
preguntas: ["Un cambio se hace por oficina y otro por ventanilla. ¿Cómo lo analizo?", "¿Por qué un efecto igual de grande tiene un margen mucho mayor?"]
respuesta: "Un cambio se sortea entre oficinas y otro dentro de cada oficina. Cada uno se compara con su propia variación, y el de las oficinas queda con mucho menos precisión."
confunde:
  - [unidad-experimento, "Allí hay un solo cambio y una sola unidad. Aquí hay dos cambios y cada uno tiene la suya."]
  - [bloques, "Para el cambio que se sortea adentro, la oficina es un bloque. Para el otro, es el caso."]
  - [sorteo-dos-niveles, "También sortea en dos pasos, para medir cuánto le llega el efecto a quien no participó."]
---
## La idea
Se prueban dos cosas en 8 oficinas: un **horario ampliado** y un **formulario nuevo**. El horario es de toda la oficina. El formulario puede cambiar de una ventanilla a otra.

Se hacen dos sorteos: 4 de las 8 oficinas reciben el horario, y en cada oficina, una de las dos ventanillas recibe el formulario.

| Cambio | Se sortea entre | Casos | Se compara con |
|:--|:--|--:|:--|
| Horario | Oficinas | 8 | Lo que varía una oficina de otra |
| Formulario | Ventanillas de una oficina | 16, en 8 parejas | Lo que varía dentro de la oficina |

**Son dos experimentos en uno, con dos márgenes de error.** El formulario se mide con mucha precisión, porque las dos ventanillas comparten oficina. El horario, con poca.

Viene del campo: el riego se decide por parcela grande y la semilla, por pedazo. Aparece cada vez que **algo es difícil de cambiar** y se deja fijo un tiempo.

## Un ejemplo resuelto
Satisfacción promedio por ventanilla, con datos inventados:

| Horario | Formulario de siempre | Formulario nuevo |
|:--|:--|:--|
| Ampliado | 70, 62, 78, 66 | 74, 67, 81, 70 |
| Normal | 64, 72, 58, 66 | 67, 77, 62, 70 |

**Formulario.** En cada oficina, el nuevo menos el de siempre: 4, 5, 3, 4, 3, 5, 4 y 4. Promedio: 4.
**Horario.** Las oficinas con ampliado promedian 71 y las otras, 67. Diferencia: 4.
:::anota
$$\text{formulario: }4\pm\n{1}{0.7}\qquad\text{horario: }4\pm\n{2}{10.8}$$
1 arriba | dentro de la oficina
2 abajo | entre oficinas
:::

**El mismo efecto de 4 puntos** es muy claro en uno y no se distingue de cero en el otro. Quien analiza las 16 ventanillas como si fueran independientes les da el mismo margen a los dos, y se equivoca en ambos.

## Problemas
### Casos para el horario
Se sortea un horario entre 10 locales y, en cada local, un cartel entre 4 cajas. ¿Cuántos casos tiene la prueba del horario?
:::respuesta 10 0
Correcto.
:::
:::si 40
Esas son las cajas. El horario fue el mismo en las cuatro de un local.
:::
:::si 5
Esos son los locales de cada lado.
:::
:::pista
¿Entre qué se sorteó el horario?
:::
:::solución
Son 10 locales, con 8 grados de libertad. Más cajas por local no lo mejoran mucho.
:::
### Error dentro de la oficina
En 9 oficinas, la diferencia entre ventanillas con y sin cambio tiene una desviación de 6 puntos. ¿Cuál es el error estándar de la diferencia promedio?
:::respuesta 2 0 puntos
Correcto.
:::
:::si 6
Esa es la desviación de una oficina.
:::
:::si 1.41
Dividiste entre las 18 ventanillas. Hay 9 diferencias.
:::
:::pista
$6/\sqrt9$.
:::
:::solución
$6/3=2$. Es una prueba pareada: cada oficina aporta una diferencia.
:::
### Reparto de los cambios
Hay dos cambios. Interesa medir con más precisión el efecto del mensaje que el del local remodelado. ¿Cómo se sortean?
:::opciones
- La remodelación entre locales y el mensaje dentro de cada local :: Correcto. Lo que se sortea adentro se mide mejor, y además un local no se puede remodelar a medias.
- Los dos entre locales :: El mensaje perdería la ventaja de compararse dentro de un mismo local.
- El mensaje entre locales y la remodelación adentro :: Deja lo que más interesa con el margen mayor.
:::
:::pista
¿Dónde varía menos el resultado, entre locales o dentro de uno?
:::
:::solución
La interacción entre los dos cambios también se mide con el margen de adentro.
:::

## Cuándo no vale
- **Si los dos cambios se pueden sortear entre las mismas unidades,** es un experimento cruzado normal: [[dos-niveles]].
- **Si el formulario de una ventanilla influye en la otra,** la comparación de adentro se contamina: [[derrames]].
- **La base no dice cómo se sorteó.** Una tabla con 16 filas es igual en los dos casos. Hay que preguntarlo.
- **Con pocas oficinas** el cambio grande casi no se puede evaluar. Conviene presentarlo como descriptivo.

## En R
```r
d <- expand.grid(oficina = factor(1:8), forma = c("antes", "nuevo"))
d$horario <- rep(rep(c("ampliado", "normal"), each = 4), 2)
d$y <- c(70,62,78,66, 64,72,58,66, 74,67,81,70, 67,77,62,70)
summary(aov(y ~ horario * forma + Error(oficina), d))
# horario: F = 0.82 con 1 y 6; forma: F = 192 con 1 y 6
```

## Para el informe
"El horario se sorteó entre 8 oficinas y el formulario, entre las ventanillas de cada una. Por eso el efecto del formulario se estima con más precisión que el del horario."

## Dónde leerlo
El libro de <a href="https://people.math.ethz.ch/~meier/teaching/anova/split-plot-designs.html" target="_blank" rel="noreferrer">Lukas Meier</a> muestra cómo un análisis simple encuentra un efecto que no está. El <a href="https://www.itl.nist.gov/div898/handbook/pri/section5/pri55.htm" target="_blank" rel="noreferrer">manual del NIST</a> da un caso de fábrica. En inglés.
