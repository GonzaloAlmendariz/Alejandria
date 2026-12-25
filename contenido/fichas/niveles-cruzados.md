---
en: crossed random effects, cross-classified models
simbolos: []
alias: [efectos cruzados, crossed random effects, clasificación cruzada, cross-classified, barrio y escuela, participantes y estímulos]
preguntas: ["Los alumnos van a escuelas y viven en barrios que no coinciden. ¿Cuál uso?", "¿Puedo separar al encuestador del distrito?"]
respuesta: "Se usan los dos a la vez, como grupos que se cruzan. Se pueden separar solo si cada barrio envía alumnos a varias escuelas."
confunde:
  - [nivel-omitido, "Allí un grupo está dentro de otro. Aquí ninguno contiene al otro."]
  - [reparto-encuestadores, "Es la forma de organizar el campo para que este análisis sea posible."]
---
## La idea
Un alumno estudia en una escuela y vive en un barrio. En la escuela hay chicos de varios barrios, y los del barrio van a varias escuelas. **Ninguno está dentro del otro:**
:::anota
$$y=\mu+\n{1}{e}+\n{2}{b}+\n{3}{\varepsilon}$$
1 arriba | su escuela
2 abajo | su barrio
3 arriba | lo propio
:::
Si se deja fuera el barrio, parte de su efecto aparece como si fuera de la escuela.

**Lo que hace posible separarlos es el cruce.** Si todos los del barrio Norte van a la escuela 1 y nadie más va allí, barrio y escuela son la misma cosa en los datos. Ningún modelo los distingue.

Otros cruces comunes: encuestador y distrito, evaluador y expediente, persona y pregunta, región y año.

## Un ejemplo resuelto
Las varianzas de un estudio inventado son 6 entre escuelas, 3 entre barrios y 51 de lo propio. En total, 60.

| Dos alumnos que comparten | Correlación |
|:--|--:|
| La escuela, no el barrio | $6/60=0.10$ |
| El barrio, no la escuela | $3/60=0.05$ |
| Los dos | $9/60=0.15$ |

La escuela pesa el doble que el barrio. Con un modelo que solo tuviera la escuela no se sabría cuánto de su parte viene del lugar donde viven sus alumnos.

**Antes de ajustar, se cruza una tabla** de escuelas por barrios. Si casi todas las casillas fuera de una diagonal están vacías, los dos efectos no se van a poder separar.

## Problemas
### Mismo barrio, distinta escuela
La varianza entre escuelas es 8, entre barrios 4 y de lo propio 68. ¿Qué correlación hay entre dos vecinos de distinta escuela?
:::respuesta 0.05 0.0005
Correcto.
:::
:::si 0.15
Es la de dos alumnos que comparten escuela y barrio.
:::
:::si 0.1
Es la de dos compañeros de escuela de distinto barrio.
:::
:::pista
Solo comparten el barrio.
:::
:::solución
$4/80=0.05$.
:::
### Diferencia por evaluador
Varios evaluadores califican varios expedientes, cruzados. La varianza entre evaluadores es 9, entre expedientes 25 y el resto 16. ¿Qué porcentaje de la variación se debe a quién evaluó?
:::respuesta 18 0.01 %
Correcto. Es mucho: el puntaje depende de quién tocó.
:::
:::si 36
Dividiste entre 25. El total incluye las tres partes.
:::
:::pista
$9/50$.
:::
:::solución
$9/(9+25+16)=0.18$.
:::
### Encuestadores fijos por distrito
Cada distrito tuvo un solo encuestador y nadie trabajó en dos. En un distrito, la satisfacción sale muy alta. ¿Se puede saber si fue el encuestador?
:::opciones
- No, encuestador y distrito son lo mismo en estos datos :: Correcto. Haría falta que alguno trabajara en dos distritos.
- Sí, con un modelo de efectos cruzados :: El modelo necesita cruces, y no hay ninguno.
- Sí, si la muestra del distrito es grande :: Más entrevistas del mismo encuestador no ayudan.
:::
:::pista
¿Hay algún distrito con dos encuestadores?
:::
:::solución
Se arregla antes del campo, al asignar rutas. Después solo queda revisar audios o volver a entrevistar a algunos.
:::

## Cuándo no vale
- **Casi no hay cruces.** El programa da resultados, pero las dos varianzas dependen de unos pocos casos.
- **La persona cambió de grupo.** Si el alumno pasó por dos escuelas, se reparte su pertenencia entre ambas con un modelo de membresía múltiple.
- **Uno de los dos tiene pocas unidades.** Con cuatro años, el año entra como categoría.

## En R
```r
v <- c(escuela = 6, barrio = 3, propio = 51)
c(v["escuela"], v["barrio"], v["escuela"] + v["barrio"]) / sum(v)   # 0.10, 0.05 y 0.15
9 / (9 + 25 + 16)                                                   # 0.18
# lme4::lmer(nota ~ 1 + (1 | escuela) + (1 | barrio)) ajusta el modelo cruzado
```

## Para el informe
"El 10 % de la variación se asocia con la escuela y el 5 %, con el barrio. Los dos se estimaron juntos, porque los alumnos de un barrio van a varias escuelas."

## Dónde leerlo
El capítulo de extensiones de <a href="https://m-clark.github.io/mixed-models-with-R/extensions.html" target="_blank" rel="noreferrer">Mixed Models with R</a> separa la escuela primaria de la secundaria de un mismo alumno. En inglés.
