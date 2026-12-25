---
en: Bass diffusion model
simbolos: ["p", "q", "F"]
alias: [modelo de Bass, difusión de innovaciones, adopción de tecnología, curva de adopción, imitadores, innovadores]
preguntas: ["¿Cuántos usarán un servicio nuevo cada año?", "¿Cuándo llegan las ventas a su punto más alto?"]
respuesta: "Se separa a quienes lo prueban solos de quienes esperan a ver a otros. Las adopciones suben mientras hay a quién imitar y bajan cuando ya quedan pocos."
formula: |
  $$\text{nuevos}=(\n{1}{p}+\n{2}{q}\cdot \n{3}{F})(1-F)$$
  1 arriba | parte que lo prueba por su cuenta
  2 abajo | fuerza de la imitación
  3 arriba | parte que ya lo usa
  lee | los que se suman este año son los que prueban solos más los que imitan, contados entre quienes todavía no lo usan.
figura: adopcion-producto
confunde:
  - [crecimiento, "**\"Creció 60 % el primer año, así que el tercero será cuatro veces mayor.\"** Es falso. Ese ritmo dura mientras haya mucha gente sin el producto. Después se frena solo."]
---
## La idea
Una empresa lanza una aplicación para pagar el agua. ¿Cuánta gente la usará cada año? Frank Bass propuso en 1969 separar dos motivos para probar algo nuevo:

- **Por cuenta propia.** Alguien la ve y la instala. Es una parte $p$ de los que faltan, siempre la misma.
- **Por imitación.** Alguien la instala porque otros ya la usan. Esa fuerza es $q\cdot F$ y crece con $F$, la parte que ya se sumó.

Al inicio casi no hay a quién imitar y todo va lento. Luego la imitación empuja. Al final **quedan pocos por convencer** y las altas bajan, aunque el producto siga siendo bueno.

En una recopilación de muchos productos, $p$ fue de 0.03 y $q$ de 0.38 al año, en promedio. Sirven como punto de partida cuando aún no hay ventas propias.

## Un ejemplo resuelto
Hay 100 000 hogares que podrían usarla y ya la usa el 46 %:
:::anota
$$(0.03+\n{1}{0.38\cdot0.46})\cdot\n{2}{0.54}\approx\n{3}{0.11}$$
1 arriba | empuje de quienes ya la usan
2 abajo | hogares que faltan
3 arriba | once de cada cien, este año
:::
Son unas **11 000 altas en el año.** El primer año fueron 3000. Con estos valores el máximo llega cerca del sexto año, y después cada año trae menos altas que el anterior.

Quien contrate personal suponiendo que el quinto año se repite para siempre tendrá gente de sobra en el noveno.

## Problemas
### Altas del segundo tramo
Un servicio puede llegar a 50 000 personas y ya lo usa el 20 %. Con 0.03 por cuenta propia y 0.38 de imitación, ¿cuántas altas nuevas habrá en el año?
:::respuesta 4240
Correcto.
:::
:::si 5300
Contaste a todos. Los que ya lo usan no se suman otra vez.
:::
:::si 1500
Es solo la gente que prueba por su cuenta, y sobre el total.
:::
:::pista
Primero la fuerza total, después cuántos faltan.
:::
:::solución
$(0.03+0.38\cdot0.2)\cdot0.8=0.0848$, y $0.0848\cdot50\,000=4240$.
:::
### Casi todos lo tienen
Un servicio ya lo usa el 90 % de 100 000 hogares. Gana 0.03 por cuenta propia y 0.38 por imitación. ¿Cuántas altas habrá en el año?
:::respuesta 3720
Correcto.
:::
:::si 37200
Falta multiplicar por el 10 % que aún no lo usa.
:::
:::pista
¿Qué parte falta?
:::
:::solución
$(0.03+0.38\cdot0.9)\cdot0.1=0.0372$. Sobre 100 000 hogares, 3720.
:::
### Seis meses de datos
Una app lleva seis meses y crece mucho. El gerente quiere saber cuál será su techo. ¿Qué le dicen los seis meses?
:::opciones
- Casi nada sobre el techo :: Correcto. Al comienzo, un techo de 50 000 y uno de 500 000 dan curvas muy parecidas.
- Que no tiene techo :: Todo mercado se acaba. Todavía no se nota.
- Que será seis veces lo de ahora :: Eso supone que el ritmo sigue igual, y no sigue.
:::
:::pista
¿En qué parte de la curva se nota que faltan pocos?
:::
:::solución
La primera. El techo se busca por otro lado: cuántos hogares tienen celular, pagan ese recibo y dicen que lo usarían.
:::

## Cuándo no vale
- **Compras que se repiten.** El modelo cuenta la primera vez, no cada pago.
- **Si el precio o la publicidad cambian mucho.** Los dos números dejan de ser fijos.
- **Si se copian los valores de un producto famoso.** Las tablas traen productos que tuvieron éxito. Los que fracasaron no están.

## Para el informe
:::anota
"Se esperan {1:unas 11 000 altas en el año de mayor movimiento}, si el mercado es de 100 000 hogares. {2:Los ritmos se tomaron de productos parecidos}, porque aún no hay ventas propias."
1 arriba | la cifra y el mercado supuesto
2 abajo | de dónde sale el ritmo
:::

## Dónde leerlo
- <a href="https://en.wikipedia.org/wiki/Bass_diffusion_model" target="_blank" rel="noreferrer">Bass diffusion model</a>, en inglés. De ahí salen los promedios, que resumen una revisión de Mahajan, Muller y Bass de 1995.
- <a href="https://faculty.washington.edu/sundar/NPM/BASS-Forecasting%20Model/Bass%20Model%20Technical%20Note.pdf" target="_blank" rel="noreferrer">Bass Model Technical Note</a>, Universidad de Washington, en inglés. Explica sus límites.
