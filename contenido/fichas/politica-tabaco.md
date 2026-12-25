---
en: what works, tobacco taxes
simbolos: ["T", "Q"]
alias: [impuesto al tabaco, cigarrillos, elasticidad precio, tobacco tax, recaudación, impuesto selectivo]
preguntas: ["¿Subir el impuesto al cigarro reduce el consumo?", "¿Se recauda más o menos al subir un impuesto?"]
respuesta: "En el Perú, si el precio del cigarro sube 10 %, el consumo baja cerca de 7 %. Aun así se recauda más, porque el impuesto sube más."
formula: |
  $$\text{recaudación}=\n{1}{T}\cdot\n{2}{Q}$$
  1 abajo | impuesto por cajetilla
  2 abajo | cajetillas vendidas
  lee | la recaudación es el impuesto por cajetilla, por las cajetillas vendidas.
figura: politica-tabaco
confunde:
  - [politica-bebidas, "Con las gaseosas el consumo responde más: baja 1.59 % por cada 1 % de precio. Quien fuma tiene menos facilidad para dejarlo."]
---
## La idea
Un ministro quiere subir el impuesto al tabaco. Le dicen dos cosas: "la gente fumará igual" y "se venderá menos y perderemos dinero". **No pueden ser verdad las dos.** Se mira cuánto responde el consumo.

Un estudio con datos peruanos de 1993 a 2012 estimó que **un precio 10 % más alto baja el consumo cerca de 7 %.** Ese 0.7 se llama elasticidad.

Como es menor que 1, la venta baja menos de lo que sube el precio. Y el impuesto es solo una parte del precio. **Para subir el precio 20 %, el impuesto por cajetilla puede tener que subir 40 %.** Por eso se recauda más.

$T$ es el impuesto por cajetilla y $Q$, las cajetillas que se venden.

## Un ejemplo resuelto
Cifras inventadas, con la respuesta del estudio. Una cajetilla cuesta 20 soles y 10 son impuesto. Se venden 100 millones. El impuesto sube a 14 y el precio, a 24.

El precio subió 20 %. El consumo baja $0.7\cdot20=14\,\%$, a 86 millones:
:::anota
$$\n{1}{14}\cdot\n{2}{86}=1204$$
1 abajo | soles por cajetilla
2 abajo | millones de cajetillas
:::
Antes se recaudaban $10\cdot100=1000$ millones. **Se fuma 14 % menos y se recauda 20 % más.**

## Problemas
### Consumo
El precio sube 15 % y el consumo baja 0.7 % por cada 1 % de precio. ¿Cuánto baja el consumo, en porcentaje?
:::respuesta 10.5
Correcto.
:::
:::si 15
Supusiste que baja lo mismo que sube el precio.
:::
:::pista
0.7 por cada uno.
:::
:::solución
$0.7\cdot15=10.5$.
:::
### Recaudación
El impuesto pasa de 8 a 12 soles y las ventas, de 50 a 45 millones de cajetillas. ¿Cuántos millones de soles más se recaudan?
:::respuesta 140
Correcto.
:::
:::si 200
Olvidaste que se vende menos.
:::
:::si 540
Es la recaudación nueva. Falta restar la anterior.
:::
:::pista
Calcula las dos recaudaciones.
:::
:::solución
$12\cdot45-8\cdot50=540-400=140$.
:::
### El contrabando
La industria dice: "subirá el contrabando". ¿Cómo se responde?
:::opciones
- Midiendo cajetillas sin impuesto antes y después :: Correcto. Es posible, y se puede contar.
- Es mentira :: Ocurre en algunos sitios. Negarlo quita credibilidad.
- Entonces no se debe subir :: Depende de cuánto. Puede ser menor que la baja del consumo.
:::
:::pista
¿La venta legal es todo el consumo?
:::
:::solución
La primera. Se recogen cajetillas usadas en la calle y se mira cuántas no tienen el sello.
:::

## Cuándo no vale
- **Subidas muy grandes.** El 0.7 sirve para cambios moderados.
- **Si suben los ingresos.** Con más dinero, la gente compra más. Por eso el impuesto se actualiza cada año.
- **Salud.** Menos ventas no son todavía menos enfermos. Eso tarda años.
- **Quién paga.** En ese estudio los hogares pobres redujeron menos que los ricos, así que el impuesto les pesa más.

## Para el informe
:::anota
"Con {1:un precio 20 % más alto, el consumo bajaría cerca de 14 %}. {2:La recaudación subiría 20 %, si no crece el contrabando}."
1 arriba | con la respuesta medida en el Perú
2 abajo | el supuesto que falta vigilar
:::

## Dónde leerlo
- <a href="https://scielosp.org/article/rpsp/2016.v40n4/250-255" target="_blank" rel="noreferrer">Demanda de cigarrillos en el Perú</a>, Revista Panamericana de Salud Pública (2016). La cifra de largo plazo viene de dos análisis distintos que casi coinciden.
