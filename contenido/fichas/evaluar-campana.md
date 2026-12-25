---
en: media campaign evaluation, exposure
simbolos: ["R", "F"]
alias: [evaluar una campaña, campaña de radio, campaña de comunicación, recuerdo de una campaña, reconocimiento de un anuncio, media campaign evaluation, campaign exposure, ad recognition]
preguntas: ["¿Cómo sé cuánta gente vio mi campaña?", "¿Cómo se evalúa una campaña de radio o televisión?"]
respuesta: "Se compara a zonas con campaña y sin ella, no a quien la vio con quien no. Y se descuenta a quienes dicen reconocerla sin haberla visto."
formula: |
  $$\text{la vieron}=\frac{\n{1}{R}-F}{1-\n{2}{F}}$$
  1 arriba | dice reconocerla, donde hubo campaña
  2 abajo | dice reconocerla, donde no hubo
  lee | la parte que la vio es lo reconocido menos lo falsamente reconocido, entre los que podían no reconocerla.
figura: evaluar-campana
confunde:
  - [mal-elegidos, "Esa trata de quien recibe un programa porque se inscribió. En una campaña pasa lo mismo: quien la escucha es distinto de quien no."]
  - [alcance-combinado, "**\"El 80 % la reconoce, así que funcionó.\"** Es falso. Reconocer un anuncio no cambia lo que uno hace. La otra ficha suma el alcance de varios medios. Esta pregunta si sirvió."]
---
## La idea
Una campaña de radio dice que lavarse las manos evita la diarrea. Al final, el 82 % de las madres reconoce los anuncios. Quedan dos preguntas: si de verdad los oyeron y si hacen algo distinto.

**Primero, cuántos la vieron.** Alguna gente dice que sí por cortesía, o porque la confunde con otro anuncio. Para saber cuántos, se pregunta también donde no hubo campaña. Se usan dos partes:

- $R$: **quienes dicen reconocerla donde hubo campaña.**
- $F$: **quienes dicen reconocerla donde no hubo.**

La cuenta supone que quien no la oyó dice "sí" con la misma facilidad en las dos zonas.

**Segundo, si cambió algo.** Comparar a quien la vio con quien no la vio engaña. Quien oye radio tiene radio, está más en casa o le interesa la salud. Hay que comparar **zonas enteras**:

- Si la señal es local, se sortean las radios donde sale.
- Si es nacional y nadie queda fuera, se usan muchas mediciones antes y después: ve [[series-interrumpidas|series de tiempo interrumpidas]].
- Si unas zonas reciben más señal que otras por el relieve, se comparan entre sí.

**Tercero, mirar registros.** La gente responde lo que la campaña le enseñó a responder. Las atenciones en los centros de salud no.

## Un ejemplo resuelto
Un estudio en Burkina Faso sorteó 14 zonas, cada una con su radio. En 7 salió una campaña sobre salud infantil durante casi tres años.

Reconocía los anuncios el 82 % de las madres donde salió y el 21 % donde no:
:::anota
$$\frac{\n{1}{0.82}-\n{2}{0.21}}{1-\n{2}{0.21}}=0.77$$
1 arriba | con campaña
2 abajo | sin campaña
:::
En una zona sin campaña entraba la señal de una radio vecina. Parte de ese 21 % sí la oyó, así que la cuenta es aproximada.

| Lo que se midió | Resultado |
|:--|:--|
| Muertes de niños | Sin diferencia: 1.00 veces, con un rango de 0.82 a 1.22 |
| Conductas en casa, dichas en encuesta | Casi ninguna cambió |
| Consultas de niños, en registros | 35 % más el primer año, 20 % el segundo y 16 % el tercero |

La campaña logró que llevaran a los niños al centro de salud. No se notó en las muertes, que bajaron rápido en las dos partes del país. Con 14 zonas, tampoco se puede descartar un efecto pequeño.

## Problemas
### Quienes la vieron
Donde hubo campaña, el 60 % dice reconocerla. Donde no hubo, el 20 %. ¿Qué parte de la gente la vio de verdad?
:::respuesta 0.5
Correcto.
:::
:::si 0.4
Restaste, y falta dividir entre $1-F$. Los que dirían que sí sin verla también están entre quienes la vieron.
:::
:::si 0.6
Ese número incluye a quienes dicen que sí sin haberla visto.
:::
:::pista
$(0.6-0.2)/(1-0.2)$.
:::
:::solución
$0.4/0.8=0.5$.
:::
### Efecto en la zona
Donde hubo campaña, el 48 % usa casco. Donde no hubo, el 42 %. Entre quienes vieron la campaña lo usa el 55 %, y entre quienes no, el 35 %. ¿Cuántos puntos subió el uso por la campaña?
:::respuesta 6
Correcto. Los otros 20 puntos mezclan la campaña con cómo es quien la vio.
:::
:::si 20
Comparaste a quienes la vieron con quienes no. Son gente distinta desde antes.
:::
:::si 13
Comparaste a quienes la vieron con toda la zona sin campaña. Ahí hay de los dos tipos de gente.
:::
:::pista
Se comparan zonas enteras.
:::
:::solución
$48-42=6$ puntos.
:::
### Una campaña nacional
Una campaña sale en todo el país el mismo día. ¿Qué evaluación propones?
:::opciones
- Registros mensuales de varios años, antes y después, y un indicador parecido que la campaña no toca :: Correcto. Sin zona de comparación, sirve la propia historia, y el otro indicador avisa si cambió algo más.
- Comparar a quienes la recuerdan con quienes no :: Quien la recuerda ya era distinto.
- Encuestar solo después y ver cuántos la recuerdan :: Dice cuánto se vio, no si cambió algo.
:::
:::pista
No hay nadie sin campaña. ¿Con qué se compara?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La señal se cuela.** Una radio vecina llega a la zona de comparación y achica la diferencia. Se dejan zonas intermedias fuera del sorteo.
- **Pocas zonas.** Con 14, dos mitades salen distintas por azar. Las muertes ya eran más altas donde tocó la campaña.
- **El efecto se apaga.** Medir el mes del lanzamiento da la mejor cifra, y la menos útil.

## Para el informe
:::anota
"Estimamos que {1:el 77 % oyó la campaña}. En las zonas donde salió, {2:las consultas de niños subieron 35 % el primer año y menos después}. {3:No se encontró diferencia en las muertes}."
1 arriba | ya sin quienes dicen que sí por decir
2 abajo | zonas contra zonas, con registros
3 abajo | lo que no se logró también va
:::

## Dónde leerlo
- Sarrassat y otros, 2018, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5817351" target="_blank" rel="noreferrer">estudio de la campaña de radio en Burkina Faso</a>, en inglés. Varios autores trabajan en la organización que hizo la campaña, y el artículo lo declara.
