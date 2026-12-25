---
en: interviewer pay, piece rate
simbolos: []
alias: [pago por entrevista, pago por día, destajo, incentivos a encuestadores, bono por calidad, interviewer pay, piece rate]
preguntas: ["¿Pago por entrevista o por día?", "¿Conviene dar un bono por calidad?"]
respuesta: "Pagar por entrevista acelera el campo y empuja a apurarse o inventar. Pagar por día da más cuidado y puede ser lento. Se compara el costo de cada entrevista válida."
formula: |
  $$\text{costo}=\frac{\n{1}{J}}{\n{2}{h}\cdot\n{3}{(1-r)}}$$
  1 arriba | pago de un día
  2 abajo | entrevistas en un día
  3 abajo | parte que pasa la revisión
  lee | el pago de un día, dividido entre las entrevistas de ese día que pasan la revisión.
figura: pago-encuestador
confunde:
  - [presupuesto, "**\"Lo más barato es pagar por entrevista.\"** Es falso si hay que repetir una de cada cuatro. En la otra ficha está todo el presupuesto. Aquí, solo cómo se paga a la gente."]
---
## La idea
La forma de pagar dice qué importa. Si se paga por entrevista terminada, importa terminar.

| Forma | Qué empuja | Qué riesgo trae |
|:--|:--|:--|
| Por entrevista | Rapidez, trabajar de noche y el domingo | Saltar casas difíciles, repreguntar poco, inventar |
| Por día | Cuidado, volver a la casa donde no había nadie | Lentitud |
| Por día con bono al final | Quedarse hasta el último día | Reclamos, si la regla del bono no está clara |

**Lo que recomiendan las guías.** La Universidad de Michigan sugiere pagar por hora cuando el esfuerzo varía de una casa a otra, como en las encuestas en persona. Advierte que depender mucho del pago por entrevista puede alentar las inventadas. J-PAL aconseja no atar los incentivos al número de encuestas.

**Un experimento.** En Malaui, a una parte de los encuestadores de un censo se le agregó un pago. Entre quienes habían llegado buscando experiencia, sus errores bajaron a la mitad: 3.8 puntos menos. No hicieron más entrevistas.

**Se paga la capacitación, el transporte y el tiempo de espera.** Si no, salen del bolsillo del encuestador.

## Un ejemplo resuelto
Son datos inventados. Pagando por entrevista, cada una cuesta 25 soles y el 20 % no pasa la revisión. Pagando 120 soles por día salen 5 entrevistas, y el 4 % no pasa.
:::anota
$$\frac{25}{1-\n{1}{0.20}}=31.3\qquad\frac{120}{5\cdot(1-\n{2}{0.04})}=25$$
1 abajo | se pierden
2 abajo | se pierden pocas
:::
**La entrevista válida sale a 31 soles de una forma y a 25 de la otra.** Y falta sumar lo peor: las malas que la revisión no detecta.

Si por día salieran solo 3 entrevistas, costaría 42 y convendría revisar qué las demora.

## Problemas
### Costo por entrevista válida
Se paga 150 soles por día, se hacen 6 entrevistas y no pasa la revisión el 10 %. ¿Cuánto cuesta cada entrevista válida? Usa un decimal.
:::respuesta 27.8 0.05
Correcto.
:::
:::si 25
Falta descontar las que no pasan.
:::
:::si 27.5
Sumaste 10 % al costo. Hay que dividir entre 0.90.
:::
:::pista
Las válidas son $6\cdot0.90=5.4$ por día.
:::
:::solución
$$\frac{150}{6\cdot0.90}=27.8$$
:::
### Pérdida que iguala las dos formas
Por día, la entrevista válida cuesta 30 soles. Por entrevista se paga 24. ¿Qué porcentaje de pérdida hace que cuesten lo mismo?
:::respuesta 20
Correcto. Con más pérdida que esa, conviene pagar por día.
:::
:::si 25
Dividiste los 6 soles entre 24. La pérdida se mide sobre lo válido: $24/30$.
:::
:::si 6
Es la diferencia en soles.
:::
:::pista
$24/(1-r)=30$.
:::
:::solución
$$1-\frac{24}{30}=20\,\%$$
:::
### Meta de seis por día
La coordinación pide seis entrevistas diarias, pase lo que pase. En una zona alejada se logran tres. Esa semana, todos reportan seis. ¿Qué se hace?
:::opciones
- Revisar esa semana completa y cambiar la meta de la zona :: Correcto. Una meta imposible empuja a inventar. Se corrigen las dos cosas.
- Felicitar al equipo :: Tres pasó a seis sin que cambie nada en el lugar.
- Despedir a quienes reportaron seis :: Primero se comprueba. Y la meta seguiría ahí para los siguientes.
:::
:::pista
¿Qué cambió en la zona para lograr el doble?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No se revisa nada.** Sin revisitas ni audios no se conoce $r$, y las dos formas parecen iguales.
- **Las entrevistas son cortas y parejas.** Por teléfono, con duración fija y todo grabado, el pago por entrevista tiene menos riesgo.
- **La ley manda otra cosa.** El contrato, el seguro y la jornada se consultan antes de elegir.
- **El bono depende de algo que el encuestador no controla.** Los rechazos de un barrio cerrado no son culpa suya.

## En R
```r
costo <- function(pago, por_dia = 1, pierde) pago / (por_dia * (1 - pierde))
round(c(costo(25, 1, .20), costo(120, 5, .04), costo(120, 3, .04), costo(150, 6, .10)), 2)   # 31.25 25.00 41.67 27.78
1 - 24 / 30                                                                               # 0.2
```

## Para el informe
:::anota
"El equipo recibió {1:un pago fijo por día, que incluyó la capacitación y el transporte}. {2:No hubo pago por número de entrevistas}. {3:La revisión descartó el 4 %}."
1 arriba | cómo se pagó
2 abajo | sin apuro
3 abajo | el resultado de revisar
:::

## Dónde leerlo
- <a href="https://ccsg.isr.umich.edu/chapters/interviewer-recruitment-selection-and-training/" target="_blank" rel="noreferrer">Guía de encuestas entre países, Universidad de Michigan</a>, abierta y en inglés. Cuándo conviene cada forma de pago.
- <a href="https://blogs.worldbank.org/en/impactevaluations/notes-from-the-field-how-to-incentivize-your-survey-team" target="_blank" rel="noreferrer">Notas de campo, blog del Banco Mundial</a>, abierto y en inglés. La experiencia de un equipo con las dos formas.
- <a href="https://www.povertyactionlab.org/resource/field-team-management" target="_blank" rel="noreferrer">Manejo de equipos de campo, J-PAL</a>, abierto y en inglés. Pagos, reuniones y seguridad.
- <a href="https://cep.hkust.edu.hk/sites/cep.prod01.ust.hk/files/publications_media/full_paper/The%20Role%20of%20Career%20and%20Wage%20Incentives%20in%20Labor%20Productivity%20Evidence%20from%20a%20Two-stage%20Field%20Experiment%20in%20Malawi.pdf" target="_blank" rel="noreferrer">El experimento de Malaui</a>, abierto y en inglés.
