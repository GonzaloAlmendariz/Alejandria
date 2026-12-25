---
en: valid votes, undecided voters
simbolos: [p, b]
alias: [voto válido, voto emitido, votos válidos, indecisos, blancos y nulos, intención de voto, no sabe, undecided]
preguntas: ["¿Cómo paso de voto emitido a voto válido?", "¿Qué hago con los indecisos?", "¿Por qué dos encuestas dan porcentajes tan distintos?"]
respuesta: "El voto válido es el porcentaje entre quienes eligen a alguien. El emitido cuenta también blancos y nulos. La misma encuesta da dos cifras distintas."
formula: |
  $$p_{\text{válido}}=\frac{\n{1}{p}}{1-\n{2}{b}}$$
  1 arriba | la parte de todos que elige esa opción
  2 abajo | la parte que sale de la cuenta: blancos, nulos, indecisos
  lee | lo que tiene la opción, dividido entre la gente que eligió alguna.
figura: voto-valido
confunde:
  - [razon, "**\"Subió de 30 a 40 % entre las dos encuestas.\"** Es falso si una cifra es de voto emitido y la otra de voto válido. Pueden ser la misma encuesta. La ficha de razón explica el error de un cociente cuyo denominador también sale de la muestra, como este."]
---
## La idea
Una pregunta de intención de voto deja cuatro clases de respuesta: una opción, blanco o nulo, ninguna y no sabe. Según qué se ponga abajo en la división, sale una cifra u otra:

| Cifra | Se divide entre | Para qué sirve |
|:--|:--|:--|
| Sobre el total | Todos los entrevistados | Ver cuánta gente falta decidir |
| Voto emitido | Los que votarían, con blancos y nulos | Comparar con el total de votos |
| Voto válido | Los que eligen una opción | Comparar con el resultado oficial |

**Quitar a los indecisos es suponer algo:** que se repartirán igual que los decididos. A veces ocurre y a veces no. Por eso, junto a la cifra se da el rango de lo que podría pasar.

**No todos los que contestan votan.** Las encuestas suelen preguntar además si la persona irá a votar y si lo hizo antes. Quien dice que irá no siempre va.

## Un ejemplo resuelto
Son datos inventados. La opción A tiene 30 %, las demás suman 45, blancos y nulos son 15 y el 10 % no sabe.
:::anota
$$\frac{\n{1}{30}}{\n{2}{100-15-10}}=\frac{30}{75}=\n{3}{40\,\%}$$
1 arriba | de cada 100 entrevistados
2 abajo | los que eligieron una opción
3 arriba | voto válido
:::

**El rango de los indecisos.** Supón que los blancos y nulos se quedan en 15. Entonces los válidos serán 85.
:::anota
$$\frac{30}{85}=\n{1}{35.3\,\%}\qquad\frac{30+10}{85}=\n{2}{47.1\,\%}$$
1 abajo | si ningún indeciso elige a A
2 arriba | si todos la eligen
:::
Casi 12 puntos de ancho. El margen por azar, con 1000 entrevistas, es de ±3.5 para esa cifra. Aquí pesan más los indecisos que el sorteo.

## Problemas
### Voto válido
Una opción tiene 27 % del total. Blancos, nulos e indecisos suman 28 %. ¿Cuánto tiene en voto válido, repartiendo por igual a los indecisos?
:::respuesta 37.5 %
Correcto.
:::
:::si 27
Ese es el porcentaje sobre todos los entrevistados.
:::
:::si 55
Sumaste. Así todos los blancos, nulos e indecisos serían de esa opción.
:::
:::pista
¿Qué porcentaje eligió alguna opción?
:::
:::solución
$$\frac{27}{100-28}=\frac{27}{72}=37.5\,\%$$
:::
### Dos encuestas
La encuesta de marzo dice 30 % y la de abril, 39 %. La primera es sobre el total de entrevistados y la segunda, sobre votos válidos. ¿Qué haces?
:::opciones
- Calcular las dos sobre la misma base antes de comparar :: Correcto. Hacen falta los blancos, nulos e indecisos de cada una, que están en su ficha técnica.
- Informar una subida de 9 puntos :: Parte de esos puntos, o todos, vienen de haber cambiado el denominador.
- Promediar las dos cifras :: Son porcentajes de grupos distintos. El promedio no describe a ninguno.
:::
:::pista
¿Entre qué se dividió cada una?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Los indecisos pueden irse todos al mismo lado,** sobre todo en la última semana. El rango del ejemplo es para eso.
- **El margen del voto válido es mayor** que el publicado, porque hay menos gente en la cuenta. Con 1000 entrevistas y 25 % fuera, quedan 750.
- **La manera de preguntar cambia la cifra.** Un simulacro con cédula y ánfora da a la persona más privacidad que una pregunta por teléfono.
- **Mucha gente decide al final.** Una encuesta describe los días en que se hizo.

## En R
```r
p <- c(A = 30, otras = 45, blanco = 15, nosabe = 10)
unname(100 * p["A"] / (p["A"] + p["otras"]))                # 40
unname(round(100 * c(p["A"], p["A"] + p["nosabe"]) / 85, 1))   # 35.3 47.1
round(196 * sqrt(.4 * .6 / 750), 1)                         # 3.5, margen del voto válido
```

## Para el informe
:::anota
"La opción A tiene {1:40 % de los votos válidos}. {2:Un 10 % de los entrevistados no decide su voto}; según cómo lo haga, la cifra podría estar entre 35 y 47 %."
1 arriba | dice cuál de las tres bases usa
2 abajo | lo que la cifra supone
:::

## Dónde leerlo
- <a href="https://iep.org.pe/wp-content/uploads/2021/05/Sobre-las-encuestas-de-opinion.pdf" target="_blank" rel="noreferrer">Instituto de Estudios Peruanos (2021)</a>, abierto y en español. Cuenta cómo hace sus encuestas por celular, cómo pondera y por qué un simulacro puede dar otra cifra.
