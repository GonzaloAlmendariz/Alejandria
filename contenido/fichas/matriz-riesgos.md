---
en: risk matrix, expected loss
simbolos: ["p", "c"]
alias: [matriz de riesgos, mapa de riesgos, gestión de riesgos, probabilidad por impacto, risk matrix, risk register, expected loss, heat map]
preguntas: ["¿Cómo ordeno los riesgos de un proyecto?", "¿Está bien multiplicar probabilidad por impacto del 1 al 5?"]
respuesta: "Se estima qué tan probable es cada riesgo y cuánto costaría, con unidades. Multiplicar notas del 1 al 5 puede poner primero el riesgo que menos cuesta."
formula: |
  $$\text{pérdida esperada}=\n{1}{p}\cdot\n{2}{c}$$
  1 arriba | probabilidad de que ocurra
  2 abajo | lo que costaría, en soles
  lee | la pérdida esperada es la probabilidad de que ocurra por lo que costaría.
figura: matriz-riesgos
confunde:
  - [valor-esperado, "Esa usa la misma cuenta para elegir entre opciones. Esta ordena lo que puede salir mal en un proyecto."]
  - [criterios-multiples, "**\"El riesgo sacó 8 puntos y el otro también, así que son iguales.\"** Es falso. Las notas del 1 al 5 son puestos, y los puestos no se multiplican. La otra ficha combina notas para elegir, y también avisa de esto."]
---
## La idea
Casi toda propuesta trae una **matriz de riesgos**: una tabla con cada problema posible, una nota de probabilidad y otra de impacto. Se multiplican y los más altos van en rojo.

El trabajo útil es la lista. La multiplicación es lo que falla, porque un impacto 4 no es el doble de un impacto 2. En muchas escalas es cien veces más. Con **unidades** la cuenta sí tiene sentido:

- $p$: **la probabilidad** de que ocurra durante el proyecto.
- $c$: **el costo** si ocurre, en soles o en días.

Se hace en cuatro pasos:

1. **Escribir el riesgo completo:** causa, hecho y consecuencia. "Lluvia" no es un riesgo. "Si llueve en marzo, no se llega a 6 distritos y el campo se atrasa 3 semanas", sí.
2. **Estimar $p$ y $c$ con un rango,** entre dos o tres personas por separado: ve [[rangos-expertos|estimación con personas expertas]].
3. **Ordenar por pérdida esperada,** y mirar aparte lo que sería fatal aunque sea raro.
4. **Decidir algo para cada uno:** evitarlo, reducirlo, pasarlo a otro o aceptarlo. Con un responsable y la señal que avisa.

**Si el cliente pide la matriz de colores,** se entrega con los límites de cada casilla escritos en números. En un experimento con 1273 personas, quienes vieron escalas como 1, 5, 25, 125 compararon mejor los riesgos que quienes vieron 1, 2, 3, 4: 10.4 aciertos de 18, contra 7.6.

## Un ejemplo resuelto
Tres riesgos de un estudio, con cifras inventadas. La escala de impacto es 2 para 10 000 soles y 4 para un millón.

| Riesgo | Notas | Puntaje | $p$ y $c$ | Pérdida esperada |
|:--|:--|--:|:--|--:|
| Se pierden tabletas | 4 y 2 | 8 | 0.70 y 10 000 | 7000 |
| Cambia el ministro y cancela | 2 y 4 | 8 | 0.30 y 1 000 000 | **300 000** |
| Se filtra la base de datos | 1 y 4 | 4 | 0.10 y 1 000 000 | 100 000 |

Con puntajes, las tabletas empatan en el primer lugar y la filtración queda última. En soles, la filtración pesa **14 veces** lo que pesan las tabletas.

**Conviene reducir uno.** Cifrar la base cuesta 8000 soles y baja su probabilidad de 0.10 a 0.02:
:::anota
$$(\n{1}{0.10-0.02})\cdot1\,000\,000-\n{2}{8000}=72\,000$$
1 arriba | lo que baja el riesgo
2 abajo | lo que cuesta bajarlo
:::

## Problemas
### Pérdida esperada
Hay 5 % de probabilidad de que una huelga cancele el campo, con un costo de 400 000 soles. ¿Cuál es la pérdida esperada, en soles?
:::respuesta 20000
Correcto.
:::
:::si 400000
Eso se pierde si ocurre. Falta la probabilidad.
:::
:::si 2000000
Multiplicaste por 5. El 5 % es 0.05.
:::
:::pista
$0.05\cdot400\,000$.
:::
:::solución
$20\,000$ soles.
:::
### Pagar por reducirlo
Un seguro cuesta 5000 soles y baja la probabilidad de una pérdida de 60 000 de 0.30 a 0.10. ¿Cuántos soles se ganan, en promedio?
:::respuesta 7000
Correcto. Conviene.
:::
:::si 12000
Falta restar lo que cuesta el seguro.
:::
:::si 1000
Restaste el seguro a lo que queda de riesgo. Se compara con lo que se redujo.
:::
:::pista
¿Cuánto baja la pérdida esperada?
:::
:::solución
$0.20\cdot60\,000-5000=7000$.
:::
### Raro y fatal
Un accidente en un río puede costar la vida de un encuestador. La probabilidad es de 1 en 5000. Su puntaje queda último en la matriz. ¿Qué haces?
:::opciones
- Lo sacas de la cuenta y lo evitas: no se cruza el río de noche ni sin chaleco :: Correcto. Hay consecuencias que no se promedian.
- Lo dejas último, porque es muy improbable :: Con 200 cruces ya no lo es tanto, y es irreparable.
- Le pones un costo en soles y sigues :: No es una pérdida que se compense con otras.
:::
:::pista
¿Aceptarías esta pérdida a cambio de ahorrar en otro lado?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La pérdida promedio esconde los extremos.** Un proyecto chico puede quebrar con el riesgo de un millón, aunque en promedio sean 300 000. Se mira también lo peor que se puede soportar.
- **Los riesgos vienen juntos.** El cambio de ministro trae atraso en los pagos y pérdida de permisos. Sumarlos por separado se queda corto: ve [[simulacion-montecarlo|simulación de Monte Carlo]].
- **Las probabilidades son juicios.** Se escribe quién las dio y se revisan cada mes.

## Para el informe
:::anota
"El principal riesgo es {1:que cambie el ministro y se cancele el estudio: 30 % de probabilidad y un millón de soles}. {2:Proponemos entregas parciales con pago en cada una}. {3:La señal de alerta es un cambio en la dirección general}."
1 arriba | con unidades, no "riesgo alto"
2 abajo | qué se hace
3 abajo | cuándo activarlo
:::

## Dónde leerlo
- Krisper, 2021, <a href="https://arxiv.org/pdf/2103.05440" target="_blank" rel="noreferrer">problemas de las matrices de riesgo con notas</a>, en inglés. Reúne los errores con ejemplos y propone usar unidades.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9544625" target="_blank" rel="noreferrer">Experimentos sobre cómo se leen las matrices de riesgo</a>, en inglés. De ahí sale la comparación de escalas.
