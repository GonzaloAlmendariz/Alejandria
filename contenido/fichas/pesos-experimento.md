---
en: weights in survey experiments
simbolos: []
alias: [pesos en un experimento de encuesta, efecto en la muestra y en la población, PATE, SATE, ponderar un experimento, experimento con panel en línea]
preguntas: ["¿Uso los pesos para calcular el efecto?", "¿El efecto de un panel vale para todo el país?"]
respuesta: "Los pesos cambian el efecto solo si el mensaje actúa distinto en los grupos que la muestra tiene de más o de menos. Si son desiguales, agregan error."
formula: |
  $$\tau_{\text{población}}=\n{1}{W_1}\n{2}{\tau_1}+W_2\tau_2$$
  1 abajo | parte de la población en ese grupo
  2 arriba | efecto en ese grupo
  lee | el efecto de cada grupo, por la parte de la población que es ese grupo, y todo sumado.
figura: pesos-experimento
confunde:
  - [pesos-regresion, "**\"La muestra no representa al país, así que el efecto está mal.\"** Es falso sin más datos. Si el mensaje mueve igual a todos, la mezcla de gente no importa. En la otra ficha están los pesos en cualquier regresión. Aquí, cuando hay un sorteo de versiones."]
---
## La idea
Haces un experimento en un panel de internet. Hay muchos jóvenes y pocos mayores. Los dos grupos del experimento son comparables, porque se sortearon. Pero no se parecen al país.

Hay dos efectos distintos:
- El **efecto en la muestra:** lo que pasó con quienes contestaron.
- El **efecto en la población:** lo que pasaría con todos.

**Son iguales si el mensaje mueve igual a todos.** También si lo mueve distinto, pero en grupos que la muestra tiene en su proporción correcta. Solo se separan cuando se juntan las dos cosas: el efecto cambia según el grupo, y ese grupo está de más o de menos.

**Los pesos cobran su precio.** En 92 experimentos hechos con un panel, usar pesos subió el error estándar 32 % en promedio. Los efectos que se distinguían del azar bajaron de 71 % a 57 %. Los dos efectos no difirieron en ninguna dirección constante.

## Un ejemplo resuelto
Son datos inventados. La muestra tiene 70 % de menores de 40 años y la población, 40 %.

| | En la muestra | En la población | Efecto |
|:--|--:|--:|--:|
| Menores de 40 | 0.70 | 0.40 | 12 puntos |
| De 40 a más | 0.30 | 0.60 | 4 puntos |

:::anota
$$\n{1}{0.70\cdot12+0.30\cdot4}=9.6\qquad\n{2}{0.40\cdot12+0.60\cdot4}=7.2$$
1 arriba | muestra, sin pesos
2 abajo | población, con pesos
:::
**Sin pesos se diría 9.6. En el país serían 7.2.** Los menores de 40 llevan peso $0.40/0.70=0.57$ y los demás, 2. Esos pesos desiguales suben el error estándar cerca de 20 %.

Si el efecto fuera 8 en los dos grupos, las dos cuentas darían 8. Los pesos solo agregarían error.

## Problemas
### Efecto en la población
La muestra tiene la mitad de gente urbana y la mitad rural. En la población son 80 % y 20 %. El efecto es 10 puntos en la zona urbana y 5 en la rural. ¿Cuál es el efecto en la población, en puntos?
:::respuesta 9 puntos
Correcto.
:::
:::si 7.5
Ese es el efecto en la muestra, con mitad y mitad.
:::
:::si 15
Sumaste los dos efectos. Cada uno se multiplica por la parte de la población.
:::
:::pista
$0.8\cdot10$, y falta la parte rural.
:::
:::solución
$$0.8\cdot10+0.2\cdot5=9$$
:::
### Utilidad de los pesos
En un panel hay demasiadas personas con estudios superiores. ¿Cuándo da lo mismo usar pesos o no?
:::opciones
- Cuando el efecto es igual con estudios y sin ellos :: Correcto. Cualquier mezcla de números iguales da el mismo número.
- Cuando el sorteo de los mensajes fue correcto :: El sorteo hace válida la comparación dentro de la muestra. No dice si vale para otra mezcla de gente.
- Cuando la muestra es muy grande :: Con más gente del mismo tipo, la mezcla sigue igual.
:::
:::pista
¿Qué cambia al cambiar la mezcla?
:::
:::solución
La primera. Por eso se empieza mirando si el efecto cambia entre los grupos que están de más.
:::
### Dos resultados en el informe
Sin pesos, el efecto es 6 puntos, con error estándar 2. Con pesos, 5, con error estándar 3. ¿Qué se escribe?
:::opciones
- Que hubo efecto en la muestra, y que el del país es parecido pero impreciso :: Correcto. Los dos números son cercanos, y el segundo no se distingue del azar.
- Que en el país no hay efecto :: Un resultado impreciso no prueba que el efecto sea cero.
- Solo el primero, porque es significativo :: El lector debe saber que para el país hay más duda.
:::
:::pista
¿Qué pregunta contesta cada uno?
:::
:::solución
La primera. Se informan los dos, y se dice cuál estaba previsto como principal.
:::

## Cuándo no vale
- **Falta gente de un grupo.** Si no hay nadie sin internet, ningún peso dice qué pasaría con ellos.
- **Los grupos que importan no están en los pesos.** Se pondera por edad y zona, y el efecto quizá depende del interés en el tema.
- **Los efectos por grupo son imprecisos.** Con pocos mayores, su efecto puede salir de cualquier tamaño. Ve [[efectos-grupo|efectos distintos por grupo]].
- **Se elige al ver los datos.** Tener dos resultados invita a mostrar el mejor. Se decide antes, en el [[plan-analisis|plan de análisis]].

## En R
```r
m <- c(.7, .3); W <- c(.4, .6); ef <- c(12, 4); w <- W / m
c(muestra = sum(m * ef), poblacion = sum(W * ef), problema = sum(c(.8, .2) * c(10, 5)))   # 9.6 7.2 9.0
round(c(w, error = sqrt(sum(m * w^2))), 2)                                                # 0.57 2.00 1.20
# Con la base y su diseño d: survey::svyglm(y ~ mensaje, design = d)
```

## Para el informe
:::anota
"El mensaje aumentó el acuerdo {1:9.6 puntos entre quienes participaron}. Ponderado por edad, {2:el efecto estimado para la población es 7.2}. {3:El panel no incluye a personas sin internet}."
1 arriba | efecto en la muestra
2 abajo | el que se generaliza
3 abajo | lo que los pesos no arreglan
:::

## Dónde leerlo
- <a href="https://arxiv.org/pdf/1703.06808" target="_blank" rel="noreferrer">Miratrix, Sekhon, Theodoridis y Campos (2018)</a>, abierto y en inglés. Los 92 experimentos y cuándo ponderar.
