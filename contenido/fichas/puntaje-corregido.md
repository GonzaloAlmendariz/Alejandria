---
en: correction for guessing, formula scoring
simbolos: []
alias: [corrección por adivinar, puntaje corregido, descuento por error, penalización en un examen, respuestas en blanco, prueba de conocimientos, correction for guessing, formula scoring]
preguntas: ["¿Cómo descuento las respuestas acertadas por suerte?", "¿Conviene contestar si no sé?"]
respuesta: "Es el puntaje que resta una parte de los errores. Quien contesta al azar no gana ni pierde en promedio, y el resultado estima cuántas preguntas sabía."
formula: |
  $$P=\n{1}{b}-\frac{\n{2}{m}}{k-1}$$
  1 abajo | respuestas buenas
  2 arriba | respuestas malas
  lee | el puntaje son las buenas, menos las malas entre el número de opciones menos una.
figura: puntaje-corregido
apuesta:
  p: "Una prueba tiene 20 preguntas de cuatro opciones. Alguien sabe 10 y contesta el resto al azar. ¿Cuántas acierta, en promedio?"
  o: ["12.5", "10", "15"]
  x: "De las diez que no sabe, acierta una de cada cuatro por suerte: 2.5."
confunde:
  - [analisis-items, "**\"Descontar errores castiga a quien se arriesga.\"** Es falso si responde a ciegas: en promedio queda igual. En la otra ficha se corrige el porcentaje de una pregunta entre muchas personas. Aquí, el puntaje de una persona."]
---
## Notación
Una capacitación termina con una prueba de 20 preguntas y cuatro opciones. Son datos inventados.

- $k$ | **Opciones por pregunta.** | $4$
- $b$ | **Respuestas buenas.** | $12$
- $m$ | **Respuestas malas.** Las que quedan en blanco no cuentan aquí. | $6$
- $c$ | **Preguntas que la persona sabe.** No se ve. |
- $t$ | **Preguntas que no sabe y contesta al azar.** | 
- $u$ | **Opciones que logra descartar** antes de elegir. | $0$
- $P$ | **Puntaje corregido.** | $10$

## Definición y supuestos
1. Lo que la persona sabe, lo contesta bien.
1. En lo que no sabe, o lo deja en blanco o elige **a ciegas**, con la misma probabilidad para cada opción.

El segundo supuesto falla cuando alguien sabe a medias. La parte (c) dice qué pasa entonces.

## Teorema
### a. Adivinar a ciegas no cambia el puntaje
Cada respuesta al azar suma 0 en promedio.
### b. El puntaje acierta en promedio
$P$ tiene como promedio $c$, sin importar cuántas preguntas se contesten al azar.
### c. Saber a medias sí suma
Si se descartan $u$ opciones falsas y se elige entre las demás, cada respuesta suma en promedio
$$\frac{u}{(k-u)(k-1)}$$

## Demostración
**El plan.** Se calcula lo que aporta una sola respuesta: un punto si acierta, y un descuento si falla. Para (b) se suman todas.

### 1. Una respuesta a ciegas
Acierta con probabilidad $\frac1k$ y falla con $\frac{k-1}k$:
:::anota
$$\n{1}{\frac1k\cdot1}-\n{2}{\frac{k-1}k\cdot\frac1{k-1}}=0$$
1 arriba | gana un punto
2 abajo | pierde una parte
:::
En el segundo término, $k-1$ se cancela y queda $\frac1k$. **Queda probado (a).**
:::usa esperanza ficha
El promedio de una cantidad incierta es la suma de cada valor por su probabilidad.
:::
:::cuenta Con cuatro opciones
Una de cada cuatro veces gana 1. Las otras tres pierde $\frac13$: $\frac14-\frac34\cdot\frac13=0$.
:::
### 2. Todo el examen
Las $c$ que sabe suman $c$. Las $t$ al azar suman 0 cada una, en promedio. Las que deja en blanco, nada:
:::anota
$$\n{1}{c}+\n{2}{t\cdot0}=c$$
1 arriba | lo que sabe
2 abajo | lo que adivina
:::
**Queda probado (b).**
:::cuenta En la capacitación
Alguien sabe 10 y contesta 8 al azar. Acierta 2 y falla 6, en promedio: $12-\frac63=10$.
:::
### 3. Con opciones descartadas
Quedan $k-u$ opciones, y una es la correcta. Ahora acierta con probabilidad $\frac1{k-u}$:
:::anota
$$\n{1}{\frac1{k-u}}-\n{2}{\frac{k-u-1}{k-u}\cdot\frac1{k-1}}$$
1 arriba | gana un punto
2 abajo | falla y pierde una parte
:::
Con denominador común, arriba queda $(k-1)-(k-u-1)=u$. **Queda probado (c).**
:::cuenta Con dos opciones descartadas de cuatro
Acierta la mitad: $\frac12-\frac12\cdot\frac13=\frac13$. La fórmula da $\frac{2}{2\cdot3}=\frac13$.
:::

## Un ejemplo resuelto
Dos personas terminan la capacitación:

| | Buenas | Malas | En blanco | Corregido |
|---|--:|--:|--:|--:|
| Ana | 12 | 6 | 2 | 10 |
| Beto | 11 | 0 | 9 | 11 |

Sin corregir gana Ana. Corregido, Beto. **Ana contestó casi todo. Beto dejó en blanco lo que no sabía.**

**El azar no se va, solo se compensa en promedio.** Quien contesta 8 preguntas a ciegas puede salir con 1.6 puntos más o menos de lo que sabe. Con pocas preguntas, la corrección cambia el orden de la gente por suerte.

**Dos maneras de evitar el problema:**
- Decir a todos que contesten todo. Si nadie deja en blanco, corregir no cambia el orden.
- En una encuesta, dar la opción "No sé" y reportarla aparte.

## Problemas
### Puntaje de una prueba
En una prueba con cinco opciones, alguien tiene 22 buenas, 8 malas y 10 en blanco. ¿Cuál es su puntaje corregido?
:::respuesta 20
Correcto.
:::
:::si 14
Restaste todas las malas. Se dividen entre 4.
:::
:::si 20.4
Dividiste entre 5. Va el número de opciones menos una.
:::
:::pista
$22-8/4$.
:::
:::solución
$$22-\frac84=20$$
:::
### Aciertos por suerte
Alguien sabe 14 de 30 preguntas de cuatro opciones y contesta todas las demás al azar. ¿Cuántas acierta en total, en promedio?
:::respuesta 18
Correcto.
:::
:::si 14
Esas son las que sabe. De las otras 16 acierta algunas.
:::
:::si 21.5
Aplicaste un cuarto a las 30. Solo adivina las que no sabe.
:::
:::pista
$14+16/4$.
:::
:::solución
$$14+\frac{16}4=18$$
:::
### Dos opciones descartadas
En una pregunta de cinco opciones descartas tres que son falsas. La prueba descuenta un cuarto de punto por error. ¿Cuántos puntos ganas en promedio si eliges entre las dos que quedan?
:::respuesta 0.375
Correcto. Conviene contestar.
:::
:::si 0
Eso vale si eligieras entre las cinco.
:::
:::si 0.5
Falta el descuento cuando fallas.
:::
:::pista
$\frac12-\frac12\cdot\frac14$.
:::
:::solución
$$\frac12-\frac18=0.375$$
:::
### Comparar dos regiones
En una encuesta de conocimientos, la región A responde bien el 50 % y deja en blanco el 5 %. La B responde bien el 44 % y deja en blanco el 30 %. ¿Se concluye que en A saben más?
:::opciones
- Todavía no: en A se animan más a contestar, y eso sube los aciertos :: Correcto. Con cuatro opciones, corregido da 35 % en A y 35.3 % en B.
- Sí, por 6 puntos :: Esa diferencia mezcla lo que saben con cuánto se arriesgan.
- No, en B saben mucho más :: Corregido salen casi iguales.
:::
:::pista
En A fallan 45 de cada 100. En B, 26.
:::
:::solución
La primera. $50-45/3=35$ y $44-26/3=35.3$.
:::

## Cuándo no vale
- **Conocimiento parcial.** Casi nadie elige a ciegas. El puntaje corregido queda algo por encima de lo que se sabe de verdad.
- **Decidir quién aprueba.** La investigación no ha encontrado que corregir haga la prueba más fiable. Y confunde a quien la da.
- **Cambiar la regla después.** Si no se avisó del descuento, no se aplica.
- **Preguntas de distinta dificultad.** Para eso está la [[respuesta-item|teoría de respuesta al ítem]].

## En R
```r
corregido <- function(b, m, k) b - m / (k - 1)
c(ana = corregido(12, 6, 4), beto = corregido(11, 0, 4))          # 10 11
round(c(A = corregido(50, 45, 4), B = corregido(44, 26, 4)), 1)   # 35.0 35.3
round(sqrt(8 / (4 - 1)), 1)                                       # 1.6
```

## Para el informe
:::anota
"La prueba tuvo {1:20 preguntas de cuatro opciones y se avisó que los errores descontaban un tercio de punto}. {2:El puntaje corregido promedio pasó de 7 a 11}. {3:Las respuestas en blanco bajaron de 5 a 2}."
1 arriba | la regla, avisada antes
2 abajo | el resultado
3 abajo | cambió también cuánto se arriesgan
:::

## Dónde leerlo
- <a href="https://ncme.org/wp-content/uploads/2025/10/Module-4-Formula-Scoring-of-Multiple-choice-Tests-1.pdf" target="_blank" rel="noreferrer">Módulo del consejo de medición educativa de Estados Unidos (NCME)</a>, abierto, en inglés. La fórmula, sus supuestos y por qué casi nunca conviene en el aula.

## Explícalo sin mirar
1. Qué se resta y por qué se divide entre las opciones menos una.
1. Por qué adivinar a ciegas no cambia nada en promedio.
1. Cuándo conviene contestar sin estar seguro.
1. Por qué dos grupos con distintos espacios en blanco no se comparan con los aciertos.
:::modelo Por qué adivinar a ciegas no cambia nada en promedio.
Con cuatro opciones, de cada cuatro respuestas a ciegas una sale bien y tres mal.
- La buena suma un punto.
- Cada mala resta un tercio, y las tres juntas restan un punto.
- Se cancelan.
falta | Decir "en promedio": una persona concreta puede tener suerte.
:::
