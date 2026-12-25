---
en: polychoric correlation
simbolos: []
alias: [correlación policórica, polychoric correlation, correlación tetracórica, tetrachoric correlation, correlación entre preguntas ordinales, variable latente continua]
preguntas: ["¿Puedo usar la correlación común con preguntas de poco, regular y mucho?", "¿Por qué mis correlaciones salen tan bajas?"]
respuesta: "Con pocas opciones de respuesta la correlación común sale más baja que la real. La policórica estima la que habría si la opinión se midiera en una escala continua."
formula: |
  $$\n{1}{0.50}\;\to\;\n{2}{0.33}$$
  1 arriba | la correlación entre las dos opiniones
  2 abajo | la que se ve al preguntar sí o no
  lee | de cero punto cinco a cero punto tres tres.
figura: policorica
confunde:
  - [correlacion, "**\"La correlación baja demuestra que las preguntas no van juntas.\"** Con respuestas de sí o no, una parte de la baja la pone el formato."]
  - [gamma-ordinal, "Gamma describe la tabla tal como está. La policórica supone una opinión continua detrás de cada respuesta."]
---
## La idea
Detrás de "de acuerdo o en desacuerdo" suele haber una opinión que va de a pocos. La pregunta la corta en dos. **Al cortar se pierde información, y la correlación baja.**

La **policórica** parte de una idea: cada respuesta viene de una escala continua con forma de campana, cortada en ciertos puntos. Con los porcentajes de la tabla se estima dónde están los cortes, y después qué correlación produciría justo esa tabla. Con dos opciones en cada pregunta se llama **tetracórica**.

| Opciones | Qué hacer |
|:--|:--|
| 2 a 4 | Policórica si se va a hacer un análisis factorial |
| 5 o 6 | Las dos suelen parecerse, si no hay una opción con casi todos |
| 7 o más | La común basta |

**Se usa sobre todo como paso previo** de un análisis factorial de preguntas con pocas opciones. Con la común, el programa puede juntar preguntas porque son igual de difíciles y no porque midan lo mismo.

## Un ejemplo resuelto
600 personas responden dos preguntas de sí o no. Son datos inventados:

| | Sí a la segunda | No |
|:--|--:|--:|
| Sí a la primera | 200 | 100 |
| No | 100 | 200 |

**La correlación común** entre unos y ceros:
:::anota
$$\frac{\n{1}{200\cdot200}-\n{2}{100\cdot100}}{300\cdot300}=0.33$$
1 arriba | los que coinciden
2 abajo | los que no
:::

**La tetracórica.** Cuando las dos preguntas se cortan por la mitad, hay una fórmula exacta. Si $p$ es la parte que dice sí a las dos, la correlación de fondo es $\operatorname{sen}(2\pi(p-\frac14))$:
$$\operatorname{sen}\bigl(2\pi(0.333-0.25)\bigr)=\operatorname{sen}(30°)=0.50$$

**Las dos son ciertas.** Las respuestas tienen una correlación de 0.33. Las opiniones que habría detrás, de 0.50.

## Problemas
### Correlación de una tabla
De 400 personas, 150 dicen sí a las dos, 150 no a las dos y 50 en cada una de las otras casillas. ¿Cuánto vale la correlación común?
:::respuesta 0.5 0.005
Correcto. La tetracórica sería 0.71.
:::
:::si 0.75
Esa es la parte que coincide.
:::
:::si 0.707
Esa es la tetracórica.
:::
:::pista
$(150^2-50^2)/200^2$.
:::
:::solución
$20\,000/40\,000=0.5$.
:::
### Sin relación
Dos preguntas se cortan por la mitad y no tienen ninguna relación. ¿Qué porcentaje dice sí a las dos?
:::respuesta 25 0.1 %
Correcto. Con $p=0.25$ el seno es cero.
:::
:::si 50
Esos son los que dicen sí a una.
:::
:::si 33.3
Con 33.3 la correlación de fondo ya es 0.5.
:::
:::pista
$0.5\cdot0.5$.
:::
:::solución
25 %.
:::
### ¿Cuál se informa?
Un cuadro muestra la correlación entre dos preguntas de sí o no. El analista quiere poner la tetracórica porque es más alta. ¿Conviene?
:::opciones
- No, en un cuadro descriptivo va lo que se respondió :: Correcto. O mejor, los porcentajes del cruce.
- Sí, porque es la verdadera :: Depende de suponer una opinión continua en forma de campana, que no se ve.
- Sí, si se aclara el nombre :: Aclararlo es necesario, y aun así no es lo que el lector espera.
:::
:::pista
¿Qué supone la tetracórica que no se puede ver?
:::
:::solución
Se usa dentro de un modelo de medida, y se dice. Para describir, el cruce es más claro.
:::

## Cuándo no vale
- **Con categorías sin una escala detrás,** como tener o no tener luz, el supuesto no tiene sentido.
- **Con casillas vacías** el resultado se dispara hacia 1. Con tablas chicas es muy inestable: se recomiendan unas 300 personas.
- **Una tabla de muchas policóricas** puede salir contradictoria, y el programa la ajusta. Conviene leer sus avisos.
- **Si las opiniones están muy inclinadas,** la forma de campana es un mal supuesto.

## En R
```r
tabla <- matrix(c(200, 100, 100, 200), 2)
(200 * 200 - 100 * 100) / 300^2                 # común: 0.333
sin(2 * pi * (200 / 600 - 1 / 4))               # tetracórica: 0.5
# psych::tetrachoric(tabla); psych::polychoric(base) para varias preguntas
```

## Para el informe
"Como las preguntas tienen tres opciones, el análisis factorial se hizo sobre correlaciones policóricas."

## Dónde leerlo
<a href="https://en.wikipedia.org/wiki/Polychoric_correlation" target="_blank" rel="noreferrer">Wikipedia</a> resume el supuesto, sus usos en escalas y los programas que la calculan. En inglés.
