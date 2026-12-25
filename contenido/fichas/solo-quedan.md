---
en: survivorship bias, right censoring
simbolos: []
alias: [sesgo de supervivencia, sesgo del superviviente, survivorship bias, right censoring, datos censurados, casos de éxito, los que fracasaron no aparecen]
preguntas: ["¿Qué tienen en común los que tuvieron éxito?", "¿Por qué los músicos de un género nuevo parecen morir jóvenes?"]
respuesta: "Si solo se mira a quienes siguen ahí, se atribuye a su método lo que también hicieron los que ya no están. Se pregunta primero quién falta en la base."
formula: |
  $$\n{1}{3000}\;\text{y}\;\n{2}{1500}$$
  1 arriba | ingreso promedio de los negocios que siguen
  2 abajo | ingreso promedio de todos los que empezaron
  lee | tres mil entre los que quedan, mil quinientos entre todos.
figura: solo-quedan
confunde:
  - [perdidos, "Son casos que se perdieron en un experimento. Aquí nadie avisa que faltan."]
  - [malos, "Ahí la selección inventa una relación entre dos cosas. Aquí, además, sube o baja el promedio."]
---
## La idea
Un libro estudia a 50 empresas exitosas y encuentra que todas tomaron riesgos. No fue a buscar a las que tomaron los mismos riesgos y quebraron. **Lo que tienen en común los que quedan puede ser lo mismo que tenían los que se fueron.**

La base ya viene filtrada en muchos encargos:

| Se estudia a | No aparecen |
|:--|:--|
| Negocios que siguen abiertos | Los que cerraron |
| Alumnos de quinto de secundaria | Los que dejaron el colegio antes |
| Clientes actuales | Los que se fueron, quizá por lo que se quiere mejorar |
| Edad al morir en un grupo nuevo | Los que siguen vivos |

**El último caso es menos evidente.** Si un género musical tiene 30 años, sus músicos muertos murieron jóvenes por fuerza: los que llegarán a viejos todavía viven. El promedio de edad al morir describe la edad del género, no su riesgo.

**La pregunta que lo encuentra:** ¿qué tuvo que pasar para que este caso llegara a mi base?

## Un ejemplo resuelto
Un fondo prestó a 100 negocios hace cinco años. Hoy visita a los 40 que siguen abiertos, y ganan 3000 soles al mes en promedio. Los 60 que cerraron tienen hoy otros ingresos, 500 soles en promedio. Son datos inventados.

:::anota
$$\frac{\n{1}{40\cdot3000}+\n{2}{60\cdot500}}{100}=1500$$
1 arriba | siguen abiertos
2 abajo | cerraron, y no salieron en el informe
:::

**El informe habría dicho el doble.** Y si concluye "los que diversificaron ganan más", le falta algo: cuántos de los que cerraron también habían diversificado.

| | Diversificaron | No diversificaron |
|:--|--:|--:|
| Siguen abiertos | 30 | 10 |
| Cerraron | 45 | 15 |
| Siguen abiertos | **40 %** | **40 %** |

Entre los que siguen, 3 de cada 4 diversificaron. Entre los que cerraron, también.

## Problemas
### Todos los becarios
De 200 becarios, 120 se graduaron y ganan 2500 soles en promedio. Los otros 80 dejaron la carrera y ganan 1200. ¿Cuánto ganan en promedio los 200?
:::respuesta 1980 5
Correcto.
:::
:::si 2500
Eso es entre los graduados, que son los fáciles de encontrar.
:::
:::si 1850
Promediaste las dos cifras. Los graduados son más y pesan más.
:::
:::pista
$(120\cdot2500+80\cdot1200)/200$.
:::
:::solución
$(300\,000+96\,000)/200=1980$ soles.
:::
### Riesgo por antigüedad
De los 30 músicos fallecidos de un género nacido hace 25 años, la edad promedio al morir es 34. Del jazz, 68. ¿Qué se concluye?
:::opciones
- Nada sobre el riesgo: los que llegarán a viejos aún viven :: Correcto. En un género nuevo solo pudieron morir los jóvenes.
- Que el género nuevo es peligroso :: Hay que comparar cuántos mueren cada año entre personas de la misma edad.
- Que el jazz alarga la vida :: Sus músicos tuvieron un siglo para envejecer.
:::
:::pista
¿Qué edad máxima puede tener alguien que empezó a los 20 en ese género?
:::
:::solución
Quien empezó a los 20 hace 25 años tiene 45. Nadie de ese género pudo morir a los 80. Se comparan tasas por edad, o se usa un análisis de [[supervivencia]].
:::
### El consejo de los fundadores
"Entrevistamos a 20 fundadores de empresas grandes. Los 20 dejaron la universidad". ¿Qué falta para aconsejar algo?
:::opciones
- Cuántos dejaron la universidad y no fundaron nada grande :: Correcto. Sin ellos no se sabe si dejarla ayuda.
- Entrevistar a 200 fundadores :: Serían más de los mismos. Seguirían faltando los otros.
- Preguntarles por qué la dejaron :: Es interesante, y no permite comparar.
:::
:::pista
¿Quién no puede aparecer en esa muestra?
:::
:::solución
La muestra se armó con el resultado. Hace falta el camino inverso: tomar a los que dejaron la universidad y ver qué les pasó.
:::

## Cuándo no vale
- **Si la pregunta es sobre los que quedan,** el promedio de ellos es correcto. "¿Cuánto gana hoy un negocio abierto del programa?" son 3000.
- **Estudiar casos de éxito sirve para proponer ideas,** no para probarlas. Se buscan casos parecidos que fracasaron: [[seleccion-casos]].
- **Si se sabe quién falta y cuándo se fue,** el análisis de supervivencia usa también a los que no terminaron.

## En R
```r
(40 * 3000 + 60 * 500) / 100                         # 1500
c(30 / 75, 10 / 25)                                  # 0.40 y 0.40
set.seed(3); inicio <- runif(1e5, 0, 25)             # empezaron a los 20, en los últimos 25 años
muere <- pmax(20, rnorm(1e5, 75, 15))                # todos con la misma esperanza de vida
mean(muere); mean(muere[muere - 20 < 25 - inicio])   # 75 y cerca de 35
```

## Para el informe
"Los resultados describen a los 40 negocios que siguen abiertos. Los 60 que cerraron no fueron visitados, y su inclusión bajaría el ingreso promedio."

## Dónde leerlo
<a href="https://callingbullshit.org/case_studies/case_study_musician_mortality.html" target="_blank" rel="noreferrer">Bergstrom y West</a> analizan un gráfico sobre la muerte de músicos que se compartió mucho. En inglés.
