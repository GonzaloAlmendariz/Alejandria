---
en: conjoint experiment, average marginal component effect
simbolos: [AMCE]
alias: [análisis conjunto, conjoint, experimento conjunto, experimento de elección, elección discreta, perfiles, atributos, AMCE, preferencias declaradas, viñetas, disposición a pagar]
preguntas: ["¿Qué característica del servicio pesa más?", "¿Cómo mido preferencias sin preguntar qué es importante?"]
respuesta: "La persona elige entre dos opciones con características sorteadas. Al comparar cuántas veces se elige cada característica se ve cuánto pesa."
formula: |
  $$\n{1}{\widehat{\text{AMCE}}}=\n{2}{\bar y_{\text{con}}}-\n{3}{\bar y_{\text{sin}}}$$
  1 abajo | cuánto cambia la elección esa característica
  2 arriba | de los perfiles que la tienen, qué parte se eligió
  3 abajo | de los que no la tienen
  lee | la parte elegida con la característica menos la parte elegida sin ella.
figura: conjunto
confunde:
  - [sorteo, "**\"Si el efecto es positivo, la mayoría prefiere esa característica.\"** Es falso. Puede haber pocas personas que la valoran mucho y muchas que casi no la miran. El sorteo de un programa asigna personas. Aquí se sortean las características de cada opción que ve la misma persona."]
---
## La idea
Si preguntas "¿qué es importante en una posta?", todo es muy importante. En la vida real hay que ceder una cosa por otra.

En un **experimento conjunto** (*conjoint*) muestras dos postas inventadas y pides elegir una:

| | Posta 1 | Posta 2 |
|:--|:--|:--|
| Distancia | 10 minutos | 30 minutos |
| Espera | 2 horas | 30 minutos |
| Medicinas | A veces hay | Siempre hay |
| Trato | Amable | Cortante |

Cada característica (**atributo**) se sortea por separado. Cada persona hace varias elecciones.

**Por qué funciona.** Como la distancia se sorteó aparte, las postas a 10 minutos y las postas a 30 tienen, en promedio, la misma espera, las mismas medicinas y el mismo trato. Cualquier diferencia en cuánto se eligen se debe a la distancia. Esa diferencia es el **efecto marginal promedio del componente** (*average marginal component effect*, AMCE).

Es una [[sorteo|asignación por sorteo]], hecha muchas veces a la vez.

## Un ejemplo resuelto
Seiscientas personas hacen 5 elecciones entre 2 postas: $600\cdot5\cdot2=6000$ perfiles. La mitad salió a 10 minutos y la mitad a 30.

:::anota
$$\n{1}{\frac{1770}{3000}}-\n{2}{\frac{1230}{3000}}=0.59-0.41=\n{3}{0.18}$$
1 arriba | a 10 minutos, cuántas veces se eligió
2 abajo | a 30 minutos
3 arriba | 18 puntos por la cercanía
:::

Los demás atributos dieron: medicinas siempre, +26 puntos. Espera de 30 minutos en lugar de 2 horas, +21. Trato amable, +12.

**Conclusión:** asegurar medicinas pesa más que acercar la posta. En una pregunta directa, los cuatro atributos habrían salido "muy importantes".

## Problemas
### Efecto de un atributo
En 4000 perfiles, la mitad con atención los domingos. De esos se eligió 1120 y de los otros, 880. ¿Cuál es el efecto, en puntos?
:::respuesta 12 puntos
Correcto.
:::
:::si 6
Dividiste entre los 4000. Cada grupo tiene 2000 perfiles.
:::
:::si 56
Esa es la parte elegida con atención los domingos. Falta restar la de los otros.
:::
:::pista
Calcula la parte elegida en cada mitad.
:::
:::solución
$$\frac{1120}{2000}-\frac{880}{2000}=0.56-0.44=0.12$$
:::
### Error estándar
Un estudio tiene 500 personas y 6 elecciones cada una. ¿Cómo se calcula el error del efecto?
:::opciones
- Con errores agrupados por persona :: Correcto. Las elecciones de una misma persona se parecen, y los dos perfiles de una elección dependen uno del otro.
- Como si fueran 6000 perfiles independientes :: Elegir uno es rechazar el otro, y la misma persona contesta seis veces.
- Con los 500 casos, sin usar las 6 elecciones :: Cada elección aporta información. Se usan todas y se cuenta la dependencia.
:::
:::pista
¿Quién contestó las seis elecciones?
:::
:::solución
La primera.
:::
### Lectura del efecto
El efecto de "consulta gratis" es +15 puntos. ¿Qué significa?
:::opciones
- Que una posta gratis se elige 15 puntos más que una igual que cobra, en promedio sobre las demás características :: Correcto. Es el promedio sobre todas las combinaciones sorteadas.
- Que 15 % más de la gente prefiere que sea gratis :: No cuenta personas. Junta a cuántos les importa y cuánto les importa.
- Que la asistencia subiría 15 % si fuera gratis :: Es una elección en papel, sin viaje ni espera. La conducta real se mide de otro modo.
:::
:::pista
¿Qué se está promediando?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Depende de con qué se combinó.** Con otras opciones en los demás atributos, el efecto puede ser otro. Conviene que las combinaciones se parezcan a las reales.
- **Las combinaciones imposibles** (posta sin personal y trato amable) se excluyen del sorteo, y el análisis tiene que contarlo.
- **Con muchos atributos,** la gente mira solo dos o tres. Entre cinco y siete es lo usual.
- **Se supone que el orden no influye:** ni qué perfil va a la izquierda ni qué número de elección es. Las dos cosas se sortean y se pueden revisar.

## En R
```r
# una fila por perfil: elegido (0 o 1), atributos y persona
library(survey)
d <- svydesign(ids = ~persona, weights = ~1, data = perfiles)
m <- svyglm(elegido ~ distancia + espera + medicinas + trato, design = d)
summary(m)          # cada coeficiente es un efecto, en proporción
```

## Para el informe
:::anota
"Cada persona eligió cinco veces entre dos postas con {1:características asignadas por sorteo}. Tener siempre medicinas aumentó la elección en {2:26 puntos}, frente a 18 de estar a diez minutos."
1 arriba | por eso el efecto es de esa característica
2 abajo | se comparan en la misma unidad
:::

## Dónde leerlo
- El método es de <a href="https://dspace.mit.edu/handle/1721.1/84064" target="_blank" rel="noreferrer">Hainmueller, Hopkins y Yamamoto (2014)</a>. De ese artículo solo se leyó el resumen.
- <a href="https://www.cambridge.org/core/product/0B7D820F9775C9B19D800BF9B088C358/core-reader" target="_blank" rel="noreferrer">Bansak y otros (2023)</a> explican qué dice y qué no dice el efecto promedio, con el ejemplo de las elecciones. Los dos están en inglés.
