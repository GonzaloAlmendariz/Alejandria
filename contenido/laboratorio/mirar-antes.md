---
orden: 19
titulo: Resultados revisados antes de tiempo
capitulo: 47
fichas: [mirar-antes, muchas]
linea: "Un programa no tiene efecto. El equipo mira los datos cada semana y se detiene si algo sale significativo."
apuesta:
  p: "De cada 100 estudios así, ¿cuántos anunciarán un efecto?"
  unidad: de cada 100
  min: 0
  max: 100
  rangos:
    - [5, 5, "Ese es el riesgo cuando se mira una sola vez, al final. Cada mirada da otra oportunidad de equivocarse.", ["k=2", "k=5", "k=10"]]
    - [50, 50, "Sumaste 5 por cada mirada. Las miradas comparten datos: si una no sale, la siguiente se le parece.", "k=10"]
    - [40, 40, "Sería el resultado con diez estudios separados. Aquí cada mirada incluye los datos de las anteriores.", "k=10"]
    - [10, 10, "Sumaste 5 por cada mirada. La segunda incluye los datos de la primera, y a veces fallan juntas.", "k=2"]
segunda:
  - [[1], "Ahora los datos se miran dos veces: a la mitad y al final."]
---
Un estudio compara a 200 personas con programa y 200 sin él. El programa no tiene ningún efecto.

El equipo no espera al final. Revisa los datos diez veces, cada vez que se suman 20 personas por grupo. Si la diferencia es significativa, con el corte de 5 %, detiene el estudio y anuncia el efecto.

## Después
Con diez miradas, unos 19 de cada 100 estudios anuncian un efecto que no existe, casi cuatro veces lo prometido. Con dos ya son 8. El azar sube y baja durante el estudio, y quien se detiene justo cuando está arriba lo toma por un efecto.

Hay otro problema: los que se detienen pronto anuncian efectos grandes, porque con pocas personas solo una diferencia grande es significativa. El daño es parecido al de [[poder|un estudio chico]].

Se puede mirar antes, y a veces hay que hacerlo, por ejemplo si el programa puede hacer daño. Para eso se decide de antemano cuántas veces y con [[mirar-antes|un corte más exigente]].

## Señal de aprendizaje
Cuando un estudio terminó antes de lo previsto, preguntas si la regla para detenerlo estaba escrita.

## Gemelo
### Dos pruebas separadas
Un programa sin efecto se prueba en dos ciudades, con personas distintas y un corte de 5 % en cada una. Se anuncia si sale en cualquiera de las dos. ¿De cada 100 veces, en cuántas se anuncia algo?
:::respuesta 9.75 0.3
Sí. Es más que las 8 de mirar dos veces el mismo estudio, porque aquí los datos no se repiten.
:::
:::si 5
Ese es el riesgo de una sola ciudad.
:::
:::si 0.25
Eso es que salga en las dos a la vez.
:::
:::pista
¿En cuántas no sale en ninguna?
:::
:::solución
$1-0.95^2=0.0975$.
:::
