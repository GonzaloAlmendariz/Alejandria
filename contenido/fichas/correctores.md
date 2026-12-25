---
en: rater effects
simbolos: []
alias: [efecto del corrector, severidad del corrector, rater severity, correctores exigentes, calibrar correctores, rúbrica, rúbrica analítica, efecto halo, ajustar notas entre correctores]
preguntas: ["A mi sección le tocó el profesor exigente. ¿Se puede corregir?", "¿Cómo sé si un corrector es más duro que otro?"]
respuesta: "Si los trabajos se reparten al azar, el promedio de cada corrector muestra su exigencia, y se puede descontar. Si no, no se sabe si es él o sus alumnos."
confunde:
  - [generalizabilidad, "Allí se calcula cuánto error causa la exigencia. Aquí, cuánta tiene cada corrector y cómo descontarla."]
  - [medir-a-ciegas, "Lo que cambia allí es saber quién es el alumno. Conviene también al corregir."]
---
## La idea
Dos personas leen el mismo texto. Una pone 12 y la otra, 15. No hay un número verdadero, pero la nota no debería depender de a quién le tocó.

| Lo que hace un corrector | Cómo se ve | Qué ayuda |
|:--|:--|:--|
| Es exigente o generoso | Su promedio se separa del resto | Descontarlo, si hubo reparto al azar |
| Pone a todos en el medio | Sus notas varían poco | Ejemplos de cada nivel, del más bajo al más alto |
| Se deja llevar por la primera impresión | Califica igual ortografía, ideas y orden | Una nota por criterio, y corregir un criterio a la vez |
| Cambia con las horas | Los últimos trabajos salen más bajos | Mezclar trabajos ya calificados y volver a verlos |

**Una pauta por criterios** suele dar notas más parejas que una impresión general. Antes de empezar, todos corrigen los mismos cinco trabajos y comentan las diferencias.

**Lo que permite medir la exigencia es el reparto.** Con trabajos repartidos al azar, cada corrector recibe grupos parecidos.

## Un ejemplo resuelto
Datos inventados: 300 ensayos se repartieron al azar entre cinco correctores, 60 a cada uno. La desviación de las notas es 3.

El promedio general es 12.8. El de Diego, 11.2:
:::anota
$$\n{1}{11.2-12.8}=-1.6\qquad\frac{3}{\sqrt{\n{2}{60}}}=0.39$$
1 abajo | su exigencia
2 abajo | los trabajos que corrigió
:::

La diferencia es cuatro veces su error estándar. No es azar. A cada trabajo de Diego se le suman 1.6 puntos.

**Si además usa menos la escala,** sumar no alcanza. Supongamos que las notas de Elsa tienen el mismo promedio que las demás y una desviación de 1.5. Se estiran al doble alrededor del promedio: un 15 de Elsa está a 2.2 puntos y pasa a estar a 4.4.

## Problemas
### Nota sin la exigencia
Los trabajos se repartieron al azar. El promedio general es 14 y el de una correctora, 12.5. Ella le puso 11 a un trabajo. ¿Cuál es la nota ajustada?
:::respuesta 12.5 0.01 puntos
Correcto.
:::
:::si 9.5
Se restó. Ella es exigente, así que sus notas suben.
:::
:::pista
Su exigencia es 1.5 puntos.
:::
:::solución
$11+(14-12.5)=12.5$.
:::
### Corrector que no se arriesga
Un corrector tiene el mismo promedio que los demás, 14, y sus notas tienen una desviación de 1.5. Las de los demás, 3. ¿A cuánto equivale un 17 suyo?
:::respuesta 20 0.01 puntos
Correcto.
:::
:::si 18.5
Hay que estirar la distancia al promedio, no sumar la diferencia de desviaciones.
:::
:::pista
Un 17 suyo está a dos desviaciones.
:::
:::solución
$14+3\cdot(17-14)/1.5=20$. Es la misma cuenta de [[equiparar]].
:::
### Promedio bajo de una sección
La sección B la corrigió completa la profesora Inés y tiene 3 puntos menos que las otras. ¿Qué se puede decir?
:::opciones
- No se sabe si Inés es exigente o si la sección sabe menos :: Correcto. Las dos cosas cambiaron juntas. Otra persona tendría que corregir una muestra de la B.
- Inés es 3 puntos más exigente :: Supone que las secciones son iguales.
- La sección B sabe menos :: Supone que todos los correctores exigen lo mismo.
:::
:::pista
¿Quién más corrigió trabajos de la sección B?
:::
:::solución
Basta con que veinte trabajos de la sección los corrija también otra persona, sin ver la nota de Inés.
:::

## Cuándo no vale
- **Sin reparto al azar ni trabajos en común,** la exigencia no se puede separar del nivel de los alumnos.
- **Ajustar con pocos trabajos agrega ruido.** Con diez trabajos por corrector, el error de su exigencia es de casi un punto. Se descuenta solo una parte: [[multinivel]].
- **Un ajuste no arregla a quien corrige sin criterio.** Si un corrector ordena los trabajos de otra manera que los demás, hay que volver a corregir.
- **Que dos correctores coincidan no prueba que tengan razón.** Los dos pueden premiar la letra bonita.

## En R
```r
set.seed(4); n <- 300; corrector <- rep(LETTERS[1:5], 60)
exige <- c(A = 0, B = -1.6, C = .5, D = .3, E = .8)
nota <- 12.8 + exige[corrector] + rnorm(n, 0, 3)
suya <- tapply(nota, corrector, mean) - mean(nota); round(suya, 1)
ajustada <- nota - suya[corrector]
round(tapply(ajustada, corrector, mean), 1)      # ahora son iguales
```

## Para el informe
"Los ensayos se repartieron al azar entre cinco correctores. Las notas se ajustaron por la exigencia de cada uno, que iba de −1.6 a 0.8 puntos."

## Dónde leerlo
Un <a href="https://languagetestingasia.springeropen.com/articles/10.1186/s40468-020-0098-3" target="_blank" rel="noreferrer">estudio de 2020 sobre ensayos universitarios</a> halló que el más generoso ponía unos 2.5 puntos más sobre 100, y que las notas se amontonaban cerca de la mínima aprobatoria. En inglés.
