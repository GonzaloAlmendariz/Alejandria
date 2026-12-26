---
en: energy efficiency gap, rebound effect
simbolos: ["g", "m"]
alias: [ahorro de energía, eficiencia energética, efecto rebote, ahorro prometido, ahorro medido, aislar casas, cocinas mejoradas, rebound effect, weatherization, performance gap]
preguntas: ["¿Se ahorra de verdad lo que promete el ingeniero?", "¿Qué es el efecto rebote?"]
respuesta: "Es la parte del ahorro prometido que se midió. En un experimento de Estados Unidos, el modelo de ingeniería prometía 2.5 veces lo que las casas ahorraron."
formula: |
  $$\frac{\n{1}{m}}{\n{2}{g}}$$
  1 arriba | ahorro medido contra un grupo sin la mejora
  2 abajo | ahorro que calculó el modelo
  lee | la parte lograda es el ahorro medido entre el prometido.
figura: ahorro-energia
confunde:
  - [con-sin, "El modelo compara la casa antes y después en el papel. Medir pide casas parecidas sin la mejora, en el mismo invierno."]
  - [huella-carbono, "**\"El aparato gasta la mitad, así que el consumo baja a la mitad.\"** Es falso si se usa más o si se instaló mal."]
---
## La idea
Aislar una casa, cambiar una cocina o un motor promete un ahorro. El número sale de un modelo: tamaño de la casa, material, aparato. **Casi nunca se comprueba.**

Un experimento con más de 30 mil hogares lo hizo en Estados Unidos, con un programa público que aislaba casas gratis:

- El modelo prometía **2.5 veces** lo que se ahorró.
- La inversión costó cerca del **doble** de la energía que ahorraba.

Una explicación conocida es el **efecto rebote:** como calentar cuesta menos, la gente calienta más. Aquí lo buscaron y no hallaron casas más calientes. **La falla estaba sobre todo en el modelo.**

Que no ahorre lo prometido no la hace inútil. Una casa puede ser más sana o más cómoda. Eso se mide aparte y no se cuenta como ahorro.

## Un ejemplo resuelto
Un programa inventado gasta 600 soles por casa. El modelo promete ahorrar 300 al año. Contra casas parecidas, el ahorro medido fue 120.
:::anota
$$\n{1}{\frac{120}{300}}=0.4\qquad\n{2}{\frac{600}{120}}=5\text{ años}$$
1 arriba | se logró el 40 %
2 abajo | tiempo para recuperar el gasto
:::
En el papel se recuperaba en 2 años. **Tarda 5.** Si el aparato dura 4, no se recupera.

## Problemas
### Parte lograda
Se prometió ahorrar 500 kilovatios hora por casa y se midieron 350. ¿Qué parte se logró?
:::respuesta 0.7
Correcto.
:::
:::si 0.3
Es la parte que faltó.
:::
:::si 1.43
Está al revés.
:::
:::pista
Lo medido entre lo prometido.
:::
:::solución
$350/500=0.7$.
:::
### Años para recuperar
Una mejora cuesta 1200 soles y promete ahorrar 400 al año. En una prueba se logró la mitad. ¿En cuántos años se recupera?
:::respuesta 6
Correcto.
:::
:::si 3
Usaste el ahorro prometido.
:::
:::si 1.5
El ahorro es menor, así que tarda más.
:::
:::pista
¿Cuánto ahorra de verdad al año?
:::
:::solución
$1200/200=6$ años.
:::
### Cómo medirlo
Una empresa instaló focos nuevos en marzo y su cuenta de luz bajó 15 % en junio. ¿Qué se compara?
:::opciones
- Con locales parecidos sin focos nuevos, en los mismos meses :: Correcto. Quita la estación y las ventas.
- Junio con marzo :: Cambian el calor, las horas de luz y el movimiento.
- Con lo que dice la caja del foco :: Eso es la promesa.
:::
:::pista
¿Qué más cambió entre marzo y junio?
:::
:::solución
La primera. Si hay varios locales, se sortea cuáles van primero.
:::

## Cuándo no vale
- **Con quienes pidieron la mejora.** Suelen ser distintos: gastan más o cuidan más. Se compara con quienes también la pidieron y esperan.
- **En otro lugar.** El 40 % es de casas frías de Estados Unidos. No es un factor para multiplicar en otro sitio.
- **Para decir que la eficiencia no sirve.** Se midió un programa, no todos.

## Para el informe
:::anota
"Las casas ahorraron {1:120 soles al año, el 40 % de lo previsto}. {2:La inversión se recupera en 5 años y no en 2}."
1 arriba | lo medido, junto a la promesa
2 abajo | lo que cambia en la decisión
:::

## Dónde leerlo
- Fowlie, Greenstone y Wolfram, <a href="https://www.nber.org/papers/w21331" target="_blank" rel="noreferrer">cuánto ahorra un programa que aísla casas</a>, en inglés. Leído en resumen.
