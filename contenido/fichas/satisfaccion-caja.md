---
en: top-two-box satisfaction
simbolos: []
alias: [satisfacción, top two box, dos respuestas más altas, porcentaje de satisfechos, csat, esfuerzo del cliente, satisfacción del usuario, top-2-box, customer satisfaction]
preguntas: ["¿Promedio o porcentaje de satisfechos?", "¿Qué es top two box?"]
respuesta: "Es el porcentaje que marca las dos respuestas más altas de una escala, como 4 y 5 de 5. Se entiende rápido y esconde a los demás."
formula: |
  $$\text{satisfechos}=\frac{\n{1}{f_4+f_5}}{\n{2}{\text{todas}}}$$
  1 arriba | las que marcaron 4 o 5
  2 abajo | también las que marcaron 1, 2 o 3
  lee | cuántas marcaron una de las dos respuestas más altas, entre todas.
figura: satisfaccion-caja
confunde:
  - [nps, "**\"60 % de satisfechos y 60 de recomendación es lo mismo.\"** Es falso: la recomendación resta a los que no recomendarían y puede ser negativa. La otra ficha trae esa cuenta y su error. Aquí nadie se resta."]
---
## La idea
"¿Qué tan satisfecho está con la atención?", de 1 a 5. Hay que llevarlo a un número. **Se usan dos, y conviene mostrar los dos:**

- **Las dos más altas.** "El 60 % está satisfecho". Todos lo entienden.
- **El promedio.** "3.5 de 5". Usa todas las respuestas y nota cambios que el otro no ve, como pasar de 1 a 3.

**Qué dice la investigación.** Un estudio siguió a clientes de 93 empresas en los Países Bajos y miró dos años después quién seguía. **El porcentaje de las dos más altas fue lo que mejor lo anticipó.** El índice de recomendación quedó cerca. La pregunta por el esfuerzo, "¿qué tan fácil fue?", casi no anticipó nada. Lo mejor cambiaba según el rubro.

**La pregunta por el esfuerzo tiene otro uso:** señala qué trámite arreglar.

**Se fija antes qué se cuenta.** Elegir entre "4 y 5" y "solo 5" después de ver los datos permite contar la historia que uno quiera.

## Un ejemplo resuelto
Son datos inventados. Cien respuestas en cada oficina:

| Oficina | 1 | 2 | 3 | 4 | 5 | 4 y 5 | Promedio |
|:--|--:|--:|--:|--:|--:|--:|--:|
| Ate | 10 | 10 | 20 | 40 | 20 | 60 % | 3.5 |
| Comas | 40 | 0 | 0 | 10 | 50 | 60 % | 3.3 |

:::anota
$$\n{1}{\frac{40+20}{100}}=60\,\%\qquad\n{2}{\frac{10+50}{100}}=60\,\%$$
1 abajo | Ate
2 abajo | Comas
:::
**Tienen el mismo porcentaje de satisfechos.** Pero en Comas 40 de cada 100 marcaron la peor respuesta. Una barra con las cinco partes lo muestra enseguida.

## Problemas
### Porcentaje de satisfechos
De 200 personas, 70 marcan 4 y 50 marcan 5. ¿Qué porcentaje está satisfecho?
:::respuesta 60
Correcto.
:::
:::si 25
Contaste solo a las que marcaron 5.
:::
:::si 35
Contaste solo a las que marcaron 4.
:::
:::pista
$70+50$ de 200.
:::
:::solución
$$120/200=60\,\%$$
:::
### Promedio de la escala
En una oficina, de cada 100 personas, 20 marcan 1, 10 marcan 2, 10 marcan 3, 30 marcan 4 y 30 marcan 5. ¿Cuál es el promedio?
:::respuesta 3.4
Correcto.
:::
:::si 3
Ese es el promedio de los números 1 a 5, sin mirar cuántas personas marcaron cada uno.
:::
:::si 60
Ese es el porcentaje que marcó 4 o 5.
:::
:::pista
$20\cdot1+10\cdot2+10\cdot3+30\cdot4+30\cdot5$, entre 100.
:::
:::solución
$$340/100=3.4$$
:::
### Mejora que no se ve
Después de capacitar al personal, el porcentaje de satisfechos sigue en 60 %. El promedio subió de 3.1 a 3.5. ¿Qué pasó?
:::opciones
- Los descontentos quedaron menos descontentos :: Correcto. Pasaron de 1 a 2 o a 3, y eso no entra en las dos más altas.
- Nada, porque el porcentaje no cambió :: El porcentaje no ve lo que pasa debajo de 4.
- Hay un error, los dos deberían moverse juntos :: Miran partes distintas de la escala.
:::
:::pista
¿Qué cambios no pasan de 3 a 4?
:::
:::solución
La primera. Se muestra la barra completa de antes y de después.
:::

## Cuándo no vale
- **Comparar escalas distintas.** El 4 y 5 de una escala de cinco no equivale al 9 y 10 de una de diez.
- **Todos contentos.** Si el 95 % marca 4 o 5, se usa solo la más alta para ver diferencias.
- **Grupos chicos.** Con 40 personas, un cambio de 60 a 70 % son cuatro. Va con su margen.
- **La pregunta la hace quien atiende.** Con esa persona delante, casi nadie marca 1.

## En R
```r
ate <- c(10, 10, 20, 40, 20); comas <- c(40, 0, 0, 10, 50); otra <- c(20, 10, 10, 30, 30)
sapply(list(ate, comas, otra), function(f) c(altas = sum(f[4:5]), promedio = sum(1:5 * f) / 100))      # 60 3.5, 60 3.3, 60 3.4
```

## Para el informe
:::anota
"{1:El 60 % marcó 4 o 5 en una escala de 5}. {2:El promedio fue 3.5}. {3:Una de cada diez personas marcó la peor respuesta}."
1 arriba | qué se cuenta como satisfecho
2 abajo | usa a todas
3 abajo | la otra punta
:::

## Dónde leerlo
- <a href="https://pure.rug.nl/ws/portalfiles/portal/17052354/In_press_version_IJRM.pdf" target="_blank" rel="noreferrer">Qué medida anticipa que un cliente se quede</a>, abierto. Las tres preguntas comparadas en 93 empresas.
- <a href="https://measuringu.com/top-top-two-bottom-net-box/" target="_blank" rel="noreferrer">Sauro, una caja, dos o la de abajo</a>, abierto. Qué se pierde al juntar respuestas.
