---
en: sample matching
simbolos: [D]
alias: [muestra emparejada, sample matching, elegir voluntarios parecidos, muestra objetivo, panel voluntario emparejado]
preguntas: ["¿Cómo elijo a quién usar de un panel grande?", "¿Qué es una muestra objetivo?"]
respuesta: "Se sortea una lista de personas de una buena encuesta. A cada una se le busca el voluntario más parecido, y solo se analiza a esos."
formula: |
  $$D=\n{1}{\frac{|a-b|}{10}}+\n{2}{s}$$
  1 abajo | las dos edades: diez años son un punto
  2 arriba | 1 si el sexo es distinto, 0 si es igual
  lee | la distancia $D$ suma un punto por cada diez años de diferencia y otro si el sexo es distinto.
figura: muestra-emparejada
confunde:
  - [emparejar, "**\"Al emparejar, la muestra queda sorteada.\"** Es falso. Se sorteó la lista que se quiere imitar, y los elegidos son voluntarios. En la otra ficha se emparejan participantes de un programa con quienes no participaron. Aquí se imita a una población."]
---
## La idea
Una empresa tiene un panel de 200 000 voluntarios. Necesitas 1500. ¿Cuáles?

**Primero se arma una muestra objetivo.** Se sortean 1500 personas de una base confiable, como la de una encuesta nacional. Nadie las entrevista. Solo se mira cómo son: mujer, 42 años, secundaria completa, Cusco.

**Después se busca en el panel a la persona más parecida a cada una.** Esas 1500 son la muestra. El resto no se usa.

**Por qué puede ser mejor que ponderar.** No quedan personas con pesos enormes. Lo que se paga es gente descartada. En una prueba del centro Pew, de 8000 voluntarios se usaron 1500 y se dejaron 6500.

**El supuesto es el mismo que con los [[pesos-participacion|pesos por participación]]:** a iguales características, el voluntario contesta como contestaría la otra persona. En esa prueba, emparejar dio el menor sesgo, y ajustar los totales de siempre quedó a pocas décimas.

## Un ejemplo resuelto
Son datos inventados. Cuatro personas objetivo tienen 20, 35, 50 y 65 años. Entre los voluntarios, del mismo sexo, hay de 19, 22, 24, 33, 48 y 70:

| Objetivo | Voluntario | Usa la app |
|--:|--:|:--|
| 20 | 19 | sí |
| 35 | 33 | sí |
| 50 | 48 | no |
| 65 | 70 | no |

**De los cuatro elegidos, usan la app dos: 50 %.** Los de 22 y 24 años también la usan. Con los seis, saldría $\frac46=67$ %.

**Se mira la pareja más alejada.** Entre 65 y 70 hay cinco años. Si para una mujer de 80 el más parecido tuviera 58, no sería una pareja.

## Problemas
### Distancia entre dos personas
La persona objetivo es una mujer de 40 años. Un voluntario es hombre y tiene 52. Con la regla de esta ficha, un punto por cada diez años y uno si el sexo es distinto, ¿a qué distancia está?
:::respuesta 2.2
Correcto.
:::
:::si 1.2
Falta el punto por el sexo.
:::
:::si 13
Sumaste los años sin dividir entre diez. Así, la edad manda sobre todo lo demás.
:::
:::pista
Son 12 años de diferencia.
:::
:::solución
$$\frac{12}{10}+1=2.2$$
:::
### Mejor pareja
El objetivo es una mujer de 40 años. Con la misma regla, ¿quién es la pareja?
:::opciones
- Una mujer de 46 años :: Correcto. Está a 0.6.
- Un hombre de 41 años :: Está a 1.1: 0.1 por la edad y 1 por el sexo.
- Una mujer de 29 años :: Está a 1.1, por los once años.
:::
:::pista
Calcula las tres distancias.
:::
:::solución
La primera. Con otra regla ganaría otra persona. Por eso la regla se decide antes, con lo que más se relaciona con el tema.
:::
### Pocos mayores en el panel
El panel tiene solo 30 personas de más de 70 años y la muestra objetivo trae 150. ¿Qué se hace?
:::opciones
- Buscar a los que faltan por otro medio, o limitar el estudio hasta los 70 :: Correcto. Con 30 no hay parejas para 150.
- Usar a cada uno cinco veces :: Se tendrían 150 filas y solo 30 opiniones. El error sería el de 30.
- Completar con personas de 60 :: Se dejaría de imitar a la población justo donde es distinta.
:::
:::pista
¿Cuántas opiniones diferentes habría?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La característica importante no está en las dos bases.** Solo se puede emparejar por lo que las dos tienen.
- **El panel no llega a un grupo.** Quien no usa internet no tiene pareja.
- **Se busca por muchas cosas a la vez.** Nadie se parece en veinte. Se eligen las que más importan.
- **Se informa un margen de sorteo.** El sorteo fue de la lista objetivo, y nadie de ella contestó.

## En R
```r
dist <- function(e1, s1, e2, s2) abs(e1 - e2) / 10 + (s1 != s2)
round(c(dist(40, "M", 52, "H"), dist(40, "M", 46, "M"), dist(40, "M", 41, "H"), dist(40, "M", 29, "M")), 1)    # 2.2 0.6 1.1 1.1
obj <- c(20, 35, 50, 65); vol <- c(19, 22, 24, 33, 48, 70); app <- c(1, 1, 1, 1, 0, 0)
j <- sapply(obj, function(a) which.min(abs(vol - a)))
round(100 * c(emparejados = mean(app[j]), todos = mean(app)))                   # 50 67
```

## Para el informe
:::anota
"Se eligieron {1:1500 de 8000 voluntarios, los más parecidos a una muestra sorteada de la encuesta nacional} en {2:edad, sexo, educación, región e interés en el tema}. {3:No es una muestra probabilística}."
1 arriba | cuántos y a quién imitan
2 abajo | en qué se parecen
3 abajo | se dice
:::

## Dónde leerlo
- <a href="https://www.pewresearch.org/methods/2018/01/26/how-different-weighting-methods-work/" target="_blank" rel="noreferrer">Cómo funciona cada método, según Pew (2018)</a>, abierto y en inglés.
