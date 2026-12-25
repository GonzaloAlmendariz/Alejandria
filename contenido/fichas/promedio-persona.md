---
en: class size paradox, size-biased average
simbolos: []
alias: [paradoja del tamaño de clase, class size paradox, sesgo por tamaño, promedio por hogar, promedio por persona, inspection paradox, tamaño medio visto]
preguntas: ["¿Por qué los alumnos dicen que las aulas están más llenas?", "¿Promedio por hogar o por persona?"]
respuesta: "Hay dos promedios. Uno cuenta a cada aula una vez. El otro cuenta a cada alumno, y las aulas llenas pesan más. El segundo nunca es menor."
formula: |
  $$\text{por persona}=\n{1}{\bar x}+\frac{\n{2}{s^2}}{\bar x}$$
  1 abajo | tamaño promedio de los grupos
  2 arriba | cuánto varían los tamaños
  lee | el promedio que viven las personas es el de los grupos, más la varianza de los tamaños entre ese promedio.
figura: promedio-persona
confunde:
  - [estadia-visitantes, "**\"Los alumnos exageran: el promedio es 30 por aula.\"** Es falso: los dos pueden tener razón. En la otra ficha, quien se queda más días sale más en la muestra. Es la misma cuenta, con aulas en vez de estadías."]
---
## La idea
Un colegio tiene dos aulas: una de 10 alumnos y otra de 50. El director dice que el promedio es 30. Se pregunta a los 60 alumnos cuántos son en su aula: cincuenta contestan 50 y diez contestan 10. El promedio es 43.3.

**Nadie mintió.** El director promedia aulas y los alumnos, lo que viven. En el aula llena hay más gente para contarlo.

**Cuál se usa depende de la pregunta.**

- ¿Cuántas aulas, docentes o viviendas hacen falta? El promedio por grupo.
- ¿En qué condiciones está la gente? El promedio por persona.

**Pasa con todo lo que viene en grupos.** En el mundo, un hogar tiene en promedio 3.9 personas, y una persona vive en un hogar de 4.9. En un bus lleno viaja más gente que en uno vacío, así que más gente dice que van llenos.

**Solo coinciden si todos los grupos miden igual.** Si varían mucho, se separan mucho.

## Un ejemplo resuelto
Son datos inventados. Una casa tiene 1 persona y otra, 9.
:::anota
$$\n{1}{5}+\frac{\n{2}{16}}{5}=8.2$$
1 arriba | promedio de las dos casas
2 arriba | varianza: las dos están a 4 del promedio
:::
**El hogar promedio tiene 5 personas, y la persona promedio vive en un hogar de 8.2.** La cuenta directa da lo mismo: nueve personas dicen 9 y una dice 1, y $\frac{82}{10}=8.2$.

Si solo se tiene lo que dijeron las personas, se puede volver: cada respuesta se cuenta como uno entre el tamaño de su grupo.

## Problemas
### Dos aulas
Un aula tiene 20 alumnos y otra, 40. Se pregunta a los 60 cuántos son en su aula. ¿Cuál es el promedio de lo que contestan?
:::respuesta 33.3 ±0.1
Correcto.
:::
:::si 30
Es el promedio de las aulas.
:::
:::si 40
Es el aula más llena. También contestan los 20 de la otra.
:::
:::pista
Veinte dicen 20 y cuarenta dicen 40.
:::
:::solución
$$\frac{20\cdot20+40\cdot40}{60}=33.3$$
:::
### Con la varianza
Las aulas de una universidad tienen 40 alumnos en promedio y una desviación estándar de 60. ¿Cuántos alumnos hay en el aula que vive un alumno promedio?
:::respuesta 130
Correcto. Más del triple.
:::
:::si 100
Sumaste la desviación. Va la varianza dividida entre el promedio.
:::
:::si 41.5
Falta elevar la desviación al cuadrado.
:::
:::pista
$60^2$ entre 40.
:::
:::solución
$$40+\frac{60^2}{40}=130$$
:::
### Encuesta en un hospital
Un domingo se pregunta a los pacientes internados cuántos comparten su cuarto. El promedio da 5. El hospital dice que hay 3 camas ocupadas por cuarto. ¿Qué se concluye?
:::opciones
- Las dos cifras pueden ser ciertas :: Correcto. En los cuartos llenos hay más pacientes que contestan. Para describir cómo están las personas se usa el 5.
- El hospital miente :: Promedia cuartos. Los de una sola persona cuentan igual que los llenos.
- Los pacientes contaron mal :: No hace falta que nadie se equivoque para que salga así.
:::
:::pista
¿De qué cuartos hay más gente contestando?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Los grupos miden todos lo mismo.** Los dos promedios son iguales.
- **Se sortearon grupos y se entrevistó a una persona en cada uno.** Ahí cada grupo cuenta una vez. Para hablar de personas se usan pesos.
- **Alguien puede estar en varios grupos.** Un alumno universitario lleva cinco cursos. Se promedia por matrícula.
- **La base es de hogares con su factor.** Se multiplica por los miembros antes de decir "la persona promedio".

## En R
```r
por_persona <- function(x) sum(x^2) / sum(x)
round(c(por_persona(c(10, 50)), por_persona(c(1, 9)), por_persona(c(20, 40))), 1)   # 43.3 8.2 33.3
c(5 + 16 / 5, 40 + 60^2 / 40)                                                      # 8.2 130.0
dicho <- c(rep(10, 10), rep(50, 50))
length(dicho) / sum(1 / dicho)                                                     # 30
```

## Para el informe
:::anota
"Las aulas tienen {1:30 alumnos en promedio}. {2:Un alumno, en promedio, estudia en un aula de 43}, {3:porque en las aulas llenas hay más alumnos}."
1 arriba | por aula, para planificar
2 abajo | por alumno, para describir
3 abajo | por qué no coinciden
:::

## Dónde leerlo
- <a href="https://www.pewresearch.org/decoded/2020/02/20/the-class-size-paradox-how-individual-and-group-level-perspectives-differ-and-why-it-matters-in-research/markdown" target="_blank" rel="noreferrer">Pew Research Center (2020)</a>, abierto y en inglés. Por qué informaron hogares desde el lado de las personas.
- <a href="https://sites.socsci.uci.edu/~bgrofman/R5%20%20Feld%20and%20Grofman.%201977.%20Variation%20in%20class%20size....pdf" target="_blank" rel="noreferrer">Feld y Grofman (1977)</a>, abierto y en inglés. Las aulas de una universidad: 40 alumnos en promedio, y unos 147 para el alumno promedio.
