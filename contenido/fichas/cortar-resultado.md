---
en: truncation, selecting on the dependent variable
simbolos: []
alias: [truncamiento, muestra truncada, truncation, truncated sample, selección por la variable dependiente, selecting on the dependent variable, filtrar por el resultado]
preguntas: ["¿Puedo analizar solo a los que aprobaron?", "¿Por qué la relación sale débil dentro de los elegidos?"]
respuesta: "Si la muestra se corta según el resultado, la relación sale más débil de lo que es. Cortar según la variable explicativa no la cambia."
formula: |
  $$\n{1}{2}\;\to\;\n{2}{1}$$
  1 arriba | puntos por taller, con todos
  2 abajo | puntos por taller, solo entre aprobados
  lee | la pendiente baja de dos a uno.
figura: cortar-resultado
confunde:
  - [malos, "Ahí se elige por una consecuencia de dos cosas y aparece una relación falsa. Aquí se elige por el resultado y la relación verdadera se achica."]
  - [solo-quedan, "**\"Solo cambia a quién representa.\"** También cambia la relación entre las variables, no solo el promedio."]
---
## La idea
Una beca se da solo a quienes pasan de 14. Entre los becados, la nota de ingreso casi no se relaciona con el desempeño. Alguien propone quitar el examen.

**Ese análisis no puede responder.** Entre los que entraron con poca preparación solo están los que compensaron con otra cosa: suerte, esfuerzo, apoyo. Los demás no pasaron, y no están en la base. El corte dejó juntos a los bien preparados comunes y a los mal preparados excepcionales. Por eso se parecen.

**Lo que importa es con qué se cortó:**

| Se eligieron casos según | Pendiente |
|:--|:--|
| El resultado, o algo muy ligado a él | Sale más cerca de cero, en los casos comunes |
| La variable explicativa | No cambia, si la relación es una recta |
| Al azar | No cambia |

Estudiar solo distritos con más de 10 años de escolaridad reduce la precisión. No tuerce la pendiente.

## Un ejemplo resuelto
Nueve alumnos, según cuántos talleres tomaron. Cada taller agrega 2 puntos. Son datos inventados.

| Talleres | Notas | Promedio | Solo 6 o más | Promedio |
|--:|:--|--:|:--|--:|
| 0 | 2, 4, 6 | 4 | 6 | 6 |
| 1 | 4, 6, 8 | 6 | 6, 8 | 7 |
| 2 | 6, 8, 10 | 8 | 6, 8, 10 | 8 |

:::anota
$$\n{1}{\frac{8-4}{2}}=2\qquad\n{2}{\frac{8-6}{2}}=1$$
1 arriba | puntos por taller, con los nueve
2 abajo | solo con los que llegaron a 6
:::

**El efecto parece la mitad.** De los que no tomaron talleres quedó uno solo, el mejor.

Si en cambio se analiza solo a quienes tomaron uno o dos talleres, con todas sus notas, los promedios son 6 y 8. La pendiente sigue en 2.

## Problemas
### Pendiente después del corte
Sin curso, dos personas ganan 10 y 20. Con curso, otras dos ganan 20 y 30. Se analiza solo a quienes ganan 20 o más. ¿Qué diferencia sale?
:::respuesta 5 0.05
Correcto.
:::
:::si 10
Esa es la diferencia con las cuatro personas.
:::
:::si 15
Comparaste con la persona que gana 10, que ya no está en la muestra.
:::
:::pista
Sin curso queda una persona. Con curso quedan las dos.
:::
:::solución
$25-20=5$. La diferencia verdadera es $25-15=10$.
:::
### Quién se fue
En un grupo de comparación, 40 de 100 alumnos llegan a la nota mínima. Con programa, 60 de 100. Si solo se analizan los que llegaron, ¿qué porcentaje de todos los alumnos queda fuera del análisis?
:::respuesta 50 0.5 %
Correcto.
:::
:::si 20
Esa es la diferencia entre los dos grupos.
:::
:::si 60
Esos son los que faltan en el grupo de comparación. Falta el otro grupo.
:::
:::pista
De 200 alumnos, llegaron 100.
:::
:::solución
$100/200=50\,\%$. Y faltan más en un grupo que en el otro, así que ya no son comparables aunque se hayan sorteado.
:::
### Qué corte no tuerce
Se quiere la relación entre experiencia y sueldo. ¿Qué filtro la deja intacta, si es una recta?
:::opciones
- Personas con menos de 10 años de experiencia :: Correcto. Se corta por la variable explicativa.
- Personas que ganan más del mínimo :: Se corta por el sueldo, que es el resultado.
- Personas que siguen en la empresa :: Seguir depende del sueldo. Es un corte por el resultado, con otro nombre.
:::
:::pista
¿Cuál de los tres filtros mira el sueldo, directa o indirectamente?
:::
:::solución
Al cortar por experiencia queda menos rango, y el margen de error crece. La pendiente es la misma.
:::

## Cuándo no vale
- **Si la pregunta es sobre los aprobados,** describirlos está bien. No se puede decir qué los llevó a aprobar.
- **La correlación sí baja al cortar por la variable explicativa,** aunque la pendiente no: hay menos variación.
- **Si se sabe el corte exacto,** hay una regresión para muestras cortadas. Supone una campana.
- **Con varias variables explicativas** el sesgo puede ir en cualquier dirección.

## En R
```r
talleres <- rep(0:2, each = 3); nota <- 4 + 2 * talleres + rep(c(-2, 0, 2), 3)
coef(lm(nota ~ talleres))[2]                                # 2
coef(lm(nota ~ talleres, subset = nota >= 6))[2]            # 1
coef(lm(nota ~ talleres, subset = talleres >= 1))[2]        # 2
```

## Para el informe
"El análisis incluye solo a quienes aprobaron. Por eso no permite medir cuánto influye el taller en aprobar, y la relación mostrada es menor que la real."

## Dónde leerlo
<a href="https://pdodds.w3.uvm.edu/files/papers/others/1992/winship1992.pdf" target="_blank" rel="noreferrer">Winship y Mare</a> explican qué cortes tuercen una regresión y cuáles no. En inglés.
