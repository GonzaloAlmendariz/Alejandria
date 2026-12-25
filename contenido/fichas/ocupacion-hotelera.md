---
en: bed occupancy rate, net occupancy rate
simbolos: []
alias: [ocupación hotelera, tasa de ocupación, ocupación de camas, habitaciones ocupadas, pernoctaciones, noches de hotel, occupancy rate]
preguntas: ["¿Qué tan llenos están los hoteles?", "¿Por qué dos informes dan ocupaciones distintas?"]
respuesta: "Es la parte de las camas ofrecidas que se usó. Se dividen las noches que durmieron los huéspedes entre las camas por los días en que estuvieron abiertas."
formula: |
  $$O=\frac{\n{1}{g}}{\n{2}{c}\cdot\n{3}{d}}$$
  1 arriba | noches de huésped del mes
  2 abajo | camas ofrecidas
  3 abajo | días que se ofrecieron
  lee | la ocupación son las noches de huésped, entre las camas por los días.
figura: ocupacion-hotelera
confunde:
  - [visitante-turista, "**\"Los hoteles están al 40 %, así que hay pocos turistas.\"** Es falso: muchos duermen donde la familia, y pudieron abrir hoteles nuevos. En la otra ficha se define quién es turista. Aquí se mide cuánto se usa lo que hay."]
---
## La idea
Un gremio dice que la ocupación es 38 % y otro, 55 %, del mismo mes y la misma ciudad. **Los dos pueden estar bien.** Hay tres decisiones detrás:

- **Camas o habitaciones.** Una persona sola en un cuarto doble ocupa 100 % de la habitación y 50 % de las camas. La ocupación por habitación casi siempre sale más alta.
- **Días abiertos o días del mes.** Un hotel que cierra dos semanas tiene menos camas ofrecidas. La tasa **neta** cuenta solo los días en que estuvieron disponibles. La **bruta** cuenta todo el mes.
- **Qué hoteles.** En Europa los países pueden dejar fuera a los de menos de diez camas. Los más chicos suelen faltar en los registros.

**De llegadas a noches.** Una **llegada** es una persona que se registra. Si 1000 personas se quedan 3 noches cada una, son 3000 noches.

**Un promedio del mes esconde los fines de semana.** Un 40 % puede ser 90 % los sábados y 25 % de lunes a jueves. Para decidir si hace falta otro hotel se mira por día.

## Un ejemplo resuelto
Son datos inventados. Una ciudad tiene 500 camas. En abril llegaron 2500 huéspedes, que se quedaron 2.4 noches en promedio. Un hotel de 100 camas cerró diez días:

:::anota
$$\frac{\n{1}{2500\cdot2.4}}{\n{2}{500\cdot30-100\cdot10}}=42.9\,\%$$
1 arriba | 6000 noches
2 abajo | 14 000 camas por noche
:::
La bruta es $6000/15\,000=40\,\%$.

**Por habitación.** Se vendieron 4000 noches de habitación, de 7000 ofrecidas: 57.1 %. Hay 1.5 personas por habitación vendida, y dos camas en cada una.

## Problemas
### Ocupación de camas
Un hotel de 60 camas abrió los 30 días y sumó 1080 noches de huésped. ¿Cuál es su ocupación de camas?
:::respuesta 60 %
Correcto.
:::
:::si 18
Esas son las noches por cama en el mes. Falta dividir entre los 30 días.
:::
:::si 36
Esas son las camas ocupadas en una noche promedio.
:::
:::pista
$1080/(60\cdot30)$.
:::
:::solución
$$\frac{1080}{1800}=60\,\%$$
:::
### Noches y llegadas
Una ciudad tuvo 9000 noches de huésped y 3600 llegadas en el mes. ¿Cuántas noches se quedó cada huésped, en promedio?
:::respuesta 2.5
Correcto.
:::
:::si 0.4
Dividiste al revés.
:::
:::si 300
Esas son las noches por día del mes.
:::
:::pista
$9000/3600$.
:::
:::solución
$$\frac{9000}{3600}=2.5$$
:::
### Baja de la ocupación
En un año, las noches de huésped subieron 10 % y la ocupación bajó de 50 a 44 %. ¿Qué pasó?
:::opciones
- Se abrieron muchas camas: la oferta creció 25 % :: Correcto. $1.10/1.25=0.88$, y $50\cdot0.88=44$.
- El turismo cayó :: Las noches subieron.
- Hay un error: no pueden ir en sentidos opuestos :: Sí pueden, cuando las camas crecen más que los huéspedes.
:::
:::pista
¿Qué hay abajo en la fórmula?
:::
:::solución
La primera. Por eso se publican las noches junto con la ocupación.
:::

## Cuándo no vale
- **Medir el turismo.** No ve a quien duerme en casa de familia ni en departamentos alquilados por internet.
- **Con hoteles que no responden.** Si faltan los que están peor, la tasa sale alta. Se reporta cuántos contestaron.
- **Decir si un hotel gana dinero.** Se puede llenar con precios muy bajos.

## En R
```r
noches <- 2500 * 2.4; camas <- 500 * 30 - 100 * 10
round(100 * c(neta = noches / camas, bruta = noches / (500 * 30), habitacion = 4000 / 7000), 1)
# 42.9 40.0 57.1
round(50 * 1.10 / 1.25)      # 44
```

## Para el informe
:::anota
"La {1:ocupación neta de camas} fue de {2:43 % en abril}. {3:Respondieron 38 de los 45 establecimientos con diez camas o más}. {4:Los sábados llegó a 85 %}."
1 arriba | cuál de las tasas
2 abajo | el periodo
3 abajo | quién entra y quién respondió
4 abajo | lo que el promedio esconde
:::

## Dónde leerlo
- <a href="https://ec.europa.eu/eurostat/cache/metadata/en/tour_occ_esms.htm" target="_blank" rel="noreferrer">Eurostat, ocupación de alojamientos</a>, abierto, en inglés. Llegadas, noches, tasa neta y qué establecimientos quedan fuera.
- <a href="https://stat.fi/meta/kas/vuodekaytaste_en.html" target="_blank" rel="noreferrer">Oficina de estadística de Finlandia</a>, abierto, en inglés. La diferencia entre tasa neta y bruta, en dos líneas.
