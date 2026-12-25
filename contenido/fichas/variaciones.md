---
en: monthly, annual and cumulative change; annualised rate; base effect
simbolos: []
alias: [variación mensual, variación anual, inflación acumulada, variación acumulada, tasa anualizada, efecto base, variación interanual, year on year]
preguntas: ["¿Cuál es la diferencia entre inflación anual y acumulada?", "¿Por qué dos noticias dan cifras distintas del mismo mes?"]
respuesta: "Todas comparan dos fechas y cambia con cuál se compara: el mes pasado, el último diciembre o el mismo mes del año pasado."
formula: |
  $$\text{variación}=\frac{\n{1}{I_t}}{\n{2}{I_{\text{antes}}}}-1$$
  1 arriba | el valor de ahora
  2 abajo | la fecha con la que se compara
  lee | la variación es el valor de ahora entre el de antes, menos uno.
figura: variaciones
confunde:
  - [log, "**\"Un alza de 20 % compensa una baja de 20 %.\"** Es falso: 100 baja a 80 y 80 sube a 96. Los logaritmos sí se compensan."]
---
## La idea
Con el mismo índice salen cuatro números, y los cuatro son correctos:

| Nombre | Se compara con | Para qué sirve |
|:--|:--|:--|
| Mensual | el mes anterior | ver lo más reciente |
| Acumulada | el último diciembre | saber cuánto va en el año |
| Anual | el mismo mes del año pasado | quitar la estación del año |
| Promedio anual | el promedio de los doce meses del año pasado | comparar años completos |

**Las variaciones no se suman, se multiplican.** Tres meses de 2 % son $1.02^3=1.0612$: 6.12 %.

**Anualizar** es preguntar cuánto sería un año entero al ritmo de este mes: $1.02^{12}=1.268$, 26.8 %. Sirve para comparar plazos distintos. Con un mes raro da una cifra que asusta y no predice nada.

**El efecto base.** La variación anual también cambia por lo que pasó hace un año. Si los precios saltaron en marzo del año pasado, este marzo ese salto deja de contarse y la cifra baja, aunque los precios sigan igual.

## Un ejemplo resuelto
Índice inventado:

| Mar. 2024 | Dic. 2024 | Ene. 2025 | Feb. 2025 | Mar. 2025 |
|--:|--:|--:|--:|--:|
| 96 | 100 | 101 | 100.5 | 102 |

En marzo de 2025:
- **Mensual:** $102/100.5=1.0149$, 1.49 %.
- **Acumulada:** $102/100=1.02$, 2 %.
- **Anual:** $102/96=1.0625$, 6.25 %.
- **Mensual anualizada:** $1.0149^{12}=1.195$, 19.5 %.

Un titular podría decir "suben 1.5 %" y otro "suben 6 %". Hablan del mismo mes. Falta que digan con qué comparan.

## Problemas
### Alza de tres meses
Los precios suben 2 % cada mes durante tres meses. ¿Cuánto suben en total?
:::respuesta 6.12 % 0.01
Correcto.
:::
:::si 6
Sumaste. El segundo mes sube sobre un precio que ya había subido.
:::
:::pista
$1.02\cdot1.02\cdot1.02$.
:::
:::solución
$1.02^3=1.0612$.
:::
### Baja y alza iguales
Las ventas bajan 20 % un año y suben 20 % el siguiente. ¿En qué porcentaje cambian en los dos años? Escribe el signo.
:::respuesta -4 %
Correcto.
:::
:::si 0
El 20 % que sube se calcula sobre un número menor.
:::
:::pista
Empieza con 100.
:::
:::solución
$0.8\cdot1.2=0.96$. Para volver a 100 haría falta un alza de 25 %.
:::
### Baja de la inflación
La inflación anual pasó de 8 a 5 %. ¿Qué hicieron los precios?
:::opciones
- Siguieron subiendo, más despacio :: Correcto. Con 5 % al año, lo que costaba 100 cuesta 105.
- Bajaron 3 % :: Bajó la velocidad, no el precio. Para que bajen los precios, la inflación tiene que ser negativa.
- Volvieron al nivel del año pasado :: Están 5 % por encima.
:::
:::pista
¿Qué dice una inflación de 5 %?
:::
:::solución
Es una confusión muy común en las encuestas de opinión. Un cuestionario debe preguntar por los precios o por la velocidad, no por "la inflación".
:::

## Cuándo no vale
- **Para una cifra que ya es un porcentaje.** Si la pobreza pasa de 20 a 25 %, se dice "subió 5 puntos". "Subió 25 %" también es cierto y casi siempre confunde.
- **Con bases muy chicas.** De 2 casos a 6 es un alza de 200 %. Se dan los números.
- **Si el año anterior fue anormal,** como 2020, la variación anual habla más de ese año que de este. Se compara también con uno normal.
- **En una encuesta,** la variación tiene su propio margen: [[rondas|cambio entre dos rondas]].
- **El crecimiento de un año depende de cómo terminó el anterior.** Cuánto se hereda está en [[arrastre]].

## En R
```r
i <- c(mar24 = 96, dic = 100, ene = 101, feb = 100.5, mar = 102)
m <- unname(i["mar"] / i["feb"])
round(100 * (c(mensual = m, acumulada = 1.02, anual = 102 / 96, anualizada = m^12) - 1), 2)
# 1.49 2.00 6.25 19.46
```

## Para el informe
"En marzo los precios subieron 1.5 % respecto de febrero y 6.3 % respecto de marzo del año pasado." La fecha de comparación va siempre en la frase.

## Dónde leerlo
<a href="https://www.inei.gob.pe/media/MenuRecursivo/metodologias/metodologia_ipcnac_dic_2021.pdf" target="_blank" rel="noreferrer">Metodología del índice de precios a nivel nacional</a>, del INEI: de qué ciudades y productos sale el índice con que se calculan estas variaciones en el Perú.
