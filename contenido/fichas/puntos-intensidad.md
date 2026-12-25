---
en: quadratic voting, constant sum
simbolos: []
alias: [voto cuadrático, votación cuadrática, reparto de puntos, suma constante, créditos de voto, intensidad de una preferencia, quadratic voting, constant sum]
preguntas: ["¿Cómo sé cuánto le importa algo a la gente?", "¿Qué hago si todo sale muy importante?"]
respuesta: "Cada persona recibe los mismos créditos y compra votos para lo que le importa. Cada voto más por la misma opción cuesta más, y eso invita a repartir."
formula: |
  $$\n{1}{\sum_jv_j^2}\le\n{2}{100}$$
  1 abajo | los votos por cada opción, al cuadrado
  2 arriba | créditos de cada persona
  lee | la suma de los votos al cuadrado no pasa de cien créditos.
figura: puntos-intensidad
confunde:
  - [escalas, "**\"Si el 90 % dice que algo es muy importante, es la prioridad.\"** Es falso cuando todo saca 90 %. En la otra ficha cada pregunta se contesta sola. Aquí, dar a una cosa es quitar a otra."]
---
## La idea
Se pregunta qué tan importante es la seguridad, la salud, la limpieza y el transporte. **Todo sale "muy importante".** Contestar así no cuesta nada, y no dice qué hacer primero.

**La solución es dar un presupuesto.** Hay dos formas:

- **Reparto simple.** Cien puntos entre las opciones. Es fácil de explicar. Quien quiere influir pone los cien en una.
- **Voto cuadrático.** Cien créditos para comprar votos. Un voto cuesta 1, dos cuestan 4, tres cuestan 9. **El siguiente voto siempre es más caro.** Conviene repartir según cuánto importa cada cosa.

Se puede votar a favor o en contra.

**Cambia lo que se ve.** Unos investigadores probaron las dos maneras con unas 3200 personas en Estados Unidos, sobre diez propuestas. Con la escala de siete puntos, el 13 % dio respuestas extremas en ocho o más propuestas. Con créditos, muchas menos personas lo hicieron.

**Pide más esfuerzo.** Hay que explicarlo con un ejemplo y ayudar con la cuenta. En pantalla, el saldo se calcula solo.

## Un ejemplo resuelto
Son datos inventados. Rosa tiene 100 créditos y compra 8 votos para seguridad, 5 para salud y 3 para limpieza:
:::anota
$$\n{1}{8^2}+5^2+\n{2}{3^2}=98$$
1 arriba | 64 créditos en una sola
2 abajo | 9 créditos
:::
Le quedan 2 créditos. **Pasar de 8 a 9 votos en seguridad le costaría 17 más:** $81-64$.

**Un vecindario contestó de las dos maneras:**

| | Escala de 1 a 5 | Votos por persona |
|---|--:|--:|
| Seguridad | 4.8 | 6.1 |
| Salud | 4.7 | 5.0 |
| Limpieza | 4.6 | 1.9 |

En la escala, las tres empatan. Con créditos, la limpieza se queda atrás.

## Problemas
### Créditos que sobran
Con 100 créditos, una persona compra 7 votos para una opción, 5 para otra y 4 para una tercera. ¿Cuántos créditos le sobran?
:::respuesta 10
Correcto.
:::
:::si 84
Restaste los votos sin elevarlos al cuadrado.
:::
:::si 90
Esos son los que gastó.
:::
:::pista
$49+25+16$.
:::
:::solución
$$100-90=10$$
:::
### El voto siguiente
Una persona tiene 5 votos en una opción. ¿Cuántos créditos le cuesta agregar uno más?
:::respuesta 11
Correcto. El primero costó 1.
:::
:::si 36
Eso cuestan los seis juntos. Ya había pagado 25.
:::
:::si 1
Eso cuesta solo el primer voto.
:::
:::pista
$6^2-5^2$.
:::
:::solución
$$36-25=11$$
:::
### Todo es importante
En una encuesta, los doce servicios sacan entre 4.5 y 4.8 sobre 5. El municipio solo puede mejorar tres. ¿Qué se hace en la próxima?
:::opciones
- Dar un presupuesto de puntos o pedir que elijan los tres primeros :: Correcto. Así la persona tiene que dejar algo fuera.
- Usar una escala de 1 a 10 :: La gente pondría entre 9 y 10 a todo.
- Encuestar a más gente :: El margen bajaría, y las diferencias de 0.1 seguirían sin decir qué hacer.
:::
:::pista
¿Qué le cuesta a la persona poner 5 a todo?
:::
:::solución
La primera. Con doce opciones, [[mejor-peor|mejor y peor]] es otra salida, más fácil de contestar.
:::

## Cuándo no vale
- **Por teléfono o con poca escolaridad.** La cuenta de los cuadrados confunde. Unas fichas sobre la mesa ayudan.
- **Medir si algo importa en general.** Mide cuánto importa frente a las otras opciones de la lista. Si se cambia la lista, cambian los votos.
- **Decidir con dinero de verdad.** Si los créditos se compran, gana quien tiene más. En encuestas todos reciben lo mismo.
- **Grupos que se ponen de acuerdo.** Diez personas con un voto cada una pagan 10 créditos. Una sola pagaría 100 por diez votos.

## En R
```r
costo <- function(v) sum(v^2)
c(costo(c(8, 5, 3)), costo(c(7, 5, 4)))     # 98 90
diff((0:10)^2)                              # 1 3 5 7 9 11 13 15 17 19
```

## Para el informe
:::anota
"Cada persona repartió {1:100 créditos entre 12 servicios, con costo cuadrático}. {2:Seguridad recibió 6.1 votos por persona y limpieza, 1.9}. {3:En la escala de 1 a 5, las dos pasaban de 4.5}."
1 arriba | la regla que se usó
2 abajo | votos promedio
3 abajo | por qué se cambió la pregunta
:::

## Dónde leerlo
- <a href="https://www.sci.sdsu.edu/crmse/msed/papers/quarfoot2.pdf" target="_blank" rel="noreferrer">Quarfoot y otros, voto cuadrático en una encuesta</a>, abierto, en inglés. El experimento con las dos maneras de preguntar.
