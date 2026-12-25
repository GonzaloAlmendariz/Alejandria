---
en: homophily versus contagion
simbolos: []
alias: [contagio social, influencia social, homofilia o contagio, social contagion, peer effects, efecto de pares, efectos de los pares, influencia de los amigos, selección o influencia]
preguntas: ["¿Los amigos influyen o se eligen parecidos?", "¿Fumar se contagia?"]
respuesta: "Que los amigos hagan lo mismo no prueba que se influyan. Pueden haberse elegido por ser parecidos, o vivir lo mismo. Con una sola encuesta no se distingue."
formula: |
  $$\n{1}{43\,\%}\;\text{y}\;\n{2}{24\,\%}$$
  1 arriba | fuma, si su amigo fuma
  2 abajo | fuma, si su amigo no fuma
  lee | cuarenta y tres y veinticuatro por ciento, sin que nadie influya.
figura: contagio-parecido
confunde:
  - [parecido-red, "Mide cuánto se parecen los contactos. Aquí se pregunta por qué."]
  - [omitida, "Es el mismo problema: algo que no se ve explica las dos cosas."]
---
## La idea
Los que fuman tienen amigos que fuman. Hay tres explicaciones:

| Explicación | Qué pasó | Qué pasaría si uno deja de fumar |
|:--|:--|:--|
| **Contagio** | Uno empezó y convenció al otro | El otro también podría dejar |
| **Parecido** | Se hicieron amigos en las mismas fiestas | Nada |
| **Mismo ambiente** | Abrieron un quiosco frente al colegio | Nada |

**La diferencia vale dinero.** Si hay contagio, un programa puede trabajar con unos pocos y llegar a muchos. Si es parecido, solo cambia a quienes participan.

**Agregar variables no siempre lo resuelve.** Se puede controlar por edad, sexo y barrio. Lo que unió a los amigos pudo ser algo que nadie preguntó, como que les gusten las fiestas. Mientras eso falte, el "efecto de los amigos" que sale de la regresión mezcla las tres cosas.

## Un ejemplo resuelto
En un colegio, la mitad de los alumnos es fiestera. Fuma el 50 % de los fiesteros y el 10 % de los demás. **Cada uno decide solo.** Los fiesteros son amigos de fiesteros, y los tranquilos, de tranquilos. Son datos inventados.

Entre 200 parejas de amigos, 100 de cada tipo:

| | Fiesteros | Tranquilos | Total |
|:--|--:|--:|--:|
| Los dos fuman | 25 | 1 | 26 |
| Fuma solo el primero | 25 | 9 | 34 |
| Fuma solo el segundo | 25 | 9 | 34 |
| Ninguno | 25 | 81 | 106 |

:::anota
$$\frac{26}{\n{1}{26+34}}=43\,\%\qquad\frac{34}{\n{2}{34+106}}=24\,\%$$
1 abajo | parejas en que el segundo fuma
2 abajo | parejas en que el segundo no fuma
:::

**Tener un amigo que fuma "sube" la probabilidad 19 puntos, y nadie influyó en nadie.** Dentro de cada tipo no hay diferencia: entre los fiesteros fuma el 50 %, tenga el amigo que tenga. Si la encuesta hubiera preguntado por las fiestas, el efecto desaparecía. Si no preguntó, no hay cómo saberlo.

## Problemas
### Sin contagio
La mitad de un barrio es de un tipo que recicla el 60 % de las veces, y la otra mitad, de uno que recicla el 20 %. Cada quien decide solo, y los amigos son siempre del mismo tipo. Entre quienes tienen un amigo que recicla, ¿qué porcentaje recicla?
:::respuesta 50 %
Correcto.
:::
:::si 40
Ese es el porcentaje de todo el barrio. Quien tiene un amigo que recicla suele ser del primer tipo.
:::
:::si 60
Eso valdría si todos los amigos que reciclan fueran del primer tipo. La cuarta parte es del segundo.
:::
:::si 20
Ese es el porcentaje en que reciclan los dos. Falta dividir entre quienes tienen un amigo que recicla.
:::
:::pista
De 100 parejas de cada tipo: en 36 y en 4 reciclan los dos; en 60 y en 20 recicla el segundo.
:::
:::solución
$(36+4)/(60+20)=50\,\%$. Con un amigo que no recicla sale 33 %. Parece contagio.
:::
### Cómo comprobarlo
Una ONG quiere saber si las familias copian a sus vecinas al usar cocinas mejoradas. ¿Qué diseño lo muestra?
:::opciones
- Sortear a qué familias se les da la cocina, y mirar a sus vecinas :: Correcto. El sorteo no sabe quién se parece a quién.
- Encuestar una vez y comparar a vecinas con y sin cocina :: Las vecinas se parecen en ingreso y en acceso a leña.
- Controlar por ingreso y edad :: Ayuda, y deja fuera todo lo que no se preguntó.
:::
:::pista
¿Qué cosa no puede estar relacionada con el parecido entre vecinas?
:::
:::solución
Si las vecinas de las familias sorteadas compran más cocinas que las vecinas de las no sorteadas, hubo contagio. El diseño está en [[derrames]].
:::
### Dos momentos
Se encuesta dos veces. En la primera, Luis y Raúl fuman y no son amigos. En la segunda, son amigos y siguen fumando. ¿Qué se aprende?
:::opciones
- Que aquí el parecido vino antes que la amistad :: Correcto. Ninguno hizo fumar al otro.
- Que hubo contagio :: Ya fumaban antes de ser amigos.
- Nada, hace falta un experimento :: No prueba todo, pero este caso sí ordena qué pasó primero.
:::
:::pista
¿Qué ocurrió primero?
:::
:::solución
Seguir la red y la conducta en el tiempo separa una parte. No todo: los dos pudieron haber estado a punto de empezar por la misma razón.
:::

## Cuándo no vale
- **No quiere decir que el contagio no exista.** Quiere decir que una foto no lo muestra.
- **Tampoco vale mirar solo la dirección,** como "influye más a quien lo nombró". Se han simulado redes sin contagio en que también sale esa diferencia.
- **Con un sorteo dentro de la red,** hay que cuidar que el efecto también llega al grupo de comparación.

## En R
```r
set.seed(5); n <- 1e5
fiesta <- rbinom(n, 1, 0.5); p <- ifelse(fiesta == 1, 0.5, 0.1)
yo <- rbinom(n, 1, p); amigo <- rbinom(n, 1, p)
round(c(mean(yo[amigo == 1]), mean(yo[amigo == 0])), 2)      # 0.43 y 0.24
round(coef(lm(yo ~ amigo + fiesta))[["amigo"]], 2)           # cerca de 0
```

## Para el informe
"Quienes tienen un amigo que fuma, fuman más: 43 % contra 24 %. Con una sola encuesta no se puede decir si se influyen o si se eligen entre parecidos."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3328971" target="_blank" rel="noreferrer">Shalizi y Thomas</a> demuestran por qué no se pueden separar solo observando, y proponen qué hacer. <a href="https://www.cs.cornell.edu/home/kleinber/networks-book/networks-book-ch04.pdf" target="_blank" rel="noreferrer">Easley y Kleinberg</a> lo cuentan con el caso de la obesidad entre amigos. En inglés.
