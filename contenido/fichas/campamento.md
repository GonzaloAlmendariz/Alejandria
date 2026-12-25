---
en: sampling in camps and settlements
simbolos: []
alias: [encuesta en un campamento, muestra en un albergue, refugiados, damnificados, campo de refugiados, asentamiento, SENS, encuesta en emergencia]
preguntas: ["¿Cómo saco una muestra en un campamento?", "¿Cuántas familias visito para medir a los niños?"]
respuesta: "El método depende de si hay una lista, un orden o nada. En un lugar pequeño se visita a todos. Las visitas salen de los niños que se necesitan."
formula: |
  $$\text{hogares}=\frac{\n{1}{\text{niños}}}{\n{2}{t\cdot q}\cdot\n{3}{(1-f)}}$$
  1 arriba | los que hacen falta
  2 abajo | personas por hogar, por la parte que son niños
  3 arriba | los que sí contestan
  lee | los niños que se necesitan, divididos entre los niños por hogar y entre la parte que contesta.
figura: campamento
confunde:
  - [segmentos, "**\"En una emergencia no se puede sortear.\"** Es falso. Casi siempre hay un orden o un plano que alcanza. En la otra ficha se listan viviendas de una ciudad. Aquí, qué método usar según lo que se encuentra al llegar."]
---
## La idea
Un albergue recibió a 4000 damnificados. Hace falta saber en pocos días cuántos niños están desnutridos. El primer paso es ver qué hay:

| Lo que hay | Método |
|:--|:--|
| Menos de 2500 personas, y se llega a todas | Visitar a todos |
| Una lista al día | [[poblacion|Muestra al azar]] de la lista |
| Carpas en filas, sin lista | [[sistematico|Una de cada tantas]], caminando en orden |
| Ni lista ni orden | [[conglomerados|Grupos de carpas]], entre 25 y 45 grupos |

Es la regla de la guía de nutrición de la agencia de la ONU para los refugiados.

**De niños a hogares.** El cálculo de la muestra da niños. En el campo se visitan hogares. Se divide entre los niños que hay por hogar, y se agrega algo por los que no estén.

**Una ausencia no se reemplaza.** Se vuelve hasta dos veces el mismo día. Si la carpa está abandonada desde hace más de un mes, según los vecinos, sí se cambia por otra. **La diferencia importa:** una familia ausente existe y cuenta como falta de respuesta. Una carpa vacía no es de nadie.

## Un ejemplo resuelto
Son datos inventados. Se necesitan 380 niños. Hay 5 personas por hogar, el 15 % son niños de la edad buscada y se espera que falte el 8 %:
:::anota
$$\frac{\n{1}{380}}{\n{2}{5\cdot0.15}\cdot\n{3}{0.92}}=551$$
1 arriba | niños
2 abajo | 0.75 por hogar
3 arriba | contestan 92 de cada 100
:::
El albergue tiene 800 carpas en filas. $800/551=1.45$: habría que visitar dos de cada tres. **Conviene visitar a todas.** Con tan pocas carpas, elegir trae casi el mismo trabajo y más errores.

## Problemas
### Hogares para medir niños
Se necesitan 300 niños. Hay 6 personas por hogar, el 20 % son niños y se espera que falte el 10 %. ¿Cuántos hogares se visitan?
:::respuesta 278 1
Correcto.
:::
:::si 250
Olvidaste a los que faltarán.
:::
:::si 225
Multiplicaste por 0.90. Si van a faltar, hay que visitar más.
:::
:::pista
Hay $6\cdot0.20=1.2$ niños por hogar.
:::
:::solución
$$\frac{300}{1.2\cdot0.90}=277.8$$
Se redondea hacia arriba.
:::
### Método según el lugar
Un campamento tiene 9000 personas. No hay lista. Las carpas están en 14 filas ordenadas, y se sabe que son 1800. ¿Qué se hace?
:::opciones
- Se recorren las filas y se toma una carpa cada cierto número, con inicio al azar :: Correcto. Se sabe el total y hay un orden, así que no hace falta una lista.
- Se arman 30 grupos de carpas :: Sirve cuando no hay orden. Aquí daría más error con las mismas visitas.
- Se toman las carpas cercanas a la entrada :: Las cercanas suelen ser de quienes llegaron primero, que pueden estar mejor o peor.
:::
:::pista
¿Qué se tiene, además de no tener lista?
:::
:::solución
La primera. Con 300 hogares se toma una de cada 6.
:::
### Carpa sin gente
En una carpa elegida no hay nadie. Los vecinos dicen que la familia salió a buscar agua. ¿Qué se hace?
:::opciones
- Volver más tarde, hasta dos veces, y si no están, anotar ausencia :: Correcto. Cambiarla por otra deja fuera a las familias que pasan el día buscando agua, que pueden estar peor.
- Pasar a la carpa de al lado :: Se elige a quien está en casa.
- Anotarla como abandonada :: La familia vive ahí.
:::
:::pista
¿Quiénes están fuera durante el día?
:::
:::solución
La primera. Volver al final de la tarde suele bastar.
:::

## Cuándo no vale
- **La lista está vieja.** Si se usa para repartir comida, puede incluir a quien ya se fue. Se comprueba con 20 o 30 carpas antes de empezar.
- **La gente vive repartida en la ciudad.** Muchas familias desplazadas alquilan o viven con parientes. No están en ningún campamento, y hay que [[busqueda-grupo|buscarlas]].
- **La población cambia cada día.** Se anota la fecha del total que se usó.
- **El orden esconde algo.** Si cada décima carpa está junto al baño, tomar una de cada diez trae siempre la misma situación.

## En R
```r
hogares <- function(ninos, tam, q, falta) ceiling(ninos / (tam * q * (1 - falta)))
c(ejemplo = hogares(380, 5, .15, .08), problema = hogares(300, 6, .20, .10))     # 551 278
```

## Para el informe
:::anota
"Se visitaron {1:278 de 1800 hogares, una carpa de cada seis, con inicio al azar}. No se encontró a {2:21 familias, que no se reemplazaron}. {3:Los resultados corresponden a quienes vivían en el campamento el 3 de marzo}."
1 arriba | el método y el total
2 abajo | se informan las ausencias
3 abajo | la fecha, porque la gente se mueve
:::

## Dónde leerlo
- <a href="https://unhcr.org/sens/wp-content/uploads/sites/155/2020/09/UNHCR_SENS_Pre-Module_v3.pdf" target="_blank" rel="noreferrer">Guía SENS de ACNUR (2020)</a>, abierta y en inglés. Qué método elegir, cuántos hogares y cuándo reemplazar.
