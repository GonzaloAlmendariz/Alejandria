---
en: past vote weighting, recalled vote
simbolos: []
alias: [recuerdo de voto, ajustar por voto anterior, ponderar por voto pasado, past vote weighting, recalled vote]
preguntas: ["¿Se ajusta la encuesta por el voto de la elección pasada?", "¿Por qué más gente dice que votó por el ganador?"]
respuesta: "Es ajustar la muestra para que su voto anterior se parezca al resultado oficial. Corrige una muestra cargada a un lado, y también hereda lo que la gente recuerda mal."
formula: |
  $$w=\frac{\n{1}{P}}{\n{2}{r}}$$
  1 arriba | lo que sacó en la elección
  2 abajo | los que dicen haber votado así
  lee | el peso es el porcentaje oficial de la elección pasada, entre el que recuerda la muestra.
figura: voto-recordado
confunde:
  - [raking, "**\"Es un ajuste como el de edad o región.\"** Es falso en algo importante: la edad no se recuerda mal. En la otra ficha se ajusta con datos que cada quien sabe bien. Aquí, con un recuerdo que se mueve."]
---
## La idea
Se pregunta por quién votó en la última elección y se compara con el resultado oficial. **Si en la muestra hay demasiados votantes de un lado, se les baja el peso.**

**Cuándo ayuda.** Puede pasar que los de un partido acepten menos encuestas, aun con la misma edad, estudios y zona. Ningún otro ajuste lo ve. El Pew Research Center lo empezó a usar en 2025, después de tres elecciones en las que sus muestras tenían menos votantes de un partido que el país.

**Cuánto movió ahí.** Muy poco: en promedio, menos de medio punto. De 184 porcentajes de dos encuestas, 182 cambiaron un punto o menos.

**El problema es la memoria.**

- Hay gente que dice que votó por el ganador y no lo hizo.
- Hay quien no votó y dice que sí.
- El recuerdo empeora con el tiempo, y también según cómo le va al gobierno.

Por eso Pew pregunta a los miembros de su panel **apenas pasa la elección** y guarda la respuesta. Años después usa esa, y no el recuerdo.

**Donde los partidos cambian en cada elección,** el voto anterior dice menos sobre lo que piensa hoy la persona. En el Perú es un ajuste más débil que en países con partidos estables.

## Un ejemplo resuelto
Son datos inventados:

| Voto anterior | Resultado oficial | Recuerda la muestra | Peso | Aprueba hoy |
|:--|--:|--:|--:|--:|
| A, ganó | 45 % | 54 % | 0.833 | 60 % |
| B | 40 % | 34 % | 1.176 | 20 % |
| Otros | 15 % | 12 % | 1.25 | 30 % |

:::anota
$$\n{1}{0.54\cdot60+0.34\cdot20+0.12\cdot30}=42.8\qquad\n{2}{0.45\cdot60+0.40\cdot20+0.15\cdot30}=39.5$$
1 abajo | sin ajustar
2 arriba | con el resultado oficial
:::
**La aprobación baja de 42.8 a 39.5 %.**

**¿Y si los 9 puntos de más son memoria?** Entonces no sobraban votantes de A. Son votantes de otros que hoy dicen A, y el ajuste corrige algo que no estaba mal. Se publican las dos cifras y se explica.

## Problemas
### Peso de un grupo
En la elección, B sacó 36 %. En la muestra, el 30 % dice que votó por B. ¿Qué peso recibe cada uno de ellos?
:::respuesta 1.2
Correcto.
:::
:::si 0.83
Dividiste al revés. Son menos de los que debían ser, así que pesan más.
:::
:::si 6
Restaste. El peso es una división.
:::
:::pista
$36/30$.
:::
:::solución
$$\frac{36}{30}=1.2$$
:::
### Resultado ajustado
Votó por A el 50 % del país y por otros el 50 %. En la muestra dicen 60 y 40. Aprueba la gestión el 70 % de los de A y el 20 % de los demás. ¿Qué porcentaje aprueba, ya ajustado?
:::respuesta 45
Correcto.
:::
:::si 50
Ese es sin ajustar, con 60 y 40.
:::
:::si 40
Les diste 40 a los de A y 60 a los demás. El resultado oficial es mitad y mitad.
:::
:::pista
$0.5\cdot70+0.5\cdot20$.
:::
:::solución
$$35+10=45\,\%$$
:::
### Recuerdo de hace cuatro años
Falta un mes para la nueva elección. Muchos entrevistados dudan de por quién votaron hace cuatro años. ¿Qué se hace?
:::opciones
- Ajustar por edad, zona y educación, y mostrar aparte cuánto cambia con el voto anterior :: Correcto. Si cambia poco, no hay problema. Si cambia mucho, el lector debe saberlo.
- Ajustar por el voto anterior sin decirlo :: Es un supuesto fuerte y puede mover al ganador.
- Quitar a los que no recuerdan :: Quien no recuerda sigue menos la política, y se perdería a ese grupo.
:::
:::pista
¿Qué tan bueno es el dato con el que se ajusta?
:::
:::solución
La primera. Si la encuesta es un panel, conviene preguntar al día siguiente de votar y guardar la respuesta.
:::

## Cuándo no vale
- **Los que no votaron.** El resultado oficial es de quienes fueron. En la muestra, "no votó" es un grupo aparte con su propio total.
- **Gente que no tenía edad.** Los de 18 a 21 no pudieron votar hace cuatro años. Van en otro grupo.
- **Para que coincida con otras encuestas.** Si todas se ajustan con lo mismo, se parecerán entre sí y podrán fallar juntas.

## En R
```r
real <- c(A = 45, B = 40, otros = 15); dice <- c(54, 34, 12); hoy <- c(60, 20, 30)
w <- real / dice; round(w, 3)                                  # 0.833 1.176 1.250
c(sum(dice * hoy), sum(dice * w * hoy)) / 100                  # 42.8 y 39.5
```

## Para el informe
:::anota
"{1:La aprobación es 43 %. Ajustada por el voto anterior, 40 %}. {2:En la muestra, el 54 % dice haber votado por el ganador, que sacó 45 %}. {3:Una parte puede ser recuerdo equivocado}."
1 arriba | las dos cifras
2 abajo | por qué difieren
3 abajo | lo que no se sabe
:::

## Dónde leerlo
- <a href="https://www.pewresearch.org/decoded/2025/07/23/why-and-how-were-weighting-surveys-for-past-presidential-vote/" target="_blank" rel="noreferrer">Pew Research Center, por qué ajustan por el voto anterior, 2025</a>, abierto, en inglés.
- <a href="https://www.pewresearch.org/methods/2026/09/16/3-ways-to-correct-a-polls-political-balance-party-affiliation-past-vote-and-voter-file-information/" target="_blank" rel="noreferrer">Pew Research Center, tres maneras de corregir el equilibrio político, 2026</a>, abierto, en inglés. Compara sus riesgos.
