---
en: total unduplicated reach and frequency, TURF
simbolos: [a, b, d]
alias: [alcance sin duplicar, TURF, línea de productos, selección de sabores, combinación de medios, cobertura de medios, unduplicated reach]
preguntas: ["¿Qué sabores lanzo si solo puedo tener tres?", "¿En qué radios anuncio para llegar a más gente?", "¿Elijo los productos más votados?"]
respuesta: "Es la parte de la gente que se alcanza con al menos una de las opciones elegidas. Se busca la combinación que llega a más personas distintas."
formula: |
  $$\text{alcance}=\n{1}{a+b}-\n{2}{d}$$
  1 abajo | a quienes les gusta cada una
  2 arriba | a quienes les gustan las dos
  lee | se suman las dos y se quita a quienes se contó dos veces.
figura: alcance-combinado
confunde:
  - [mejor-peor, "**\"Se lanzan los tres sabores más votados.\"** Es falso. Si los tres gustan a la misma gente, los demás se quedan sin nada. En la otra ficha se ordenan las opciones de mejor a peor. Aquí se busca el mejor conjunto."]
---
## La idea
Una heladería tiene sitio para dos sabores. La encuesta dice cuáles compraría cada persona. Lo natural es tomar los dos más votados. Pero si a quienes les gusta uno también les gusta el otro, el segundo no trae a nadie nuevo.

**Lo que importa de una opción es a quién agrega.** Un sabor raro, que gusta a pocos, puede ser el mejor segundo si esos pocos no compraban nada.

Sirve igual para elegir radios, puntos de atención, idiomas de un material o beneficios de un programa.

**Cómo se busca:**
1. Se pregunta a cada persona por todas las opciones. "¿Compraría este?", una por una.
2. Se prueban todas las combinaciones del tamaño que se puede ofrecer.
3. Se cuenta en cada una a quienes tienen al menos una que les gusta.

El atajo de ir agregando de a una no siempre llega a la mejor. En un estudio con 68 bases reales falló en 9. Con computadora se prueban todas.

## Un ejemplo resuelto
Son datos inventados. A 200 personas se les pregunta por tres sabores.

| Sabor | Lo compraría |
|:--|--:|
| Fresa | 50 % |
| Mango | 45 % |
| Lúcuma | 25 % |

Fresa y mango gustan a la vez al 40 %. Fresa y lúcuma, al 5 %.
:::anota
$$50+45-\n{1}{40}=55\qquad50+25-\n{2}{5}=70$$
1 abajo | casi la misma gente
2 abajo | gente distinta
:::
**Fresa y lúcuma llegan al 70 %, y los dos más votados, al 55 %.** El tercero en votos es el mejor segundo.

## Problemas
### Alcance de dos radios
Una radio la oye el 60 % del distrito y otra, el 35 %. El 20 % oye las dos. ¿A qué porcentaje se llega anunciando en ambas?
:::respuesta 75
Correcto.
:::
:::si 95
Contaste dos veces a quienes oyen las dos.
:::
:::si 55
Quitaste dos veces a quienes oyen las dos. Hay que contarlos una vez.
:::
:::pista
En la suma, ese 20 % entró en las dos radios.
:::
:::solución
$$60+35-20=75$$
La segunda radio agrega 15 puntos, no 35.
:::
### Dato que falta
Un informe trae el porcentaje que compraría cada uno de seis productos. Quieres saber qué tres lanzar. ¿Basta?
:::opciones
- No, hace falta la base con las respuestas de cada persona :: Correcto. Con los porcentajes sueltos no se sabe quién se repite.
- Sí, se toman los tres mayores :: Pueden gustar a la misma gente.
- Sí, se suman los porcentajes :: La suma cuenta varias veces a la misma persona, y puede pasar de 100.
:::
:::pista
¿Qué dato no estaba en la primera tabla del ejemplo?
:::
:::solución
La primera. También servirían los cruces de dos en dos para parejas. Con tres hacen falta los de tres.
:::

## Cuándo no vale
- **Alcanzar no es vender.** Alguien cuenta igual si compra una vez al año o cada semana.
- **La gente dice que compraría muchos.** Si se marca todo, todas las combinaciones se parecen. Conviene pedir solo los que elegiría de verdad.
- **Las mejores combinaciones quedan casi empatadas.** En un caso con 150 personas, la mejor de cuatro llegaba a 127 y las cuatro más votadas, a 125. Esa diferencia puede ser suerte de la muestra. Se elige entonces por costo.
- **El sabor nuevo le quita ventas al propio.** Eso se mide con elecciones: [[conjunto|análisis conjunto]].
- **La muestra lleva pesos.** Se suman los pesos de las personas alcanzadas, no las personas.

## En R
```r
base <- rbind(c(1,1,0), c(1,0,1), c(1,0,0), c(0,1,0), c(0,0,1), c(0,0,0))[rep(1:6, c(80, 10, 10, 10, 40, 50)), ]
colnames(base) <- c("fresa", "mango", "lucuma"); colMeans(base)        # 0.50 0.45 0.25
pares <- combn(3, 2)
setNames(apply(pares, 2, function(k) mean(rowSums(base[, k]) > 0)),
         apply(pares, 2, function(k) paste(colnames(base)[k], collapse = "+")))   # 0.55 0.70 0.70
```

## Para el informe
:::anota
"Con dos sabores, {1:fresa y lúcuma alcanzan al 70 %} de los encuestados. Mango y lúcuma llegan a lo mismo. La pareja más votada {2:alcanza al 55 %}, porque ambos sabores gustan a las mismas personas."
1 arriba | al menos uno les gusta
2 abajo | la razón, en la misma frase
:::

## Dónde leerlo
- <a href="https://econ-papers.upf.edu/papers/1197.pdf" target="_blank" rel="noreferrer">Serra, Universidad Pompeu Fabra</a>, abierto y en inglés. Explica la búsqueda exacta, la compara con el atajo y trae el caso de 14 productos.
