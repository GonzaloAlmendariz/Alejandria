---
en: Bogardus social distance scale
simbolos: []
alias: [escala de bogardus, distancia social, aceptación de un grupo, rechazo a migrantes, prejuicio, xenofobia, social distance scale]
preguntas: ["¿Cómo mido el rechazo a un grupo?", "¿Aceptaría la gente a esta persona como vecina?"]
respuesta: "Es una escala que pregunta hasta dónde se acepta a un grupo: como pariente, amigo, vecino, compañero de trabajo o visitante. Mientras más cerca, menos distancia."
formula: |
  $$A=\frac{\n{1}{s}}{\n{2}{q}}$$
  1 arriba | quienes aceptan en ese escalón o en uno más cercano
  2 abajo | todas las personas
  lee | la aceptación es la parte de las personas que admite al grupo en ese escalón o más cerca.
figura: distancia-social
confunde:
  - [escala-guttman, "**\"Una distancia promedio de 4 es el doble de rechazo que 2.\"** Es falso: los escalones no miden lo mismo. Es un caso de la otra ficha: una escalera de aceptación."]
---
## La idea
A la pregunta "¿tiene algo contra los recién llegados?", casi todos dicen que no. **Bogardus preguntó otra cosa, en 1925: hasta dónde los dejaría entrar en su vida.**

1. Como pariente, por matrimonio.
1. Como amigo cercano.
1. Como vecino de la misma calle.
1. Como compañero de trabajo.
1. Como ciudadano del país.
1. Solo como visitante.
1. No los dejaría entrar al país.

**Es una escalera.** Quien los acepta como parientes los acepta como vecinos. Por eso basta anotar el escalón más cercano que la persona admite.

**El resultado se da por escalón,** y no como promedio: "el 70 % los aceptaría como vecinos". De ahí a pariente puede caer a 40 %, y esa caída dice mucho.

**La escalera a veces falla.** En una encuesta a 279 estudiantes de Estados Unidos, el 9 % dio respuestas fuera de orden. Se pregunta cada escalón por separado, y se revisa.

**La gente se cuida al contestar.** La cifra sirve para comparar grupos o años con la misma pregunta. Como nivel de rechazo, es un mínimo.

## Un ejemplo resuelto
Son datos inventados, de 100 personas sobre recién llegados a su ciudad:

| Escalón más cercano que aceptan | Personas | Aceptan ahí o más cerca |
|---|--:|--:|
| Pariente | 40 | 40 % |
| Amigo | 22 | 62 % |
| Vecino | 8 | 70 % |
| Compañero | 8 | 78 % |
| Ciudadano | 7 | 85 % |
| Visitante | 9 | 94 % |
| Ninguno | 6 | |

:::anota
$$\frac{\n{1}{40+22+8}}{\n{2}{100}}=70\,\%$$
1 arriba | pariente, amigo o vecino
2 abajo | todas
:::
**El salto grande está entre amigo y pariente,** 22 puntos. Una campaña que muestre vecinos no lo toca.

## Problemas
### Aceptación como vecinos
De 200 personas, 84 aceptan al grupo hasta como pariente, 36 hasta como amigo y 20 hasta como vecino. ¿Qué porcentaje lo acepta como vecino?
:::respuesta 70
Correcto.
:::
:::si 10
Esos son solo los que se quedan en vecino. Quien acepta más cerca también acepta ahí.
:::
:::si 60
Faltan los 20 del propio escalón.
:::
:::pista
Suma los tres grupos.
:::
:::solución
$$\frac{84+36+20}{200}=70\,\%$$
:::
### Escalón promedio
Diez personas eligen su escalón más cercano: 5 eligen el 1, 3 eligen el 2 y 2 eligen el 4. ¿Cuál es el promedio?
:::respuesta 1.9
Correcto. Se reporta solo como resumen, junto con los porcentajes.
:::
:::si 2.33
Promediaste 1, 2 y 4 sin mirar cuántas personas hay en cada uno.
:::
:::si 19
Falta dividir entre las 10 personas.
:::
:::pista
$(5\cdot1+3\cdot2+2\cdot4)/10$.
:::
:::solución
$$\frac{19}{10}=1.9$$
:::
### Pregunta sobre un grupo real
Un distrito quiere preguntar por un grupo nacional al que la prensa culpa de los robos. ¿Qué se cuida más?
:::opciones
- Preguntar por varios grupos, en orden sorteado, y no publicar el dato como acusación :: Correcto. Con uno solo, la pregunta misma lo señala. Y las cifras se usan para reducir el rechazo.
- Poner primero la pregunta sobre robos :: Haría pensar en delitos justo antes de contestar.
- Omitir el escalón "no los dejaría entrar" para no ofender :: Se perdería a quienes más rechazan. Se pregunta con cuidado, al final.
:::
:::pista
¿Qué aprende la persona encuestada de una pregunta sobre un único grupo?
:::
:::solución
La primera. También ayuda que el equipo de campo sepa qué hacer si alguien responde con insultos.
:::

## Cuándo no vale
- **Conducta.** Dice qué se contesta. Lo que se hace se ve con [[postulaciones-ficticias|currículos ficticios]].
- **Culturas donde el orden cambia.** Trabajar juntos puede ser más íntimo que vivir cerca.
- **Rechazo que nadie admite.** Una [[sensible|pregunta indirecta]] deja contestar con más libertad.
- **Diferencias chicas entre promedios.** Los escalones no están a la misma distancia.

## En R
```r
personas <- c(pariente = 40, amigo = 22, vecino = 8, companero = 8, ciudadano = 7, visitante = 9, ninguno = 6)
100 * cumsum(personas[1:6]) / sum(personas)       # 40 62 70 78 85 94
sum(1:7 * personas) / sum(personas)               # 2.71
```

## Para el informe
:::anota
"{1:El 70 % aceptaría a los recién llegados como vecinos} y {2:el 40 % como parientes}. {3:Se preguntó por cuatro grupos, en orden sorteado}. {4:El 5 % dio respuestas fuera de orden y se reporta aparte}."
1 arriba | por escalón
2 abajo | la caída
3 abajo | para no señalar a uno
4 abajo | la escalera no siempre se cumple
:::

## Dónde leerlo
- <a href="https://en.wikipedia.org/wiki/Bogardus_social_distance_scale" target="_blank" rel="noreferrer">Wikipedia, escala de distancia social</a>, abierto, en inglés. Los siete escalones, los estudios desde 1925 y las críticas.
- <a href="https://www.surveypractice.org/article/2770.pdf" target="_blank" rel="noreferrer">Mather y otros, 2017, una versión más sensible</a>, abierto, en inglés. Qué pasa cuando la gente responde fuera de orden o en el medio.
