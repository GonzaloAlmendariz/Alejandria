---
en: exit poll, systematic selection of voters
simbolos: []
alias: [boca de urna, encuesta a la salida, encuesta el día de la elección, exit poll]
preguntas: ["¿Cómo se hace una boca de urna?", "¿Por qué falla una encuesta a la salida de votar?"]
respuesta: "Es una encuesta a personas que acaban de votar, elegidas cada cierto número a la salida del local. Falla sobre todo por quienes no aceptan contestar."
formula: |
  $$k=\frac{\n{1}{V}}{\n{2}{m}}$$
  1 arriba | votantes que se esperan en el local
  2 abajo | personas a las que se quiere abordar
  lee | se aborda a una persona cada tantas como votantes haya por cada una que se quiere abordar.
figura: boca-urna
confunde:
  - [conteo-rapido, "**\"La boca de urna usa votos.\"** Es falso: usa lo que la persona dice que votó, y solo de quien acepta. En la otra ficha se suman actas de mesas sorteadas, con votos ya contados."]
---
## La idea
Es la única encuesta que sabe con seguridad quién votó: se hace en la puerta. **Se sortea dos veces:** los locales, y las personas que salen de cada uno.

**Las personas se eligen contando.** Una de cada 30 que cruza la puerta, sin escoger. Si el encuestador elige, busca a quien parece amable o va solo.

**Hay que cubrir todo el día.** Los que votan a las 8 no son como los que votan a las 3. Si en la mañana sale más gente que la esperada, se sigue contando igual, y se termina con más entrevistas.

**Cuánta gente acepta.** En la de Estados Unidos de 2016, el responsable contó que aceptaba cerca del 45 %, y que años antes era alrededor del 60 %. Se trabajaba en casi mil locales, con unos 85 000 votantes en la puerta y 16 000 por teléfono, de los que habían votado antes.

**De quien se niega también se anota algo.** El encuestador apunta el sexo y la edad aproximada. Con eso se corrige: si los mayores se niegan más, los mayores que sí contestaron pesan más.

**Cuando llegan las actas de esos locales, se comparan.** Si la gente de un local dijo 60 y el acta dice 52, se sabe cuánto se desvía la encuesta, y se corrige.

## Un ejemplo resuelto
Son datos inventados. En un local se esperan 3600 votantes y se quiere abordar a 120: una persona cada 30.

De los 120, eran 60 jóvenes y 60 mayores. Aceptaron 45 jóvenes y 15 mayores.

| | Abordados | Contestaron | Votó por A |
|:--|--:|--:|--:|
| Jóvenes | 60 | 45 | 27 |
| Mayores | 60 | 15 | 6 |

:::anota
$$\frac{\n{1}{27+6}}{60}=55\,\%\qquad\n{2}{\frac12}\cdot60+\n{2}{\frac12}\cdot40=50\,\%$$
1 arriba | contando a quien contestó
2 abajo | cada grupo pesa lo que pesó en la puerta
:::
**Cinco puntos que salían solo de quién quiso contestar.** En una elección pareja, eso cambia al ganador.

**El ajuste supone** que los mayores que se negaron votaron como los que contestaron. Si se negaron justamente por su voto, queda error.

## Problemas
### Intervalo entre personas
En un local se esperan 2400 votantes y se quiere abordar a 80. ¿Cada cuántas personas se detiene a una?
:::respuesta 30
Correcto.
:::
:::si 0.033
Dividiste al revés. Esa es la probabilidad de salir elegido.
:::
:::si 2320
Restaste.
:::
:::pista
$2400/80$.
:::
:::solución
$$\frac{2400}{80}=30$$
:::
### Ajuste por edad
En la puerta, 40 % eran jóvenes y 60 % mayores. Entre los que contestaron, votó por A el 70 % de los jóvenes y el 45 % de los mayores. ¿Qué porcentaje se estima para A?
:::respuesta 55
Correcto.
:::
:::si 57.5
Promediaste los dos grupos como si fueran iguales.
:::
:::si 60
Cambiaste los pesos: les diste 60 a los jóvenes.
:::
:::pista
$0.4\cdot70+0.6\cdot45$.
:::
:::solución
$$28+27=55\,\%$$
:::
### Encuestador apurado
A mediodía un encuestador va atrasado y pide permiso para abordar a quien quiera hasta completar. ¿Qué se le dice?
:::opciones
- Que siga con el intervalo aunque termine con menos entrevistas :: Correcto. Con menos entrevistas hay más azar. Eligiendo a mano hay sesgo, y ese no se puede calcular.
- Que baje el intervalo a la mitad por la tarde :: Se puede, si se anota la hora y se da la mitad de peso a la tarde. Sin eso, la tarde quedaría contada de más.
- Que complete como pueda, porque la meta importa más :: Las que elija serán las más fáciles de abordar.
:::
:::pista
¿Qué error se puede calcular después y cuál no?
:::
:::solución
La primera. Un intervalo fijo es un [[sistematico|sorteo sistemático]].
:::

## Cuándo no vale
- **La gente miente o se guarda el voto.** Mejor con un papel y una caja que diciéndolo en voz alta.
- **Votos que no pasan por la puerta:** por correo o desde el extranjero. Se encuestan aparte.
- **Carreras parejas.** Una diferencia de un punto está dentro del error de cualquier boca de urna. Se espera el [[conteo-rapido|conteo rápido]].

## En R
```r
abordados <- c(60, 60); contestan <- c(45, 15); a <- c(27, 6)
sum(a) / sum(contestan)                                        # 0.55
sum(abordados * a / contestan) / sum(abordados)                # 0.50
seq(from = sample(30, 1), to = 3600, by = 30)[1:3]             # los tres primeros elegidos
```

## Para el informe
:::anota
"Se abordó {1:a una de cada 30 personas que salían de 300 locales sorteados}. {2:Aceptó el 58 %}. {3:Se ajustó por el sexo y la edad de quienes se negaron}."
1 arriba | cómo se eligió
2 abajo | cuántos aceptaron
3 abajo | cómo se corrigió
:::

## Dónde leerlo
- <a href="https://www.pewresearch.org/short-reads/2016/11/02/just-how-does-the-general-election-exit-poll-work-anyway/" target="_blank" rel="noreferrer">Pew Research Center, cómo funciona la boca de urna en Estados Unidos, 2016</a>, abierto, en inglés.
- <a href="https://s.abcnews.com/assets/dtci/elections/2024RepPrimaryExitPollMethodologyStatement.pdf" target="_blank" rel="noreferrer">Metodología de la boca de urna de las primarias de 2024</a>, abierta, en inglés. Selección de locales, intervalo y ajuste.
