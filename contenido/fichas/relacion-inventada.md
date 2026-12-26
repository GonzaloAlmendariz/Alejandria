---
en: spurious correlation from careless respondents, bogus respondents
simbolos: []
alias: [respuestas falsas y correlación, relación espuria por respuestas descuidadas, encuestados falsos, careless responding, spurious association, bogus respondents]
preguntas: ["¿Pueden las respuestas falsas inventar una relación?", "¿Por qué dos cosas raras salen juntas en una encuesta por internet?"]
respuesta: "Es una relación entre dos preguntas que no existe en la gente. Aparece porque un mismo grupo contestó \"sí\" a las dos sin leer."
formula: |
  $$c=\n{1}{f(1-f)}\cdot\n{2}{d_1}\cdot\n{3}{d_2}$$
  1 abajo | mezcla de respuestas falsas y verdaderas
  2 arriba | distancia en la primera pregunta
  3 abajo | distancia en la segunda
  lee | la covarianza inventada es la parte falsa por la verdadera, por la distancia en cada pregunta.
figura: relacion-inventada
apuesta:
  p: "Entre quienes contestan en serio, dos preguntas raras no tienen relación. Se agrega 10 % de gente que marca \"sí\" a casi todo. ¿Qué se verá?"
  o: ["Que quien dice sí a una dice sí a la otra", "Ninguna relación, solo más ruido", "Que quien dice sí a una dice no a la otra"]
  x: "Los que marcan sí a todo caen juntos en las dos preguntas. Como casi nadie más dice sí, son la mitad de los que quedan ahí."
confunde:
  - [respuestas-apuradas, "**\"Contestar sin leer es ruido, y el ruido solo tapa.\"** Es falso cuando la respuesta descuidada tiene una dirección. En la otra ficha se trata de quien marca al azar. Aquí, de quien marca \"sí\" a todo."]
---
## Notación
Una encuesta por internet hace dos preguntas de sí o no: "¿Usa la aplicación X?" y "¿Le robaron la cuenta del banco?". Son datos inventados.

- $f$ | **Parte de las respuestas que es falsa.** | $0.10$
- $p_1,\;p_2$ | **Parte de "sí" entre quienes contestan en serio,** en cada pregunta. | $0.10$ y $0.10$
- $q_1,\;q_2$ | **Parte de "sí" entre las falsas.** | $0.90$ y $0.90$
- $d_1,\;d_2$ | **Distancia** entre las dos partes: $q_1-p_1$ y $q_2-p_2$. | $0.80$ y $0.80$
- $X,\;Y$ | **La respuesta** a cada pregunta: 1 es "sí" y 0 es "no". | $1$ o $0$
- $c$ | **Covarianza** entre las dos preguntas, con todos juntos. | $0.0576$

## Definición y supuestos
1. **Entre quienes contestan en serio, las dos preguntas no tienen relación.**
1. **Dentro de las falsas, tampoco.** Cada una marca "sí" con la misma facilidad en las dos.
1. **No se sabe quién es quién.** Se analiza todo junto.

## Teorema
La covarianza entre las dos preguntas, con todos juntos, es
$$c=f(1-f)\,d_1d_2$$
**No es cero,** aunque sea cero dentro de cada grupo. Solo desaparece si no hay falsas, o si en alguna de las dos preguntas las falsas contestan igual que las demás.

## Demostración
**El plan.** La covarianza es el promedio del producto menos el producto de los promedios. Se calcula cada parte con la mezcla de los dos grupos, y se restan.

### 1. El promedio de cada pregunta
Se juntan los dos grupos, cada uno con su parte. Como $q_1=p_1+d_1$:
$$E(X)=(1-f)p_1+f q_1=p_1+f d_1$$
Con la segunda pregunta pasa lo mismo: $E(Y)=p_2+f d_2$.
:::usa promedio-grupo ficha
El promedio de todos es el promedio de cada grupo, por lo que pesa el grupo.
:::
:::cuenta Con los datos
$0.10+0.10\cdot0.80=0.18$. El 18 % dice "sí" en cada pregunta.
:::
### 2. Los que dicen sí a las dos
$XY$ vale 1 solo si las dos son "sí". Dentro de cada grupo no hay relación, así que se multiplica:
:::anota
$$E(XY)=(1-f)\,\n{1}{p_1p_2}+f\,\n{2}{q_1q_2}$$
1 abajo | en serio, las dos
2 arriba | falsas, las dos
:::
:::usa independencia ficha
Si dos cosas no tienen relación, la probabilidad de que pasen juntas es el producto.
:::
:::cuenta Con los datos
$0.90\cdot0.01+0.10\cdot0.81=0.09$.
:::
### 3. Lo mismo, con las distancias
Se escribe $q_1q_2=(p_1+d_1)(p_2+d_2)$ y se abre el producto:
$$E(XY)=p_1p_2+f(p_1d_2+p_2d_1+d_1d_2)$$
:::cuenta Con los datos
$0.01+0.10\cdot(0.08+0.08+0.64)=0.09$.
:::
### 4. El producto de los promedios
$$E(X)E(Y)=p_1p_2+f(p_1d_2+p_2d_1)+f^2d_1d_2$$
:::cuenta Con los datos
$0.18\cdot0.18=0.0324$.
:::
### 5. La resta
:::usa covarianza ficha
La covarianza es el promedio del producto menos el producto de los promedios.
:::
Casi todo se cancela. Quedan $f d_1d_2$ y $f^2d_1d_2$:
$$c=f d_1d_2-f^2d_1d_2=f(1-f)\,d_1d_2$$
**Queda probado.**
:::cuenta Con los datos
$0.10\cdot0.90\cdot0.64=0.0576$, igual que $0.09-0.0324$.
:::

## Un ejemplo resuelto
De 1000 respuestas, 900 son en serio y 100 son falsas:

| | Personas | Sí a la aplicación | Sí al robo | Sí a las dos |
|:--|--:|--:|--:|--:|
| En serio | 900 | 90 | 90 | 9 |
| Falsas | 100 | 90 | 90 | 81 |
| **Lo que se ve** | **1000** | **180** | **180** | **90** |

Se compara a quienes usan la aplicación con quienes no:
:::anota
$$\n{1}{\frac{90}{180}}=50\,\%\qquad\n{2}{\frac{90}{820}}=11\,\%$$
1 abajo | robo entre quienes la usan
2 abajo | robo entre quienes no
:::
**Un titular diría que la aplicación multiplica los robos por más de cuatro.** Entre quienes contestaron en serio es 10 % en los dos grupos.

**Con cosas comunes casi no pasa.** Si la mitad de la gente dice "sí" en las dos preguntas, cada distancia es 0.40 y la covarianza baja de 0.0576 a 0.0144.

**Un caso real.** En 2022, el Pew Research Center preguntó en un panel voluntario de Estados Unidos si la persona tenía licencia para operar un submarino nuclear. Casi nadie la tiene. Dijo que sí el 24 % de quienes se declararon hispanos y el 2 % de los demás. El centro lo atribuye a respuestas falsas, dadas para cobrar: quien afirma una cosa sin leer también afirma la otra.

## Problemas
### Covarianza inventada
El 20 % de las respuestas es falso. En las dos preguntas, las falsas dicen "sí" 50 puntos más que las verdaderas. ¿Qué covarianza aparece?
:::respuesta 0.04
Correcto.
:::
:::si 0.05
Multiplicaste $0.2\cdot0.25$. Falta la otra parte, la que contesta en serio: 0.8.
:::
:::si 0.08
Usaste una sola distancia. Va una por cada pregunta.
:::
:::pista
$0.2\cdot0.8\cdot0.5\cdot0.5$.
:::
:::solución
$$0.2\cdot0.8\cdot0.5\cdot0.5=0.04$$
:::
### Falsas entre los que dicen sí
En serio, 5 % dice que compró una moto acuática. De 1000 respuestas, 50 son falsas y 45 de ellas dicen que sí. De las 950 verdaderas, dicen que sí 48. ¿Qué porcentaje de los "sí" es falso?
:::respuesta 48.4 0.3
Correcto. El 5 % de la muestra es casi la mitad de ese grupo.
:::
:::si 5
Ese es el porcentaje de falsas en toda la encuesta.
:::
:::si 90
Eso es qué parte de las falsas dice que sí.
:::
:::pista
$45/(45+48)$.
:::
:::solución
$$\frac{45}{93}=48.4\,\%$$
:::
### Signo de la relación
El 10 % es falso. En la primera pregunta, las falsas dicen "sí" 60 puntos más que las verdaderas. En la segunda, 40 puntos menos. ¿Qué covarianza aparece?
:::respuesta -0.0216 0.0002
Correcto. La relación inventada también puede ir en contra.
:::
:::si 0.0216
Falta el signo. Una distancia sube y la otra baja.
:::
:::si -0.024
Falta multiplicar por 0.9, la parte verdadera.
:::
:::pista
$0.1\cdot0.9\cdot0.6\cdot(-0.4)$.
:::
:::solución
$$0.09\cdot(-0.24)=-0.0216$$
:::
### Hallazgo por revisar
En una encuesta pagada por internet, quienes invierten en criptomonedas dicen haber tenido dengue cuatro veces más. ¿Qué se hace primero?
:::opciones
- Repetir el cruce sin quienes afirmaron algo casi imposible :: Correcto. Si la relación desaparece, venía de ellos.
- Pagar una muestra más grande del mismo panel :: Traería la misma parte de falsas y la relación saldría con más seguridad.
- Controlar por edad y sexo :: Las falsas también inventan la edad y el sexo.
:::
:::pista
¿Quién podría decir "sí" a las dos cosas?
:::
:::solución
La primera. Para eso hace falta haber puesto antes una pregunta que casi nadie contesta que sí.
:::

## Cuándo no vale
- **Las falsas marcan al azar.** Con preguntas donde la mitad dice "sí", la distancia es cero y no se inventa nada. Con preguntas raras todavía queda distancia, porque al azar sale 50 %.
- **Ya había relación en la gente.** Entonces la fórmula da solo la parte que se agrega, y a esa se suma la verdadera, con peso $1-f$.
- **Las falsas saben contestar.** Un programa que imita a una persona puede ser coherente. Ahí la distancia es chica y el problema es otro.
- **Preguntas de escala.** Pasa igual: quien marca siempre el extremo derecho crea relación entre todas. El supuesto de sí y no se cambia por promedios.

## En R
```r
f <- 0.10; p <- 0.10; q <- 0.90
f * (1 - f) * (q - p)^2                                        # 0.0576
d <- data.frame(x = c(1, 1, 0, 0), y = c(1, 0, 1, 0), n = c(90, 90, 90, 730))
tapply(d$n * d$y, d$x, sum) / tapply(d$n, d$x, sum)            # 0.110 y 0.500
round(cov.wt(d[1:2], d$n / 1000, method = "ML")$cov[1, 2], 4)  # 0.0576
```

## Para el informe
:::anota
"{1:Se retiró a 96 personas} que afirmaron tener un objeto que casi nadie tiene. {2:La diferencia bajó de 39 a 2 puntos}. {3:No se interpreta como una relación real}."
1 arriba | cuántas y con qué regla
2 abajo | con ellas y sin ellas
3 abajo | la conclusión
:::

## Dónde leerlo
- <a href="https://www.pewresearch.org/short-reads/2024/03/05/online-opt-in-polls-can-produce-misleading-results-especially-for-young-people-and-hispanic-adults/" target="_blank" rel="noreferrer">Pew Research Center, resultados engañosos en paneles voluntarios, 2024</a>, abierto, en inglés. La pregunta del submarino y a quiénes afecta más.

## Explícalo sin mirar
1. Por qué dos preguntas sin relación terminan relacionadas.
1. Por qué pasa más con cosas raras.
1. Cuándo la covarianza inventada es cero.
1. Por qué más respuestas del mismo panel no ayudan.
:::modelo Por qué dos preguntas sin relación terminan relacionadas.
Hay dos grupos mezclados, y se mira a todos como si fueran uno.
- Los que contestan sin leer dicen "sí" a las dos preguntas.
- Quien dijo "sí" a la primera tiene más probabilidad de ser uno de ellos.
- Por eso también es más probable que diga "sí" a la segunda.
falta | Que dentro de cada grupo no había ninguna relación.
:::
