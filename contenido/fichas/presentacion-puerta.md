---
en: doorstep introduction, refusal avoidance
simbolos: []
alias: [presentación del encuestador, qué decir en la puerta, rechazos, refusal conversion, doorstep introduction, convencer sin presionar, no tengo tiempo]
preguntas: ["¿Qué digo cuando abren la puerta?", "¿Qué hago si dicen que no tienen tiempo?"]
respuesta: "En los primeros segundos la persona decide si escucha. Se dice quién es uno, de qué institución y para qué, y se responde a lo que le preocupa, sin presionar."
formula: |
  $$\text{cooperación}=\frac{\n{1}{\text{entrevistas}}}{\n{2}{\text{casas donde alguien atendió}}}$$
  1 arriba | aceptaron y contestaron
  2 abajo | no cuentan las casas sin nadie
  lee | las entrevistas, divididas entre las casas donde se habló con alguien.
figura: presentacion-puerta
confunde:
  - [incentivos, "**\"El que dice que no, ya decidió.\"** Es falso muchas veces: dice que no a ese momento. En la otra ficha se ofrece algo a cambio. Aquí se ve cómo se habla."]
---
## La idea
La puerta se abre. Quien abre piensa: ¿vende algo?, ¿es seguro?, ¿cuánto demora?

**Cuatro cosas en la primera frase:** quién eres, de dónde vienes, para qué, y cuánto demora.

> "Buenas tardes, soy Rosa Medina, de la Universidad del Norte. Hacemos un estudio sobre el agua en este barrio, y su casa salió en el sorteo. Son quince minutos."

**Después se escucha.** Lo que contesta dice qué le preocupa:

| Dice | Suele querer decir | Se responde |
|:--|:--|:--|
| "Estoy ocupada" | Ahora no | "Puedo volver a las siete, ¿le viene bien?" |
| "¿Quién le dio mi dirección?" | Desconfía | "Salió por sorteo. Aquí está la carta y este es el teléfono." |
| "Yo no sé de eso" | Teme quedar mal | "No es un examen. Nos sirve lo que usted vive." |
| "No me interesa" | No | "Gracias por su tiempo." |

**Mejor irse que forzar un no.** Una persona que dijo "ahora no" se puede volver a visitar. Una que cerró la puerta, casi nunca.

**Qué dicen los encuestadores con experiencia.** En un estudio de Holanda, puntuaron 40 maneras de actuar. Las más altas: captar la situación de quien abre, ser honesto y decir la institución enseguida. Con 20 encuestadores, la respuesta iba del 50 % al 76 % según quién tocaba la puerta.

## Un ejemplo resuelto
Son datos inventados. Un equipo visita 200 casas. En 40 no hay nadie. En 160 atienden, y 104 aceptan:
:::anota
$$\frac{\n{1}{104}}{\n{2}{160}}=65\,\%$$
1 arriba | aceptaron
2 abajo | atendieron
:::
Se mira por encuestador:

| | Atendieron | Aceptaron | Cooperación |
|:--|--:|--:|--:|
| Rosa | 80 | 64 | 80 % |
| Luis | 80 | 40 | 50 % |

**Si las casas se repartieron por sorteo, la diferencia es de ellos.** Luis acompaña a Rosa un día. Si a Luis le tocó el barrio cerrado, no se puede saber.

## Problemas
### Tasa de cooperación
Se visitaron 250 casas. En 50 no había nadie. De las demás, 120 dieron la entrevista. ¿Cuál es la tasa de cooperación?
:::respuesta 60 %
Correcto.
:::
:::si 48
Dividiste entre todas las casas. Las que no tenían a nadie no pudieron cooperar.
:::
:::si 40
Ese es el porcentaje que se negó.
:::
:::pista
Atendieron en 200.
:::
:::solución
$$\frac{120}{200}=60\,\%$$
:::
### Primera respuesta
Abren y dicen: "Ahorita estoy cocinando". ¿Qué se hace?
:::opciones
- Ofrecer volver a una hora concreta y anotarla :: Correcto. No dijo que no a la encuesta. Se deja una tarjeta con la hora.
- Decir que son solo cinco minutos, aunque sean veinte :: Es mentira. Se corta a la mitad y no vuelve a abrir.
- Insistir en que es muy importante para el país :: No responde a lo que dijo, y suena a presión.
:::
:::pista
¿A qué dijo que no?
:::
:::solución
La primera.
:::
### Guion fijo
La empresa quiere que todos lean la misma presentación, palabra por palabra. ¿Qué se propone?
:::opciones
- Fijar los datos que siempre se dicen y dejar libre el resto :: Correcto. Quién, de dónde, para qué, cuánto demora y que es voluntario. Lo demás depende de quién abre.
- Leerla siempre igual :: Se pierde la posibilidad de responder a lo que preocupa a la persona.
- Que cada uno diga lo que quiera :: Alguien prometerá un beneficio que no existe.
:::
:::pista
¿Qué tiene que ser igual para todos?
:::
:::solución
La primera. Las preguntas del cuestionario sí se leen iguales.
:::

## Cuándo no vale
- **Ya dijo que no con claridad.** Se agradece y se anota. Volver a insistir es una falta de respeto.
- **La persona no puede decidir.** Con menores hace falta el permiso de un adulto. Ve [[entrevista-menores|entrevistas a menores de edad]].
- **Se promete algo.** La encuesta no da bonos ni inscribe en programas. Se dice si preguntan.
- **El tema necesita cuidado.** En una encuesta sobre violencia, en la puerta no se dice el tema delante de otros. Ve [[violencia-encuesta|encuestas sobre violencia]].

## En R
```r
coop <- function(si, atienden) 100 * si / atienden
c(equipo = coop(104, 160), Rosa = coop(64, 80), Luis = coop(40, 80), problema = coop(120, 250 - 50))    # 65 80 50 60
```

## Para el informe
:::anota
"En {1:160 de 200 viviendas atendió alguien, y el 65 % aceptó}. {2:El equipo practicó la presentación durante medio día}, y {3:se volvió a una hora acordada en 31 casos}."
1 arriba | se separan contacto y cooperación
2 abajo | la preparación
3 abajo | lo que no se perdió
:::

## Dónde leerlo
- <a href="https://www.scb.se/contentassets/ca21efb41fee47d293bbee5bf7be7fb3/interviewers-tactics-for-fighting-survey-nonresponse.pdf" target="_blank" rel="noreferrer">Un estudio con encuestadores de Holanda</a>, abierto y en inglés. Las 40 maneras de actuar y su puntaje.
