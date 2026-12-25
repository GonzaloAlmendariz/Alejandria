---
en: sortition, citizens' assembly, civic lottery
simbolos: []
alias: [asamblea ciudadana, sorteo cívico, jurado ciudadano, panel ciudadano, sortición, minipúblico, sortition, citizens assembly]
preguntas: ["¿Cómo se sortea un grupo de vecinos para que decida?", "¿Cuántas invitaciones mando para juntar 40 personas?"]
respuesta: "Es un grupo de ciudadanos elegido con dos sorteos. En el primero se invita a miles. Entre quienes aceptan, un segundo sorteo arma un grupo parecido a la población."
formula: |
  $$I=\frac{\n{1}{m}\,\n{2}{k}}{\n{3}{r}}$$
  1 arriba | puestos del grupo
  2 arriba | candidatos por puesto
  3 abajo | parte que acepta
  lee | las invitaciones son los puestos, por los candidatos que se quieren para cada uno, entre la parte que acepta.
figura: asamblea-sorteo
confunde:
  - [encuesta-deliberativa, "**\"Se sorteó, así que representa a todos.\"** Es falso: quizás aceptó 5 de cada 100. El segundo sorteo arregla la edad y el sexo, y no el interés por el tema. En la otra ficha se mide un cambio de opinión. Aquí el grupo escribe una recomendación."]
---
## La idea
Un municipio quiere que un grupo de vecinos recomiende qué hacer con un terreno. Si convoca abiertamente, llegan los de siempre. **La salida es sortear, en dos pasos:**

1. **Invitación.** Se sacan miles de nombres o direcciones al azar y se les escribe. Acepta una parte pequeña. En casos de Escocia e Irlanda aceptó entre 4 y 14 %.
1. **Selección.** Entre quienes aceptaron se sortea por [[estratos|estratos]]: sexo, edad, zona y nivel de estudios, en la misma proporción que en la población.

**El grupo es chico y trabaja mucho.** De 35 a 50 personas, con unas 40 horas de trabajo repartidas en varios fines de semana. Se les paga el día, el viaje y el cuidado de niños. Sin pago, aceptan los que pueden regalar un sábado.

**Se sortean suplentes.** Una guía europea sugiere 10 % más. Entran antes de empezar y después ya no, porque se habrían perdido la discusión.

**El sorteo no arregla quién acepta.** Si a la mayoría de los que aceptan les importa el tema, los estratos de edad no lo corrigen. Se puede preguntar la opinión en la inscripción y usarla también como estrato.

## Un ejemplo resuelto
Son datos inventados. Se quiere un grupo de 30 vecinos, con 8 candidatos por puesto para poder equilibrar. Se espera que acepte el 6 %:
:::anota
$$I=\frac{\n{1}{30}\cdot\n{2}{8}}{\n{3}{0.06}}=4000$$
1 arriba | puestos
2 arriba | para poder elegir
3 abajo | aceptan 6 de cada 100
:::
Se inscriben 240. De ellos, 24 tienen entre 18 y 29 años. En el distrito son el 22 %, así que les tocan 7 puestos de 30:

| Edad | Inscritos | Puestos | Probabilidad |
|---|--:|--:|--:|
| 18 a 29 | 24 | 7 | 29.2 % |
| 30 a 59 | 126 | 16 | 12.7 % |
| 60 o más | 90 | 7 | 7.8 % |

**Los jóvenes inscritos tienen casi cuatro veces más probabilidad que los mayores.** Es lo que se busca, porque se inscribieron pocos. Se publica cómo se hizo, para que nadie sospeche.

## Problemas
### Invitaciones para un panel
Se quiere un panel de 50 personas con 10 candidatos por puesto. Se espera que acepte el 4 %. ¿Cuántas invitaciones se envían?
:::respuesta 12500
Correcto.
:::
:::si 1250
Ese sería el número sin candidatos de sobra: no habría con quién equilibrar.
:::
:::si 20
Multiplicaste por 0.04. Hay que dividir.
:::
:::pista
$50\cdot10/0.04$.
:::
:::solución
$$\frac{500}{0.04}=12\,500$$
:::
### Probabilidad dentro de un estrato
Se inscribieron 400 personas para 40 puestos. De ellas, 24 son jóvenes, y a los jóvenes les tocan 9 puestos. ¿Qué probabilidad tiene cada joven inscrito, en porcentaje?
:::respuesta 37.5
Correcto.
:::
:::si 10
Esa sería la probabilidad si se sorteara sin estratos: 40 de 400.
:::
:::si 22.5
Esa es la parte de los puestos que les toca: 9 de 40.
:::
:::pista
$9/24$.
:::
:::solución
$$\frac9{24}=37.5\,\%$$
:::
### Todos a favor
Para un panel sobre una ciclovía se inscriben 300 personas. El 80 % ya usa bicicleta, y en la ciudad la usa el 10 %. El grupo se equilibra por sexo y edad. ¿Alcanza?
:::opciones
- No: hay que equilibrar también por uso de bicicleta u opinión inicial :: Correcto. Si no, el grupo se parece a la ciudad en edad y no en lo que se discute.
- Sí, porque hubo un sorteo :: Los dos sorteos se hicieron bien. Entre uno y otro, cada persona decidió si se inscribía.
- No, y hay que quitar a los ciclistas :: También viven en la ciudad. Les toca su parte.
:::
:::pista
¿Quién decide entre el primer sorteo y el segundo?
:::
:::solución
La primera. También ayuda una invitación que no revele demasiado y un pago que atraiga a quien no tiene interés en el tema.
:::

## Cuándo no vale
- **Estimar un porcentaje.** Con 40 personas el margen es enorme. El grupo entrega razones y una recomendación.
- **Decisión ya tomada.** Si el municipio no se compromete a responder, el sorteo solo adorna.
- **Pueblos indígenas con derecho a consulta.** Es otro proceso, con sus propios representantes: la [[consulta-previa|consulta previa]].
- **Tema muy urgente.** Entre invitar y terminar pasan meses.

## En R
```r
50 * 10 / 0.04                                    # 12500
inscritos <- c(24, 126, 90); puestos <- c(7, 16, 7)
round(100 * puestos / inscritos, 1)               # 29.2 12.7 7.8
set.seed(1); length(sample(24, 7))                # 7 jóvenes sorteados
```

## Para el informe
:::anota
"Se enviaron {1:4000 invitaciones a direcciones sorteadas y se inscribió el 6 %}. {2:De ellos se sorteó a 30, equilibrados por sexo, edad, zona y opinión inicial}. {3:La recomendación es del grupo y no una estimación de la opinión del distrito}."
1 arriba | el primer sorteo y cuántos aceptaron
2 abajo | el segundo, con sus criterios
3 abajo | qué representa
:::

## Dónde leerlo
- <a href="https://static1.squarespace.com/static/5fe06832bfc2b9122d70c45b/t/63811fa466ef155fd6bf6acf/1669406633663/FIDE+-+Organising+a+Democratic+Lottery.pdf" target="_blank" rel="noreferrer">FIDE, cómo organizar un sorteo cívico</a>, abierta, en inglés. Los dos pasos, los criterios, los pagos y cuántas invitaciones enviaron varios países.
