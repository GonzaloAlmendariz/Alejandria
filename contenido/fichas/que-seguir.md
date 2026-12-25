---
en: right-fit monitoring
alias: [qué datos seguir, sistema de seguimiento, monitoreo, monitoreo y evaluación, right-fit evidence, CART, Goldilocks, carga de datos, cuándo no medir impacto]
preguntas: ["¿Qué datos debe juntar un programa?", "¿Hay que medir el impacto siempre?", "¿Cómo reduzco un formulario larguísimo?"]
respuesta: "Son los datos que alguien usará para decidir. Para casi todo programa alcanza con saber si se hizo, a quién llegó, si lo usan y qué opinan."
figura: que-seguir
confunde:
  - [indicadores, "Allí se escribe bien un indicador. Aquí se decide cuáles hacen falta y cuáles se dejan de recoger."]
  - [evaluabilidad, "**\"Un programa serio mide siempre su impacto.\"** Es falso. Si todavía se está armando, si es chico o si ya hay buenos estudios, conviene más seguir bien lo que hace."]
---
## La idea
Una organización llena un formulario de 60 preguntas por familia. Nadie ha abierto la base en dos años. Al mismo tiempo, no sabe cuántas familias dejaron de venir.

**Cuatro condiciones para pedir un dato:**

1. **Se le puede creer.** Mide lo que dice medir, igual en todas partes.
1. **Alguien lo usará.** Se puede completar la frase "si sale alto haremos esto, y si sale bajo, esto otro".
1. **Vale lo que cuesta,** contando el tiempo de quien responde.
1. **Le sirve a otros.** Dice algo de por qué funciona, y no solo aquí.

**Cinco clases de dato que casi todo programa necesita:**

| Clase | Pregunta |
|:--|:--|
| Dinero | ¿Cuánto cuesta cada servicio entregado? |
| Actividades | ¿Se hizo lo previsto? |
| Llegada | ¿Vienen los que tenían que venir? |
| Uso | ¿Lo usan, terminan, vuelven? |
| Opinión | ¿Qué les sirve y qué cambiarían? |

**¿Y el impacto?** Se mide cuando ya se sabe que las cinco van bien. Evaluar un programa al que llega poca gente dirá que no tuvo efecto, y eso ya se sabía. Tampoco conviene si es demasiado tarde para tener un grupo de comparación, si la muestra posible es muy chica o si [[revision-estudios|otros ya lo estudiaron bien]].

## Un ejemplo resuelto
El formulario de 60 preguntas toma 30 minutos por familia. Hay 3000 familias. Se revisa pregunta por pregunta quién usó el dato en el último año, y quedan 15.

- **Antes:** $3000\cdot30=90\,000$ minutos, 1500 horas.
- **Después:** $3000\cdot7.5=22\,500$ minutos, 375 horas.
- **Se liberan** 1125 horas de trabajo, y otras tantas de las familias.

Parte de ese tiempo se usa en llamar a las que dejaron de venir. Es el dato que faltaba.

## Problemas
### Lo que cuesta preguntar
Un formulario tiene 25 preguntas de medio minuto cada una y se llena con 6000 hogares. Se quitan 15 preguntas que nadie usa. ¿Cuántas horas de entrevista se ahorran?
:::respuesta 750 horas
Correcto.
:::
:::si 500
Son las horas que siguen haciendo falta, con las 10 preguntas que quedan.
:::
:::si 1250
Es el tiempo del formulario completo.
:::
:::pista
Minutos ahorrados por hogar, por los hogares, entre 60.
:::
:::solución
$15\cdot0.5\cdot6000/60=750$.
:::
### ¿Se mide el impacto?
Un programa de tutoría empezó hace cuatro meses. Asiste el 35 % de los inscritos y cambia de método cada mes. El donante ofrece pagar una evaluación de impacto. ¿Qué recomiendas?
:::opciones
- Usar ese dinero en averiguar por qué no asisten y en fijar el método :: Correcto. Hoy se evaluaría algo que en tres meses será distinto y que recibe uno de cada tres.
- Aceptar, porque el dinero no se repite :: Un resultado nulo no diría nada del programa y podría cerrarlo.
- Aceptar solo con sorteo :: El sorteo resuelve la comparación. No arregla que casi nadie asista.
:::
:::pista
¿Qué diría un resultado sin efecto?
:::
:::solución
La primera.
:::
### Un dato sin dueño
Al revisar un formulario aparece la pregunta "religión del jefe del hogar". Nadie recuerda por qué está. ¿Qué haces?
:::opciones
- Quitarla :: Correcto. Cuesta tiempo, es un dato delicado y nadie lo usa.
- Dejarla por si acaso :: Guardar datos delicados sin un uso es un riesgo para las familias.
- Hacerla opcional :: Sigue ocupando lugar y sigue sin tener uso.
:::
:::pista
Completa la frase: "si sale alto haremos...".
:::
:::solución
La primera.
:::

## Cuándo no vale
- **A veces el dato lo exige otro:** una ley o quien financia. Se junta, y se propone cambiarlo con el tiempo gastado a la vista.
- **Lo raro y grave se sigue siempre,** aunque casi nunca cambie nada: accidentes, quejas de abuso, daños.
- **Seguir bien no prueba que funcione.** Un programa puede llegar a todos, gustar mucho y no cambiar nada.

## Para el informe
:::anota
"De los 60 datos del formulario, {1:15 se usaron en alguna decisión del último año}. Se propone conservar esos, {2:sumar el motivo de abandono} y {3:dejar la evaluación de impacto para cuando la asistencia pase de 70 %}."
1 arriba | la prueba de uso
2 abajo | lo que faltaba
3 abajo | una condición que se pueda comprobar
:::

## Dónde leerlo
- Gugerty y Karlan, <a href="https://ssir.org/articles/entry/ten_reasons_not_to_measure_impact_and_what_to_do_instead" target="_blank" rel="noreferrer">Ten Reasons Not to Measure Impact, and What to Do Instead</a>, en inglés. De ahí salen las cuatro condiciones y las cinco clases de dato.
- Innovations for Poverty Action, <a href="https://poverty-action.org/ipa-launches-goldilocks-toolkit" target="_blank" rel="noreferrer">Goldilocks Toolkit</a>, en inglés, con guías por tema. No se leyó.
