---
en: baseline balance, covariate balance
simbolos: ["d"]
alias: [balance, balance inicial, tabla de balance, prueba de balance, balance table, diferencia estandarizada, standardized difference, equilibrio entre grupos]
preguntas: ["El sorteo salió con diferencias entre los grupos, ¿está mal hecho?", "¿Cómo leo una tabla de balance?"]
respuesta: "Es cuánto se parecen los grupos antes del programa. Se mira qué tan grande es cada diferencia, comparada con lo que varía la gente."
formula: |
  $$d=\frac{\n{1}{\bar x_1-\bar x_0}}{\n{2}{s}}$$
  1 arriba | la diferencia inicial entre los grupos
  2 abajo | cuánto varía ese dato de una persona a otra
  lee | la diferencia entre los dos promedios iniciales, dividida entre la desviación estándar.
figura: balance
confunde:
  - [sorteo, "**\"Una diferencia con p menor que 0.05 prueba que el sorteo falló.\"** Es falso. En un sorteo bien hecho, una de cada 20 variables sale así por azar. La otra ficha explica por qué el sorteo sirve aunque los grupos no queden idénticos."]
---
## La idea
Casi todo informe de un experimento abre con una tabla que compara a los dos grupos antes del programa. Esa tabla responde a dos preguntas distintas.

**Si el sorteo se ejecutó bien.** Con 20 variables, aunque todo esté bien, lo esperable es que una tenga una diferencia estadísticamente significativa. Que haya **alguna** ocurre 64 de cada 100 veces, si las variables no se relacionan entre sí. Lo que debe preocupar es que haya muchas más, que apunten todas en la misma dirección, o que el número de personas por grupo no sea el que se sorteó.

**Si una diferencia importa.** Eso depende de dos cosas: qué tan grande es y qué tanto anticipa el resultado. El valor p no dice ninguna de las dos. Con 10 000 personas, una diferencia sin importancia sale significativa. Con 60, una enorme puede no serlo.

Por eso se usa la **diferencia estandarizada** (*standardized difference*). Si la edad promedio difiere en 2 años y la gente varía con una desviación de 10, $d=0.2$. No hay un corte universal. Muchos informes señalan las que pasan de 0.1, y otros, las que pasan de 0.25.

**Qué hacer con una diferencia grande.** Si la variable anticipa el resultado, se [[ancova|ajusta por ella]], y conviene haber dicho de antemano por cuáles se ajustaría. Elegirlas después, según cuál salió significativa, altera la confianza del intervalo.

## Problemas
### Diferencia estandarizada
Los que recibirán el programa tienen 9.2 años de estudio en promedio y los demás, 8.6. La desviación estándar es 4. ¿Cuánto vale la diferencia estandarizada?
:::respuesta 0.15
Correcto.
:::
:::si 0.6
Esa es la diferencia en años. Falta compararla con lo que varía la gente.
:::
:::si 0.0375
Dividiste entre la varianza. Va la desviación estándar.
:::
:::pista
$(9.2-8.6)/4$.
:::
:::solución
$0.6/4=0.15$. La distancia entre los promedios es el 15 % de una desviación estándar.
:::
### Alguna diferencia por azar
Se comparan 10 variables sin relación entre sí y el sorteo se hizo bien. ¿Qué probabilidad hay de que al menos una dé $p<0.05$?
:::respuesta 0.401 0.005
Correcto. Ocurre en 4 de cada 10 experimentos bien hechos.
:::
:::si 0.05
Esa es la probabilidad con una sola variable.
:::
:::si 0.5
Sumaste 0.05 diez veces. Así se cuentan dos veces los casos en que falla más de una.
:::
:::pista
Calcula primero la probabilidad de que ninguna lo dé: $0.95^{10}$.
:::
:::solución
$1-0.95^{10}=1-0.599=0.401$. Es la cuenta de [[muchas|comparaciones múltiples]].
:::
### Lectura de una tabla de balance
Un experimento con 300 hogares compara 12 variables. Una sola tiene $p=0.03$: el número de habitaciones, con $d=0.25$. El resultado es la asistencia escolar. ¿Qué corresponde?
:::opciones
- Informarla y seguir con el análisis previsto :: Correcto. Una de 12 es lo que se espera del azar. Se puede mostrar además el resultado ajustado por habitaciones.
- Repetir el sorteo :: El programa ya se asignó, y el sorteo no muestra ninguna falla.
- Quitar hogares hasta igualar las habitaciones :: Eso deshace el sorteo: los que quedan ya no fueron elegidos por azar.
:::
:::pista
¿Cuántas de 12 esperarías por azar?
:::
:::solución
La primera. Se esperan $12\cdot0.05=0.6$ variables, así que una es normal.
:::

## Cuándo no vale
- **Sin sorteo, una tabla pareja no basta.** Muestra que se parecen en lo que se midió. En lo demás pueden ser muy distintos: ve [[sesgo-seleccion|sesgo de selección]].
- **La tabla se hace con todos los sorteados.** Si solo se encuestó a una parte, se revisa además a los que quedaron: ve [[perdidos|casos perdidos]].
- **Si se sortearon grupos enteros,** las pruebas tienen que contar con eso: ve [[agrupados|errores por conglomerado]].

## En R
```r
d_est <- function(x, con) (mean(x[con == 1]) - mean(x[con == 0])) / sd(x)
1 - 0.95^c(1, 10, 20)        # 0.05 0.40 0.64
# una sola prueba para todas las variables a la vez
# summary(lm(con ~ edad + estudios + hogar + ingreso))   # mirar el estadístico F
```

## Para el informe
:::anota
"De 12 características iniciales, {1:una difiere entre los grupos} (habitaciones, 0.25 desviaciones estándar), {2:lo que es esperable por azar}. Los resultados no cambian al ajustar por ella."
1 arriba | cuántas y de qué tamaño
2 abajo | con cuántas se compararon
:::

## Dónde leerlo
- Bruhn y McKenzie, <a href="https://openknowledge.worldbank.org/entities/publication/6275f349-4eb2-5162-ba0d-809ea39f80c0/full" target="_blank" rel="noreferrer">In Pursuit of Balance</a>, Banco Mundial. Desaconsejan elegir los controles según la significancia de la tabla.
- La evaluación de impacto en la práctica, capítulo 4, sobre cómo comprobar la asignación.
