---
en: survey incentives
simbolos: [c, g, i, r]
alias: [incentivos, regalo por contestar, recarga, pago a encuestados, incentivo anticipado, incentivo condicionado, sorteo de premios, survey incentives, prepaid incentive]
preguntas: ["¿Conviene pagar por contestar?", "¿El regalo va antes o después de la entrevista?", "¿El incentivo sesga las respuestas?"]
respuesta: "Es lo que se entrega a una persona para que acepte contestar. Conviene mirarlo por entrevista lograda: sube la respuesta y también el costo de cada intento."
formula: |
  $$c=\frac{\n{1}{g}+\n{2}{i}}{\n{3}{r}}$$
  1 arriba | costo de cada contacto
  2 arriba | regalo a todos, antes
  3 abajo | qué parte contesta
  lee | el costo de una entrevista lograda es lo que cuesta cada intento, entre la parte que contesta.
figura: incentivos
confunde:
  - [invitacion, "**\"Con incentivo contesta más gente, así que la muestra queda mejor.\"** Es falso si los que se suman son iguales a los que ya estaban. Importa a quién convence. En la otra ficha se sortea una invitación para medir un programa; aquí se busca que contesten."]
---
## La idea
Hay dos maneras de darlo:

- **Anticipado:** se entrega a todos con la invitación, contesten o no.
- **Condicionado:** se promete, y se entrega al terminar.

**Qué se sabe.** Una revisión reunió 39 experimentos con entrevistador, en Estados Unidos y Canadá:

- Cada dólar subió la respuesta cerca de **un tercio de punto**.
- El dinero funcionó mejor que un regalo del mismo valor.
- En los estudios que probaron las dos maneras, el anticipado ganó siempre. Al juntar todos, la diferencia no fue concluyente.
- La calidad de las respuestas no empeoró.

Son países con otra costumbre y otra confianza en el correo. **Para el Perú sirve la idea y no la cifra.** Se prueba con una parte de la muestra.

**La cuenta.** Un incentivo se paga solo cuando ahorra visitas. Si cada contacto es barato, casi nunca. Si llegar a una casa cuesta un día de viaje, muchas veces.

## Un ejemplo resuelto
Son datos inventados. Cada contacto cuesta 12 soles.

| | Contesta | Costo por entrevista |
|:--|--:|--:|
| Sin incentivo | 30 % | 40.00 |
| 5 soles, anticipados | 40 % | 42.50 |
| 5 soles, al terminar | 36 % | 38.33 |

:::anota
$$\frac{\n{1}{12+5}}{0.40}=42.50\qquad\frac{12}{0.36}+\n{2}{5}=38.33$$
1 arriba | se entrega a los que no contestan también
2 abajo | solo a quien terminó
:::
**El condicionado sale más barato y el anticipado consigue más respuesta.** Si el problema es el presupuesto, el primero. Si preocupa quiénes faltan, el segundo.

## Problemas
### Costo con incentivo anticipado
Cada contacto cuesta 18 soles. Se entrega una recarga de 2 soles a todos y contesta la mitad. ¿Cuánto cuesta cada entrevista?
:::respuesta 40 soles
Correcto.
:::
:::si 38
Contaste la recarga una vez por entrevista. La recibió también quien no contestó.
:::
:::si 10
Multiplicaste por la respuesta. Para una entrevista hacen falta dos contactos.
:::
:::pista
¿Cuántas recargas se entregan por cada entrevista lograda?
:::
:::solución
$$\frac{18+2}{0.5}=40$$
:::
### Monto del incentivo
En una zona muy pobre, alguien propone dar 200 soles por una entrevista de 20 minutos sobre un tema delicado. ¿Qué le dices?
:::opciones
- Que ese monto puede presionar a quien habría dicho que no :: Correcto. El consentimiento tiene que ser libre. Se paga el tiempo y las molestias, no el permiso.
- Que está bien: mientras más alto, mejor la respuesta :: Sube la respuesta y también la presión, y puede causar problemas en el barrio.
- Que nunca se debe dar nada :: Agradecer el tiempo es razonable. Lo que se cuida es el tamaño y la forma.
:::
:::pista
¿Podría decir que no alguien que necesita ese dinero hoy?
:::
:::solución
La primera. El monto se consulta con el comité de ética y con gente de la zona.
:::

## Cuándo no vale
- **Más respuesta no es menos sesgo.** Un incentivo puede atraer más a los mismos de siempre. Se compara la muestra con datos conocidos, como en el [[indicador-r|indicador R]].
- **El anuncio también selecciona.** Una encuesta abierta por internet con premio atrae a quien busca premios, y a quien contesta varias veces.
- **Dar a unos y a otros no** en la misma cuadra se conversa. En una prueba, se sortea por manzana.
- **El incentivo de quien entrevista es otra cosa.** Pagarle por entrevista lo empuja a apurarse. Ve [[supervision|supervisión]].
- **Un incentivo en la segunda ronda** se vuelve costumbre: quitarlo después baja la respuesta.

## En R
```r
costo <- function(g, i, r, antes = TRUE) if (antes) (g + i) / r else g / r + i
round(c(sin = costo(12, 0, .30), anticipado = costo(12, 5, .40), condicionado = costo(12, 5, .36, FALSE)), 2)
# Respuesta que hace falta para que el anticipado empate con no dar nada
(12 + 5) / 40                                    # 0.425
```

## Para el informe
:::anota
"Se entregó {1:una recarga de 5 soles al terminar la entrevista, a todos por igual}. {2:Se informó antes de pedir el consentimiento}."
1 arriba | qué, cuándo y a quién
2 abajo | para que la decisión sea informada
:::

## Dónde leerlo
- <a href="https://www.scb.se/contentassets/ca21efb41fee47d293bbee5bf7be7fb3/the-effect-of-incentives-on-response-rates-in-interviewer-mediated-surveys.pdf" target="_blank" rel="noreferrer">Singer y otros (1999)</a>, abierto y en inglés. La revisión de los 39 experimentos.
- <a href="https://ojs.ub.uni-konstanz.de/srm/article/download/8476/7942/37242?inline=1" target="_blank" rel="noreferrer">Un experimento en una encuesta por internet</a>, abierto y en inglés. Partir el dinero en dos entregas funcionó con efectivo y no con tarjetas electrónicas.
