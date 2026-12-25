---
en: what works, local effects of mining
simbolos: ["g"]
alias: [Yanacocha, minería y desarrollo local, compras locales, canon minero, contenido local, local procurement]
preguntas: ["¿Una mina mejora el ingreso de la zona?", "¿Qué pesa más, el canon o las compras locales?"]
respuesta: "Alrededor de Yanacocha, el ingreso real subió cuando la mina compró y contrató más en la zona. El efecto se perdía a unos 100 kilómetros."
formula: |
  $$\text{sube el ingreso}=\n{1}{0.17}\cdot\n{2}{g}$$
  1 arriba | respuesta hallada en el estudio
  2 abajo | por ciento que suben las compras
  lee | el ingreso sube 0.17 por ciento por cada uno por ciento que suben las compras y sueldos de la mina en la zona.
figura: peru-mina
confunde:
  - [log, "**\"Si las compras suben 100 %, el ingreso sube 17 %.\"** Es falso. La regla sirve para cambios chicos. Con el doble de compras, el mismo modelo da 12.5 %. Esa ficha explica por qué."]
  - [prueba-previas, "El estudio también supone que las zonas cercanas y lejanas iban parecido."]
---
## La idea
Una mina deja dinero por dos caminos. **Uno pasa por el Estado:** el canon llega a la municipalidad. **El otro va directo:** sueldos, comida, transporte y talleres de la zona.

Desde el año 2000, Yanacocha compró y contrató bastante más en Cajamarca. Un estudio comparó a los hogares a menos de 100 kilómetros de la ciudad con los más lejanos, entre 1997 y 2006:

- Por cada **10 % más** de compras y sueldos locales, el ingreso real de los hogares cercanos subió **1.7 %**.
- La pobreza bajó en la zona cercana.
- **Los precios también subieron:** la papa, el maíz y el alquiler. Por eso el ingreso se mide descontando precios.
- A más distancia, menos efecto.
- El gasto municipal pagado con el canon no mostró un efecto claro en el ingreso.

**Quién gana y quién pierde.** El campesino que vende papa gana con el precio más alto. Quien vive de un sueldo fijo y alquila puede perder, aunque el promedio suba.

En la cuenta, $g$ es el aumento de compras y sueldos locales, en por ciento.

## Un ejemplo resuelto
Una empresa piensa subir sus compras en la zona un 20 %.
:::anota
$$\n{1}{0.17}\cdot\n{2}{20}=\n{3}{3.4}$$
1 arriba | por ciento por cada 1 %
2 abajo | aumento de las compras
3 arriba | por ciento de ingreso real
:::
Un hogar cercano que gana 900 soles pasaría a unos 931, ya descontados los precios.

**Para otra mina, es una referencia y no un pronóstico.** Depende de que en la zona haya quien venda lo que la empresa necesita. Si compra todo en Lima, el número se acerca a cero.

## Problemas
### Aumento chico
Con la respuesta de 0.17, las compras locales suben 30 %. ¿Cuánto por ciento sube el ingreso?
:::respuesta 5.1
Correcto.
:::
:::si 0.51
Usaste 3 en lugar de 30.
:::
:::si 30
Es lo que suben las compras. El ingreso responde mucho menos.
:::
:::pista
0.17 por 30.
:::
:::solución
$0.17\cdot30=5.1$.
:::
### Ingreso y precios
En una zona minera, el sueldo de un docente sube 4 % y los precios suben 10 %. ¿Cuánto por ciento **baja** lo que puede comprar? Con una cifra decimal.
:::respuesta 5.5
Correcto. El promedio de la zona puede subir y esta persona perder.
:::
:::si 6
Restaste. Se acerca, y lo exacto es dividir 1.04 entre 1.10.
:::
:::si 4
Es lo que sube su sueldo en soles.
:::
:::pista
1.04 entre 1.10.
:::
:::solución
$1-1.04/1.10=0.0545$, que es 5.5 %.
:::
### Qué pedir a la empresa
Una empresa minera pregunta qué indicador muestra mejor su aporte al ingreso de la zona, según este estudio. ¿Cuál propones?
:::opciones
- Compras y sueldos pagados a gente y negocios de la zona :: Correcto. Fue lo que se movió junto con el ingreso.
- El canon transferido :: En este caso no se vio un efecto claro en el ingreso.
- El valor de lo que exporta :: Dice cuánto produce, y casi nada de lo que queda cerca.
:::
:::pista
¿Qué dinero llega directo a los hogares?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con un cambio muy grande,** no se multiplica. Se usa la ficha de logaritmos.
- **No mide agua, conflictos ni salud a largo plazo.** Un ingreso mayor no salda esas cuentas.
- **Es una sola mina,** grande y cerca de una ciudad con comercio.

## Para el informe
:::anota
"Según el caso Yanacocha, {1:10 % más de compras locales sube 1.7 % el ingreso real} en la zona cercana. {2:También suben los alimentos y el alquiler}. Proponemos {3:seguir las dos cosas, por tipo de hogar}."
1 arriba | el aporte
2 abajo | lo que también pasa
3 abajo | para ver quién pierde
:::

## Dónde leerlo
- Aragón y Rud, <a href="https://www.mnb.hu/letoltes/paper-aragon-20091109.pdf" target="_blank" rel="noreferrer">versión de trabajo de 2009</a>, en inglés. Se publicó en 2013 en American Economic Journal: Economic Policy. Se leyó la versión de trabajo, salvo el tramo final, y las cifras son de ella.
