---
en: gender pay gap, median pay gap
simbolos: ["H", "M"]
alias: [brecha salarial, brecha salarial de género, gender pay gap, igualdad salarial, equal pay, brecha de sueldos]
preguntas: ["¿Cuánto menos ganan las mujeres en una empresa?", "¿Cómo calculo la brecha salarial?"]
respuesta: "Es cuánto menos gana por hora la mujer del medio frente al hombre del medio. No dice si se paga distinto por el mismo puesto."
formula: |
  $$\text{brecha}=\frac{\n{1}{H}-\n{2}{M}}{\n{3}{H}}$$
  1 arriba | pago por hora del hombre del medio
  2 arriba | pago por hora de la mujer del medio
  3 abajo | siempre sobre el de los hombres
  lee | la brecha es la mediana de los hombres menos la de las mujeres, entre la de los hombres.
figura: brecha-sueldos
confunde:
  - [oaxaca, "**\"Si la brecha es 20 %, a una mujer le pagan 20 % menos por el mismo trabajo.\"** Es falso. Puede haber pago igual en cada puesto y pocas mujeres en los puestos altos. La descomposición separa las dos cosas."]
---
## La idea
Hay dos preguntas y suelen confundirse. **¿Se paga distinto por el mismo trabajo? ¿Quién ocupa los trabajos mejor pagados?** La brecha junta las dos.

$H$ y $M$ son las medianas del pago por hora. Se usa la hora, porque hay más mujeres con jornada parcial, y la mediana, porque un gerente muy bien pagado mueve el promedio.

El Reino Unido obliga a publicarla y pide además algo muy útil: ordenar a todos por sueldo, cortar en cuatro partes iguales y contar cuántas mujeres hay en cada una. **Ahí se ve en qué nivel desaparecen.**

## Un ejemplo resuelto
Datos inventados. En una empresa, el hombre del medio gana 25 soles por hora y la mujer del medio, 20:
:::anota
$$\frac{\n{1}{25}-\n{2}{20}}{\n{3}{25}}=0.20$$
1 arriba | hombres
2 arriba | mujeres
3 abajo | hombres
:::
La brecha es 20 %. Por cuartos, de menor a mayor sueldo, las mujeres son 70, 60, 45 y 25 %. En cada puesto, el pago es casi igual.

El problema está en los ascensos. Subir sueldos puesto por puesto no lo arreglaría.

## Problemas
### Brecha por hora
La mediana de los hombres es 40 soles por hora y la de las mujeres, 34. ¿Cuál es la brecha, en porcentaje?
:::respuesta 15
Correcto.
:::
:::si 17.6
Dividiste entre el pago de las mujeres.
:::
:::si 6
Son soles. Falta dividir entre 40.
:::
:::pista
Seis soles de 40.
:::
:::solución
$6/40=15\,\%$.
:::
### Una gerenta
Cinco mujeres ganan por hora 10, 12, 14, 18 y 60 soles. La mediana de los hombres es 20. ¿Cuál es la brecha con medianas, en porcentaje?
:::respuesta 30
Correcto.
:::
:::si -14
Usaste el promedio de las mujeres, 22.8. La gerenta lo sube y parece que ganan más.
:::
:::pista
¿Quién está en el medio?
:::
:::solución
La mujer del medio gana 14: $6/20=30\,\%$.
:::
### Mismo pago, misma brecha
En una empresa, hombres y mujeres del mismo puesto ganan igual. La brecha es 20 %. ¿Hay un error?
:::opciones
- No: puede haber pocas mujeres en los puestos altos :: Correcto. La brecha mira a toda la empresa.
- Sí, si ganan igual la brecha es cero :: Ganan igual en cada puesto, y no ocupan los mismos.
- No, siempre hay 20 % :: Cambia mucho de una empresa a otra.
:::
:::pista
¿Quiénes están en los puestos mejor pagados?
:::
:::solución
La primera. Es el mismo efecto de la mezcla: [[precio-volumen|precio, cantidad y mezcla]].
:::

## Cuándo no vale
- **Con pocas mujeres o pocos hombres,** una sola contratación mueve la mediana varios puntos.
- **Quienes trabajan por recibos** o en otra empresa no figuran. Si son sobre todo mujeres, la brecha se esconde.
- **Bajarla no siempre es mejorar.** Tercerizar los puestos peor pagados la reduce y no ayuda a nadie.

## Para el informe
:::anota
"La mujer del medio gana 20 % menos por hora que el hombre del medio. {1:En cada puesto el pago es casi igual}: {2:hay 25 % de mujeres en el cuarto mejor pagado}."
1 arriba | qué no explica la brecha
2 abajo | qué la explica
:::

## Dónde leerlo
- Gobierno del Reino Unido, <a href="https://www.gov.uk/guidance/making-your-gender-pay-gap-calculations" target="_blank" rel="noreferrer">cálculo de la brecha salarial</a>, en inglés. Paso por paso, con los cuartos.
