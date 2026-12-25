---
en: what works, audit and feedback
simbolos: ["n", "Δ"]
alias: [retroalimentación, auditoría y retroalimentación, mostrar resultados al personal, comentarios al personal, mejorar el desempeño del personal, audit and feedback, performance feedback]
preguntas: ["¿Sirve mostrarle al personal cómo lo está haciendo?", "¿Cómo se da un buen reporte de desempeño?"]
respuesta: "Mostrar a cada persona su resultado frente a una meta mejora un poco: unos 6 puntos en promedio y menos de 3 en el caso típico."
formula: |
  $$\text{casos ganados}=\n{1}{n}\cdot\n{2}{\Delta}$$
  1 arriba | veces que se hace al año
  2 abajo | puntos que mejora
  lee | los casos bien hechos de más son las veces que se hace, por lo que mejora la proporción.
figura: funciona-comentarios
confunde:
  - [tablero, "Un tablero reúne indicadores para quien dirige. Esto le muestra a cada persona su propio resultado, con lo que puede hacer."]
  - [trampas-meta, "**\"Si mostramos quién va último, todos mejoran.\"** Es falso que sea seguro. Con castigo o vergüenza, algunos arreglan el número y no el trabajo. La otra ficha cuenta cómo."]
---
## La idea
Supón un hospital donde el 60 % de las enfermeras se lava las manos cuando debe, y casi todas creen que lo hacen siempre. Si cada una ve su propio número cada mes, ¿cambia algo?

Esto se ha probado más que casi cualquier otra idea de gestión. Una revisión publicada en 2026 juntó **292 estudios** en salud:

| Cómo se resume | Mejora |
|:--|--:|
| Promedio | 6.2 puntos, con un rango de 4.1 a 8.2 |
| Estudio del medio | 2.7 puntos |
| La mitad central de los estudios | De 0 a 8.6 puntos |

**Los dos primeros números no se contradicen.** Unos pocos estudios con mejoras muy grandes suben el promedio. Para un caso cualquiera, lo más prudente es esperar algo cercano al del medio.

**Cuándo sirve más:**

- Hay bastante por mejorar.
- El dato es de la persona, no del hospital.
- Se compara con los mejores, no con el promedio.
- Lo presenta alguien de confianza.
- Trae un plan: qué hacer distinto esta semana.

La cuenta usa $n$, las veces que se hace la tarea, y $\Delta$, los puntos que mejora.

## Un ejemplo resuelto
Una red atiende 40 000 controles de embarazo al año. En el 55 % se mide bien la presión. Cifras inventadas, con la mejora del estudio del medio:
:::anota
$$\n{1}{40\,000}\cdot\n{2}{0.027}=1080$$
1 arriba | controles al año
2 abajo | 2.7 puntos
:::
Son 1080 controles bien hechos de más. Con el promedio de los estudios serían 2480.

El reporte mensual cuesta 21 600 soles al año: **20 soles por control ganado** en el caso prudente. Barato, y la presión seguirá mal tomada en el 42 %. Para eso hace falta otra cosa, como comprar tensiómetros.

## Problemas
### Casos de más
Un programa atiende 12 000 casos al año. Un reporte al personal mejora el registro en 5 puntos. ¿Cuántos casos más quedan bien registrados?
:::respuesta 600
Correcto.
:::
:::si 60000
Multiplicaste por 5. Cinco puntos son 0.05.
:::
:::pista
5 de cada 100.
:::
:::solución
$12\,000\cdot0.05=600$.
:::
### Promedio y estudio del medio
Cinco estudios mejoraron 0, 1, 3, 4 y 22 puntos. ¿Cuántos puntos por encima del estudio del medio está el promedio?
:::respuesta 3
Correcto: promedio 6 y estudio del medio 3.
:::
:::si 6
Ese es el promedio. Falta restar el del medio.
:::
:::si 5
El del medio es el tercero en orden, 3. No es 1.
:::
:::pista
Suma los cinco y divide. Después busca el tercero.
:::
:::solución
$30/5=6$ y el del medio es 3. La diferencia es 3.
:::
### Qué reporte enviar
¿Cuál tiene más posibilidades de cambiar algo?
:::opciones
- "De sus 40 controles, registró completos 22. El mejor cuarto del equipo registra 35. Esta semana pruebe llenar la ficha antes de despedir a la paciente" :: Correcto. Es suyo, tiene con qué compararse y dice qué hacer.
- "El hospital registra completo el 61 %" :: Nadie sabe si es por él.
- "Usted está en el puesto 18 de 20" :: Dice que va mal y no qué hacer. Puede ofender.
:::
:::pista
¿Qué haría distinto mañana quien lo recibe?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Casi todo viene de salud.** En una municipalidad o una escuela puede ser distinto.
- **Si la causa está fuera de la persona,** el reporte solo molesta. Sin jabón no hay lavado de manos.
- **Si ya se hace bien,** queda poco por subir.

## Para el informe
:::anota
"Un reporte mensual a cada trabajador {1:suele mejorar entre 3 y 6 puntos}, según 292 estudios en salud. {2:Aquí serían entre 1000 y 2500 controles más al año}. {3:No resuelve la falta de equipos}."
1 arriba | poco, y bien comprobado
2 abajo | en casos
3 abajo | lo que hay que resolver aparte
:::

## Dónde leerlo
- Cochrane, 2026, <a href="https://www.cochrane.org/evidence/CD000259_audit-and-feedback-effects-professional-practice" target="_blank" rel="noreferrer">revisión sobre auditoría y retroalimentación</a>, en inglés. Se leyó el resumen.
