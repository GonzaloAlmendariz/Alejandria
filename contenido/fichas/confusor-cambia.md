---
en: treatment-confounder feedback
simbolos: []
alias: [confusión que cambia en el tiempo, time-varying confounding, treatment-confounder feedback, g-métodos, g-methods, modelo estructural marginal, programa en varias etapas]
preguntas: ["El programa se decide mes a mes según cómo le va a la persona. ¿Qué controlo?", "¿Por qué fallan las dos regresiones?"]
respuesta: "Si el programa cambia una situación y esa situación decide si se sigue, controlarla borra efecto y no controlarla deja sesgo. Se calcula etapa por etapa."
confunde:
  - [malos, "Allí la variable solo es consecuencia. Aquí es consecuencia del primer paso y causa del segundo."]
  - [panel, "Los efectos fijos quitan lo que no cambia de una persona. Aquí el problema es algo que sí cambia, y por el programa."]
---
## La idea
Un colegio ofrece tutoría en el primer bimestre. A quienes les va mal, se la ofrece también en el segundo. Al final se mira quién aprueba.

La nota del primer bimestre tiene **dos papeles a la vez:**
:::anota
$$\text{tutoría 1}\to\n{1}{\text{nota 1}}\to\text{tutoría 2}\qquad\n{2}{\text{nota 1}}\to\text{aprobar}$$
1 abajo | parte del efecto de la primera
2 abajo | causa común para la segunda
:::

- Si se controla, se borra lo que la primera tutoría logró a través de la nota.
- Si no se controla, la segunda tutoría parece mala, porque la reciben quienes van mal.

**Ninguna regresión única lo resuelve.** La cuenta se hace por etapas: qué notas habría con cada decisión inicial, y qué pasaría después en cada caso.

## Un ejemplo resuelto
Datos inventados. Con tutoría en el primer bimestre le va bien a 70 %. Sin ella, a 40 %.

| Le fue en el primer bimestre | Aprueba sin tutoría 2 | Aprueba con tutoría 2 |
|:--|--:|--:|
| Bien | 80 % | 90 % |
| Mal | 40 % | 50 % |

**Todos con tutoría siempre:**
:::anota
$$\n{1}{0.7}\cdot90+\n{2}{0.3}\cdot50=78\,\%$$
1 abajo | les iría bien
2 abajo | les iría mal
:::
**Nadie nunca:** $0.4\cdot80+0.6\cdot40=56\,\%$. El efecto es de 22 puntos.

| Comparación | Efecto |
|:--|--:|
| Etapa por etapa | 22 |
| Dentro de cada nota | 10 |
| Quienes tuvieron las dos contra quienes no tuvieron ninguna | 1 |

La última sale de que la tutoría 2 la recibe 80 % de los que van mal y 30 % de los que van bien. El grupo con dos tutorías está lleno de alumnos a los que les fue mal.

## Problemas
### Todos en las dos etapas
Con ayuda al inicio, a 60 % le va bien. Después, con ayuda, cumple 90 % de ellos y 50 % de los demás. ¿Qué parte cumpliría si todos tuvieran ayuda siempre?
:::respuesta 74 0.001 %
Correcto.
:::
:::si 70
Es el promedio simple. No son mitad y mitad.
:::
:::pista
$0.6\cdot90+0.4\cdot50$.
:::
:::solución
$54+20=74$.
:::
### Efecto que se borra
El efecto total es de 22 puntos. Al controlar la situación intermedia queda en 10. ¿Qué porcentaje del efecto se borró?
:::respuesta 54.5 0.1 %
Correcto.
:::
:::si 45.5
Es la parte que quedó.
:::
:::pista
$12/22$.
:::
:::solución
$12/22=0.545$.
:::
### Visitas según el avance
Un programa visita más a los hogares que van peor. Al final, los más visitados están peor. ¿Qué se concluye?
:::opciones
- No se puede leer así: ir mal fue la razón de las visitas :: Correcto. Hay que calcular por etapas o sortear las visitas.
- Las visitas dañan :: Se visita a quien está mal, como un médico.
- Hay que controlar la situación final :: Es el resultado mismo.
:::
:::pista
¿Qué vino primero, las visitas o el mal avance?
:::
:::solución
Hace falta saber cómo estaba cada hogar antes de cada visita. Sin ese registro no hay cuenta posible.
:::

## Cuándo no vale
- **La primera decisión se tomó con algo que no se midió.** El método supone que en cada etapa se conoce lo que influyó.
- **Todos los que van mal reciben ayuda.** No queda con quién comparar.
- **El programa se decide una sola vez, al inicio.** Basta con lo medido antes: [[puerta-trasera]].

## En R
```r
bien <- c(sin = 0.4, con = 0.7)
sin2 <- c(80, 40); con2 <- c(90, 50)                          # si le fue bien, si le fue mal
siempre <- sum(c(0.7, 0.3) * con2); nunca <- sum(c(0.4, 0.6) * sin2)
c(siempre, nunca, siempre - nunca)                            # 78, 56 y 22
a <- c(0.7 * 0.3, 0.3 * 0.8); b <- c(0.4 * 0.7, 0.6 * 0.2)    # quiénes tuvieron las dos y ninguna
round(c(sum(a * con2) / sum(a), sum(b * sin2) / sum(b)), 1)   # 68.7 y 68
```

## Para el informe
"La tutoría del segundo bimestre se asignó según la nota del primero. Por eso el efecto se calculó por etapas (fórmula g). Recibirla siempre, en lugar de nunca, sube la aprobación en 22 puntos."

## Dónde leerlo
Los capítulos 19 a 21 de <a href="https://miguelhernan.org/whatifbook" target="_blank" rel="noreferrer">Causal Inference: What If</a> tratan programas que se deciden varias veces. Una <a href="https://ucdavis.github.io/win/pr-preview/pr-69/chapters/20-treatment-confounder-feedback.html" target="_blank" rel="noreferrer">guía de la Universidad de California en Davis</a> resume el capítulo 20. En inglés.
