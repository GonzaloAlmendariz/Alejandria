---
en: choice overload
simbolos: ["v", "m", "c"]
alias: [sobrecarga de opciones, paradoja de la elección, demasiadas opciones, experimento de las mermeladas, menú de opciones, número de alternativas]
preguntas: ["¿Dar más opciones hace que la gente elija menos?", "¿Qué hay de cierto en el experimento de las mermeladas?"]
respuesta: "Un experimento famoso vendió mucho más con 6 mermeladas que con 24. Al juntar 50 experimentos, el efecto promedio fue casi cero. Depende del caso, y hay que probarlo."
formula: |
  $$\text{compran}=\n{1}{v}\cdot\n{2}{m}\cdot\n{3}{c}$$
  1 abajo | personas que pasan
  2 arriba | parte que se detiene
  3 abajo | de esas, parte que compra
  lee | los que compran son las personas que pasan, por la parte que se detiene, por la parte de esas que compra.
figura: muchas-opciones
confunde:
  - [reanalisis, "**\"Está demostrado que menos opciones venden más.\"** Es falso. Está demostrado en una tienda, una vez. En otros experimentos salió al revés."]
---
## La idea
Casi toda presentación sobre conducta cuenta esta historia. En una tienda se puso una mesa con 24 mermeladas y otro día una con 6. Con 24 se detenía más gente. **Compró el 3 % de quienes se detuvieron. Con 6, el 30 %.**

De ahí salió el consejo de ofrecer poco. ¿Se sostiene? Diez años después se juntaron **50 experimentos con 5036 personas.** El efecto promedio fue 0.02, casi cero. Unos hallaron que más opciones estorban, otros que ayudan, y no se encontró una condición que lo asegure.

**Qué se puede decir hoy:**

- Más opciones ayudan a quien ya sabe lo que busca.
- Lo que cansa suele ser comparar, más que la cantidad. Veinte planes de salud mal explicados son peores que veinte helados.
- Ordenar, filtrar y recomendar una deja la libertad y quita el esfuerzo.

**Y una lección de oficio:** un resultado famoso merece la misma pregunta que cualquier otro. ¿Se repitió?

## Un ejemplo resuelto
Una tienda inventada recibe 1000 personas al día. Con 24 sabores se detiene el 60 % y compra el 5 % de ellas. Con 6 se detiene el 40 % y compra el 12 %.
:::anota
$$\n{1}{1000}\cdot\n{2}{0.60}\cdot0.05=30\qquad1000\cdot0.40\cdot\n{3}{0.12}=48$$
1 arriba | pasan por la puerta
2 abajo | la mesa grande llama más
3 abajo | la chica convence más
:::
Gana la de 6, y **por menos de lo que sugiere comparar 5 con 12 %.** Contar solo a quienes se detuvieron esconde que la mesa grande atrajo a más gente.

## Problemas
### Compradores de un puesto
Pasan 800 personas, se detiene la mitad y compra el 10 % de ellas. ¿Cuántas compran?
:::respuesta 40
Correcto.
:::
:::si 80
Falta contar que solo la mitad se detuvo.
:::
:::pista
¿Cuántas se detienen?
:::
:::solución
$800\cdot0.5\cdot0.1=40$.
:::
### Empate entre dos mesas
La mesa grande detiene al 60 % y le compra el 6 % de ellos. La chica detiene al 40 %. ¿Qué porcentaje de los que se detienen debe comprar en la chica para vender lo mismo?
:::respuesta 9
Correcto.
:::
:::si 6
Se detiene menos gente, así que debe convencer a más.
:::
:::si 4
Es al revés: la chica necesita un porcentaje mayor.
:::
:::pista
¿Qué parte de todos compra en la grande?
:::
:::solución
$0.60\cdot0.06=0.036$, y $0.036/0.40=0.09$.
:::
### Menú de cursos
Un programa ofrece 40 cursos y casi nadie elige. Proponen dejar 5. ¿Qué se hace primero?
:::opciones
- Averiguar por qué no eligen :: Correcto. Puede ser el horario, el costo o que no entienden los nombres.
- Dejar 5, está demostrado :: No lo está. Y quizá el curso que querían estaba entre los otros 35.
- Agregar más, para que haya de todo :: Tampoco se sabe si faltan.
:::
:::pista
¿El problema es la cantidad?
:::
:::solución
La primera. Una prueba barata: la mitad ve la lista completa y la mitad, cinco recomendados con un botón para ver el resto.
:::

## Cuándo no vale
- **Un promedio de cero no es "nunca pasa".** Los estudios variaron mucho entre sí. En algunos hubo un efecto real.
- **Vender no es elegir bien.** Con menos opciones se decide más rápido, no siempre mejor.
- **Servicios obligatorios.** Si hay que elegir uno, lo que cambia es el tiempo y el error, no la compra.

## Para el informe
:::anota
"Con la lista corta se inscribió 24 % y con la larga, 19 %. {1:La prueba se hizo aquí, con 600 personas}. {2:Los estudios de otros lugares no coinciden entre sí}."
1 arriba | vale más que el experimento famoso
2 abajo | por qué hacía falta probar
:::

## Dónde leerlo
- Scheibehenne, Greifeneder y Todd, <a href="https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf" target="_blank" rel="noreferrer">Can there ever be too many options?</a>, 2010, en inglés. Cuenta también el experimento de las mermeladas.
