---
en: altitude-adjusted haemoglobin
simbolos: [Hb]
alias: [anemia, hemoglobina, ajuste por altitud, anemia en la sierra, anemia infantil, hemoglobina en altura, NTS 213, anaemia, haemoglobin]
preguntas: ["¿Por qué bajó tanto la anemia en Puno?", "¿Cómo se ajusta la hemoglobina por la altura?"]
respuesta: "En la altura la sangre lleva más hemoglobina. Para comparar con la costa se resta una cantidad según los metros. En 2024 esa cantidad y el límite cambiaron."
formula: |
  $$\text{ajuste}=\n{1}{0.564\,h}+\n{2}{0.03\,h^2}$$
  1 abajo | h, altura en kilómetros
  2 arriba | más alto, cada kilómetro pesa más
  lee | los gramos por decilitro que se restan a la hemoglobina medida, desde los 500 metros.
figura: anemia-altitud
confunde:
  - [cambio-pregunta, "**\"La anemia de Puno bajó de 74 a 47 %.\"** Es falso: son los mismos niños, contados con dos reglas. La otra ficha une una serie cuando cambia la pregunta. Aquí se puede recalcular todo, porque la medida de la sangre no cambió."]
---
## La idea
A 4000 metros hay menos oxígeno, y el cuerpo responde con más hemoglobina. Un niño de Juliaca y uno de Ica pueden estar igual de sanos con números distintos. **Por eso se resta un ajuste antes de comparar con el límite.**

**En 2024 cambiaron dos cosas a la vez,** en la guía de la OMS y en la norma peruana:

| | Antes | Desde 2024 |
|:--|:--|:--|
| Límite, de 6 a 23 meses | 11 | 10.5 |
| Límite, de 24 a 59 meses | 11 | 11 |
| Ajuste | Desde 1000 metros | Desde 500 metros |
| A 4000 metros se resta | 3.4 | 2.7 |
| A 2000 metros se resta | 0.7 | 1.2 |

Las cifras están en gramos por decilitro. **Arriba se resta menos y sale menos anemia. En las alturas medias se resta más.**

**El efecto en la ENDES.** Con los mismos niños de 6 a 35 meses, de 2009 a 2023:

| | Regla anterior | Regla nueva |
|:--|--:|--:|
| Perú, 2023 | 43.1 % | 37.7 % |
| Puno, todos los años | 73.8 % | 47.2 % |
| Cusco, todos los años | 56.6 % | 43.6 % |
| Amazonas, todos los años | 46.1 % | 48.9 % |

**Antes de comparar dos cifras de anemia, se mira con qué regla se hizo cada una.**

## Un ejemplo resuelto
Son datos inventados. Una niña de 14 meses vive a 4000 metros. Su hemoglobina medida es 13.5.
:::anota
$$\text{ajuste}=\n{1}{0.564\cdot4}+\n{2}{0.03\cdot16}=2.74$$
1 abajo | 2.26
2 arriba | 0.48
:::
$13.5-2.74=10.8$. **El límite a su edad es 10.5: no tiene anemia.** Con la regla anterior se restaba 3.4, quedaba en 10.1 y el límite era 11. Tenía anemia.

La norma trae además una tabla por tramos de 500 metros. La cuenta y la tabla dan números muy parecidos, no idénticos: el informe dice cuál se usó.

## Problemas
### Ajuste a tres mil metros
Usa $0.564\,h+0.03\,h^2$ con $h$ en kilómetros. ¿Cuánto se resta a 3000 metros?
:::respuesta 1.96 0.01
Correcto.
:::
:::si 1.69
Falta la parte del cuadrado.
:::
:::si 1.78
Multiplicaste 0.03 por 3. Va por el cuadrado de 3.
:::
:::pista
$h=3$ y $h^2=9$.
:::
:::solución
$$1.692+0.27=1.96$$
:::
### Hemoglobina ajustada
Un niño de 20 meses vive a 2000 metros, donde se resta 1.25. Su hemoglobina medida es 11.4. ¿Cuál es la ajustada?
:::respuesta 10.15 0.01
Correcto. El límite a su edad es 10.5: tiene anemia.
:::
:::si 12.65
Sumaste. En la altura hay hemoglobina de más, y se resta.
:::
:::si 11.4
Esa es la medida, sin ajustar.
:::
:::pista
$11.4-1.25$.
:::
:::solución
$$11.4-1.25=10.15$$
:::
### Meta de un programa
Un programa de Huancavelica informa que la anemia bajó 15 puntos entre 2022 y 2025. La cifra de 2022 usó la regla anterior y la de 2025, la nueva. ¿Qué se hace?
:::opciones
- Recalcular 2022 con la regla nueva y comparar :: Correcto. La base guarda la hemoglobina medida y la altura.
- Aceptar la baja: las dos cifras son oficiales :: En Huancavelica, solo cambiar la regla baja la cifra casi 18 puntos.
- Descartar las dos y empezar otra vez :: No hace falta. El dato de la sangre sigue sirviendo.
:::
:::pista
¿Qué parte de la baja traería el cambio de regla sin que nada mejore?
:::
:::solución
La primera. De 2009 a 2023 la cifra de esa región pasa de 58.8 a 41.1 % solo por la regla.
:::

## Cuándo no vale
- **Para diagnosticar.** Una gota del dedo sirve para una encuesta. El caso se confirma en el establecimiento.
- **Quien llegó hace poco a la altura.** Un manual peruano pide más de cuatro meses viviendo ahí.
- **Anemia y falta de hierro no son lo mismo.** También la causan infecciones y otras enfermedades. Para el hierro se mide otra cosa.
- **Se perdió la hemoglobina medida.** Si la base solo guarda "con anemia" o "sin anemia", no se puede pasar a la regla nueva.

## En R
```r
nuevo <- function(h) (5.6384 * h + 0.3 * h^2) / 10
antes <- function(h) { p <- 3.3 * h; -0.032 * p + 0.022 * p^2 }
round(rbind(nuevo = nuevo(2:4), antes = antes(2:4)), 2)       # 1.25 1.96 2.74, 0.75 1.84 3.41
round(13.5 - c(nuevo(4), antes(4)), 1)                        # 10.8 10.1
```

## Para el informe
:::anota
"Tiene anemia el 38 % de los niños de 6 a 35 meses. {1:Se ajustó por altitud y se usaron los límites de la norma de 2024}. {2:La cifra de 2022 se recalculó con la misma regla}."
1 abajo | cuál regla
2 abajo | para poder comparar
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12377884/" target="_blank" rel="noreferrer">Efecto de la regla nueva en el Perú</a>, abierto. Cada región y cada año de 2009 a 2023, con las dos reglas.
- <a href="https://proyectos.inei.gob.pe/iinei/srienaho/Descarga/DocumentosMetodologicos/2024-5/FichaTecnica.pdf" target="_blank" rel="noreferrer">INEI, ficha técnica de la ENDES 2024</a>, abierta. Las dos fórmulas y los límites por edad.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11300700" target="_blank" rel="noreferrer">Sobre la guía de la OMS y la norma peruana</a>, abierto. De dónde salía el ajuste anterior.
