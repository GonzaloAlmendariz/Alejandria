---
en: multi-arm trials, treatment arms
simbolos: ["k", "n_0", "n_1"]
alias: [varias versiones, varios tratamientos, brazos de tratamiento, multi-arm, comparar modalidades, prueba A/B, dosis, intensidad]
preguntas: ["¿Cómo comparo dos versiones de un programa?", "¿Cuánta gente va en el grupo de control si hay varias versiones?"]
respuesta: "Es un sorteo con más de dos grupos. Permite saber cuál versión sirve más, y necesita más gente que comparar el programa con nada."
formula: |
  $$\n{1}{n_0}=\n{2}{\sqrt k}\;\n{3}{n_1}$$
  1 arriba | personas en el control
  2 abajo | la raíz del número de versiones
  3 arriba | personas en cada versión
  lee | el control lleva la raíz del número de versiones por la gente de cada versión.
figura: varias-versiones
confunde:
  - [muchas, "**\"La versión que salió significativa es mejor que la que no.\"** Es falso. Para decirlo hay que comparar una versión con la otra, y esa diferencia tiene su propio error. La otra ficha trata del exceso de alarmas al hacer muchas pruebas."]
---
## La idea
Muchos clientes no preguntan si el programa sirve, porque ya decidieron tenerlo. Preguntan **cómo** darlo: con visitas o por mensajes, en tres meses o en seis, con o sin un bono. Se responde sorteando la versión.

**Cada pregunta es una comparación.** Con un control y dos versiones hay tres: A contra nada, B contra nada y A contra B. La última suele ser la que importa y la más difícil. Si A sube 6 puntos y B sube 4, entre ellas hay solo 2, y ver un efecto tres veces menor que 6 necesita nueve veces más gente.

**Reparto de la gente.** El control participa en todas las comparaciones contra nada, así que conviene hacerlo más grande que cada versión. La mejor proporción es la raíz del número de versiones. Con 4 versiones, el control lleva el doble que cada una.

Sale de buscar el menor error con un total fijo. La varianza de una comparación es proporcional a $\tfrac1{n_0}+\tfrac1{n_1}$, y el total es $n_0+kn_1$:
:::anota
$$\n{1}{\frac1{n_0^2}}=\n{2}{\frac1{k\,n_1^2}}\;\Rightarrow\;n_0=\sqrt k\,n_1$$
1 arriba | lo que baja la varianza al agregar uno al control
2 abajo | lo que baja si ese uno se reparte entre las $k$ versiones
:::
Si la pregunta principal es A contra B, ese reparto no sirve: conviene poner la gente en A y en B.

**Sin grupo de control.** Se puede, si nadie duda de que el programa ayuda. Se sabrá cuál versión es mejor, y no cuánto sirve cada una.

## Problemas
### Reparto con cuatro versiones
Hay 1200 personas, 4 versiones y un control. La pregunta es cuánto sirve cada versión frente a no recibir nada. ¿Cuántas personas van en el control?
:::respuesta 400 personas
Correcto: 400 en el control y 200 en cada versión.
:::
:::si 240
Ese es el reparto igual, 1200 entre 5. El control se usa en cuatro comparaciones y conviene que sea mayor.
:::
:::si 600
La mitad es lo mejor con una sola versión.
:::
:::pista
El control lleva $\sqrt4=2$ veces lo de cada versión.
:::
:::solución
Si cada versión lleva $n_1$, el total es $2n_1+4n_1=6n_1=1200$. Sale $n_1=200$ y el control, 400.
:::
### Muestra para comparar dos versiones
Con 300 personas por grupo se detecta un efecto de 6 puntos frente al control. ¿Cuántas personas **por grupo** hacen falta para detectar una diferencia de 3 puntos entre dos versiones?
:::respuesta 1200
Correcto. La mitad del efecto necesita el cuádruple de gente.
:::
:::si 600 raiz-del-tamano
El error baja con la raíz del tamaño. Con el doble de gente baja solo a 0.71.
:::
:::pista
$(6/3)^2$.
:::
:::solución
$300\cdot(6/3)^2=1200$ por grupo.
:::
### Versión ganadora
Con visitas, el efecto fue de 5 puntos (error estándar 2). Con mensajes, de 3 (error estándar 2). El primero es estadísticamente significativo y el segundo no. ¿Se recomiendan las visitas?
:::opciones
- Falta comparar una con otra: la diferencia es de 2 puntos y no se distingue de cero :: Correcto. Con esos datos, los mensajes podrían ser igual de buenos, y además cuestan menos.
- Sí, porque es la única que funcionó :: Que una sea significativa y la otra no, no quiere decir que sean distintas.
- No, porque ninguna funcionó :: La primera sí muestra un efecto distinto de cero.
:::
:::pista
¿Cuál es el error estándar de $5-3$?
:::
:::solución
La primera. Si los errores fueran independientes, el de la diferencia sería $\sqrt{4+4}=2.8$, mayor que los 2 puntos. Como las dos se comparan con el mismo control, el error es algo menor, de 2 si los tres grupos son iguales. El intervalo sigue incluyendo el cero.
:::

## Cuándo no vale
- **Cada versión agregada le quita gente a las demás.** Con presupuesto fijo, dos versiones bien medidas informan más que cinco mal medidas.
- **La regla de la raíz supone** que todas las versiones importan igual, cuestan igual y varían igual. Si una versión cuesta mucho más, lleva menos gente.
- **Si alguien puede recibir las dos cosas a la vez,** conviene un [[diseno-factorial|diseño factorial]]. Si hay muchas versiones y la respuesta llega en días, una [[asignacion-adaptativa|asignación por rondas]].
- **Si los grupos se hablan,** el que recibe menos puede desanimarse o copiar al otro: ve [[derrames|derrames]].

## En R
```r
reparto <- function(n, k) { n1 <- n / (k + sqrt(k)); c(control = sqrt(k) * n1, cada_version = n1) }
reparto(1200, 4)        # 400 y 200
reparto(1200, 1)        # 600 y 600
```

## Para el informe
:::anota
"Las visitas y los mensajes mejoraron la asistencia. {1:La diferencia entre las dos es de 2 puntos y no es estadísticamente significativa}. {2:Los mensajes cuestan la quinta parte}."
1 arriba | la comparación que importa
2 abajo | lo que ayuda a decidir
:::

## Dónde leerlo
La evaluación de impacto en la práctica, capítulo 10, sobre programas con varias versiones.
