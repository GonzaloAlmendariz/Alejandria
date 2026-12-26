---
en: likely voter model, turnout probability weighting
simbolos: []
alias: [votante seguro, modelo de votante probable, participación electoral, ausentismo, likely voter, turnout model]
preguntas: ["¿Cómo sé quién irá a votar de verdad?", "¿Se cuenta igual a quien quizá no vote?"]
respuesta: "Es alguien que, por lo que contesta, tiene mucha posibilidad de ir a votar. A cada entrevistado se le da un peso según esa posibilidad, en vez de creerle."
formula: |
  $$\frac{\sum v\,\n{2}{y}}{\sum\n{1}{v}}$$
  1 abajo | probabilidad de que vaya a votar
  2 arriba | 1 si elige esa opción
  lee | el porcentaje es la suma de las probabilidades de quienes eligen la opción, entre la suma de todas.
figura: votante-probable
confunde:
  - [voto-valido, "**\"Dijo que irá a votar, se le cuenta entero.\"** Es falso: de los que lo aseguran, una parte no va. En la otra ficha se decide qué respuestas entran abajo en la división. Aquí, cuánto pesa cada persona."]
---
## La idea
Una elección la deciden los que van. Una encuesta entrevista también a los que se quedarán en casa, y ellos no suelen preferir lo mismo.

**Preguntar "¿irá a votar?" no alcanza.** Es lo que se debe contestar. El Pew Research Center comparó lo que dijeron sus entrevistados en Estados Unidos, en 2014, con el registro oficial de quién votó:

| Dijo que... | De cada 100 inscritos | Votó de verdad |
|:--|--:|--:|
| Seguro votará | 70 | 77 % |
| Probablemente votará | 20 | 36 % |
| Probablemente no | 7 | 13 % |
| Seguro que no | 2 | 15 % |

Hasta de los que aseguraban que no, algunos fueron.

**Hay dos maneras de usarlo:**

- **Corte.** Se queda solo con los más seguros. Es simple, y bota a gente que sí irá.
- **Peso.** Cada persona cuenta según su probabilidad. Usa a todos.

**Preguntas que ayudan más que la intención:** si votó la última vez, si sabe dónde le toca, cuánto sigue la campaña. Lo que más mejoró las cuentas de Pew fue el historial oficial de voto.

**En el Perú el voto es obligatorio y hay multa,** así que va más gente. Igual falta una parte, y es distinta según la edad, la zona y la distancia al local.

## Un ejemplo resuelto
Son datos inventados, con probabilidades parecidas a las de arriba:

| Dice que... | Personas | Va de verdad | Elige A |
|:--|--:|--:|--:|
| Seguro va | 700 | 77 % | 45 % |
| Quizá | 200 | 36 % | 60 % |
| No cree | 100 | 13 % | 65 % |

Contando a todos igual, A tiene 50 %. Con el peso de cada grupo:
:::anota
$$\frac{\n{1}{539\cdot0.45+72\cdot0.60+13\cdot0.65}}{\n{2}{539+72+13}}=47.1\,\%$$
1 arriba | votos que se esperan para A
2 abajo | gente que se espera que vaya
:::
**A baja tres puntos.** Sus simpatizantes están menos decididos a ir.

Usando solo a los que dicen "seguro", saldría 45 %, más abajo todavía.

## Problemas
### Votos esperados
De 400 personas que dicen "seguro voy", va el 80 %. De 100 que dicen "quizá", va el 40 %. ¿Cuántas personas se espera que voten?
:::respuesta 360
Correcto.
:::
:::si 400
Contaste solo a los seguros, y a todos.
:::
:::si 300
Promediaste 80 y 40 para los 500. Los grupos no son del mismo tamaño.
:::
:::pista
$400\cdot0.8+100\cdot0.4$.
:::
:::solución
$$320+40=360$$
:::
### Resultado con pesos
Votarán 320 personas del primer grupo, donde el 50 % elige A, y 40 del segundo, donde lo elige el 80 %. ¿Qué porcentaje saca A?
:::respuesta 53.3 0.1
Correcto.
:::
:::si 65
Promediaste 50 y 80 como si fueran grupos iguales.
:::
:::si 50
Ese es solo el primer grupo.
:::
:::pista
$(160+32)/360$.
:::
:::solución
$$\frac{160+32}{360}=53.3\,\%$$
:::
### Dos cifras distintas
Entre todos los entrevistados gana A por 2 puntos. Con el modelo de votante probable gana B por 1. ¿Qué se publica?
:::opciones
- Las dos, y cómo se calculó la probabilidad de votar :: Correcto. La diferencia dice que el resultado depende de quién vaya.
- Solo la segunda, porque es más precisa :: Depende de un supuesto que el lector debe conocer.
- El promedio de las dos :: No describe ni a la población ni a los votantes.
:::
:::pista
¿Qué tendría que pasar para que gane cada uno?
:::
:::solución
La primera. Se agrega con qué participación cambia el ganador.
:::

## Cuándo no vale
- **La elección pasada fue distinta.** Las probabilidades salen de otra votación. Si esta entusiasma más, cambian.
- **No hay registro para comparar.** Donde no se puede verificar quién votó, las probabilidades vienen de otro lugar. Se dice de cuál.
- **Afinar hasta que salga lo esperado.** Con varias maneras de definir "probable" se puede elegir el ganador. En el estudio de Pew, cambiar de método movía la ventaja varios puntos.

## En R
```r
n <- c(700, 200, 100); va <- c(.77, .36, .13); a <- c(.45, .60, .65)
100 * sum(n * a) / sum(n)                                      # 50
round(100 * sum(n * va * a) / sum(n * va), 1)                  # 47.1
```

## Para el informe
:::anota
"Entre todos los entrevistados, {1:A tiene 50 %}. {2:Entre quienes probablemente irán, 47 %}. {3:La probabilidad se estimó con la intención, el voto anterior y la edad}."
1 arriba | la población
2 abajo | los votantes
3 abajo | cómo se pasó de una a otra
:::

## Dónde leerlo
- <a href="https://www.pewresearch.org/wp-content/uploads/2016/01/PM_2016-01-07_likely-voters_FINAL.pdf" target="_blank" rel="noreferrer">Pew Research Center, modelos de votante probable, 2016</a>, abierto, en inglés. Compara varios métodos con el registro oficial.
