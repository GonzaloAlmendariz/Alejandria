---
en: immortal time bias
simbolos: []
alias: [sesgo de tiempo inmortal, tiempo inmortal, immortal time bias, tiempo de espera hasta el programa, persona-tiempo mal asignado]
preguntas: ["Quienes recibieron el tratamiento vivieron más, ¿fue por el tratamiento?", "¿Cómo cuento el tiempo antes de entrar al programa?"]
respuesta: "Para recibir algo a los seis meses hay que haber llegado a los seis meses. Si ese tiempo se le cuenta al programa, parece que protege aunque no haga nada."
formula: |
  $$\frac{10}{500+\n{1}{600}}=0.9\,\%\qquad\frac{10}{\n{2}{500}}=2\,\%$$
  1 abajo | meses de espera, sin tratamiento todavía
  2 abajo | meses con tratamiento
  lee | diez entre mil cien, cero punto nueve por ciento; diez entre quinientos, dos por ciento.
figura: tiempo-regalado
confunde:
  - [solo-quedan, "Ahí faltan personas. Aquí están todas, y se cuenta mal su tiempo."]
  - [ensayo-emulado, "Es la manera ordenada de evitar este error: fijar un día cero igual para todos."]
---
## La idea
Un hospital da un medicamento a quien consigue cita, en promedio seis meses después del diagnóstico. Compara a quienes lo tomaron con quienes no, **desde el diagnóstico.**

Quien murió al tercer mes no llegó a la cita. Queda en el grupo "sin medicamento". Quien tomó el medicamento tuvo, por definición, seis meses sin morir. **Ese tiempo es un regalo:** nadie del grupo podía morir en él.

La misma trampa sin medicina:

- "Quienes terminaron los 10 módulos se quedaron más tiempo en la empresa". Para terminar 10 módulos hay que quedarse.
- "Los hogares que renovaron tres veces el microcrédito rara vez quiebran". Para renovar tres veces no hay que haber quebrado.
- "Los actores premiados viven más". Para ganar a los 60 hay que llegar a los 60.

**Se corrige repartiendo el tiempo, no a las personas.** Los meses de espera se cuentan como "sin tratamiento", porque así vivió la persona. Los meses después, como "con tratamiento".

## Un ejemplo resuelto
Un grupo de pacientes, con y sin medicamento. El medicamento no hace nada. Son datos inventados.

| | Con medicamento | Sin medicamento |
|:--|--:|--:|
| Muertes | 10 | 22 |
| Meses propios, sumados | 500 | 500 |
| Meses de espera de quienes después lo tomaron | 600 | |

**Mal contado:** la espera se le suma al medicamento.
:::anota
$$\frac{10}{500+\n{1}{600}}=0.9\,\%\qquad\frac{22}{500}=\n{2}{4.4\,\%}$$
1 abajo | aquí no podía morir nadie del grupo
2 arriba | muertes por cada 100 meses, sin medicamento
:::
Parece que el medicamento evita 4 de cada 5 muertes.

**Bien contado:** la espera se vivió sin medicamento.
:::anota
$$\frac{10}{500}=2\,\%\qquad\frac{22}{500+\n{1}{600}}=2\,\%$$
1 abajo | la espera, donde corresponde
:::
**No hay ninguna diferencia.** Las muertes son las mismas. Solo cambió en qué columna está la espera.

## Problemas
### La tasa correcta
Quienes entraron a un programa sumaron 400 meses adentro, con 8 abandonos. Antes de entrar habían esperado 400 meses en total. ¿Cuántos abandonos hubo por cada 100 meses de programa?
:::respuesta 2 0.02
Correcto.
:::
:::si 1
Sumaste los meses de espera. En ellos nadie del grupo podía abandonar el programa.
:::
:::si 50
Dividiste al revés: son 50 meses por abandono.
:::
:::pista
Solo cuentan los meses adentro.
:::
:::solución
$8/400=2$ por cada 100 meses.
:::
### Los que buscan trabajo
En un municipio, cada mes consigue trabajo el 10 % de quienes buscan. Al tercer mes se ofrece un taller, que no sirve de nada. Quienes lo tomaron tardaron 13 meses en promedio y quienes no, mucho menos. ¿Por qué?
:::opciones
- Porque solo llega al taller quien ya lleva tres meses buscando :: Correcto. Los que consiguieron trabajo antes quedaron en el otro grupo.
- Porque el taller les quita tiempo para buscar :: Podría pasar en otro caso. Aquí el taller no hace nada.
- Porque los del taller son menos hábiles :: Todos tienen el mismo 10 % cada mes.
:::
:::pista
¿En qué grupo está quien consiguió trabajo en el primer mes?
:::
:::solución
Se compara desde el tercer mes, solo entre quienes seguían buscando ese día, con taller y sin él. A todos les faltan 10 meses en promedio.
:::
### Diseño para el siguiente año
¿Cómo se evita el problema al evaluar el curso de 10 módulos sobre la permanencia en la empresa?
:::opciones
- Comparar desde el mismo día a quienes se inscribieron y a quienes no :: Correcto. Al inscribirse, todos tienen el futuro por delante.
- Comparar a quienes terminaron con quienes no empezaron :: Terminar exige haberse quedado.
- Quitar a quienes renunciaron en el primer mes :: Ayuda poco. Terminar los módulos toma más de un mes.
:::
:::pista
¿Qué se sabía de cada persona el primer día?
:::
:::solución
El grupo se define con lo que se sabe en el día cero. Lo mejor es sortear quién se inscribe. Si no, se buscan personas parecidas ese mismo día.
:::

## Cuándo no vale
- **Si el programa empieza el mismo día para todos,** no hay espera ni regalo.
- **Repartir bien el tiempo no iguala a los grupos.** Quien consigue la cita puede tener más dinero o más apoyo.
- **A veces el sesgo va al revés:** si el resultado es bueno, como conseguir trabajo, la espera hace que el programa parezca dañino.

## En R
```r
100 * c(10 / 1100, 22 / 500)                         # 0.9 y 4.4: mal contado
100 * c(10 / 500, 22 / 1100)                         # 2 y 2: bien contado
set.seed(7); meses <- rgeom(1e5, 0.1) + 1
taller <- meses > 3
round(c(mean(meses[taller]), mean(meses[!taller])))  # 13 y 2
round(mean(meses[taller] - 3))                       # 10: desde el tercer mes
```

## Para el informe
"El tiempo se cuenta desde la inscripción en los dos grupos. Los meses previos al inicio del tratamiento se asignaron al grupo sin tratamiento."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7415259" target="_blank" rel="noreferrer">artículo abierto</a> explica el sesgo con una simulación y reúne las maneras de evitarlo. En inglés.
