---
en: district population projection
simbolos: ["q_d"]
alias: [proyección distrital, población de un distrito, población proyectada, denominador de una tasa, proyecciones de población, population projection]
preguntas: ["¿De dónde saco la población de un distrito este año?", "¿Por qué la cobertura de vacunas pasa de 100 %?"]
respuesta: "Es la población que se calcula para un distrito entre dos censos. Se proyecta qué parte tiene de su provincia y se multiplica por el total."
formula: |
  $$\hat P_d=\n{1}{\hat q_d}\cdot\n{2}{P_{\text{prov}}}$$
  1 arriba | parte de la provincia que vive en el distrito, según su tendencia
  2 abajo | población proyectada de la provincia
  lee | la parte del distrito, multiplicada por la gente de la provincia.
figura: poblacion-distrito
confunde:
  - [crecimiento, "**\"La población del distrito para este año es un dato.\"** Es falso: es un cálculo que supone que sigue la tendencia. La otra ficha mide cuánto creció un lugar. Aquí se reparte el total de la provincia entre sus distritos."]
---
## La idea
Casi toda tasa de un distrito divide entre su población: niños vacunados, robos, camas, basura por persona. La población se cuenta en un censo, cada diez años. En los años del medio se calcula.

**Cómo lo hace el INEI:**
1. Proyecta el país y los departamentos con nacimientos, muertes y migración.
1. Mira qué parte de su provincia tenía cada distrito en los dos últimos censos.
1. Sigue esa tendencia con una curva que no puede bajar de 0 ni pasar de 1.
1. Ajusta las partes para que sumen 1 y multiplica por el total de la provincia.

**El propio INEI avisa que a ese nivel los números son poco confiables.** Una mina que cierra, una invasión de terrenos o una universidad nueva cambian un distrito en dos años, y la curva no lo sabe.

**El síntoma es una tasa rara.** Si la cobertura de vacunas de un distrito sale 130 %, casi siempre falla el divisor. O viven más niños de los proyectados, o se vacuna a niños de otros lados.

## Un ejemplo resuelto
Son datos inventados. Un distrito tenía el 10 % de su provincia en 2007 y el 14 % en 2017. Con la curva, en 2020 le tocaría el 15.4 %. La provincia tiene 200 000 habitantes en 2020.
:::anota
$$\n{1}{0.154}\cdot\n{2}{200\,000}=30\,800$$
1 arriba | la tendencia, tres años más
2 abajo | proyección de la provincia
:::
**Si en 2018 se abrió una urbanización grande, el número queda corto.** Y todas las tasas del distrito salen infladas.

## Problemas
### Ajuste de las partes
Las partes proyectadas de tres distritos son 0.12, 0.30 y 0.66: suman 1.08. La provincia tiene 90 000 habitantes. Después de ajustar para que sumen 1, ¿cuánta gente le toca al primero?
:::respuesta 10000
Correcto.
:::
:::si 10800
Falta ajustar: las tres partes suman más de 1.
:::
:::si 11664
Multiplicaste por 1.08. Hay que dividir.
:::
:::pista
$0.12/1.08=0.111$.
:::
:::solución
$$\frac{0.12}{1.08}\cdot90\,000=10\,000$$
:::
### Cobertura con otro divisor
En un distrito se vacunó a 950 niños menores de un año. La proyección dice que hay 1000. Un registro casa por casa encuentra 1250. ¿Cuál es la cobertura con el registro?
:::respuesta 76
Correcto.
:::
:::si 95
Esa es la cobertura con la proyección.
:::
:::si 132
Dividiste al revés.
:::
:::pista
950 de 1250.
:::
:::solución
$$\frac{950}{1250}=76\,\%$$
Con la proyección parecía que faltaban 50 niños. Faltan 300.
:::
### Distrito con una mina nueva
Un distrito pasó de 5000 a 12 000 habitantes en tres años por una mina. Se piden los robos por mil habitantes. ¿Qué se hace?
:::opciones
- Buscar otro dato de población y decir cuál se usó :: Correcto. Puede ser el padrón electoral, conexiones de luz o un conteo propio.
- Usar la proyección, porque es la oficial :: Diría que hay más del doble de robos por persona de los que hay.
- Dar solo el número de robos :: Tampoco se podría comparar con otros distritos.
:::
:::pista
¿Qué sabe la proyección de la mina?
:::
:::solución
La primera. Si se puede, se muestran las dos tasas.
:::

## Cuándo no vale
- **El distrito es muy chico.** Con 300 habitantes, diez familias que se van cambian todo: [[distritos-chicos|tasas en distritos chicos]].
- **Se creó hace poco.** No tiene dos censos. El INEI lo rehace con los centros poblados que lo forman.
- **El censo de base dejó gente fuera.** En 2017 faltó el 5.9 % del país, y no en todos lados igual.
- **Para años pasados** también cambia: cuando sale un censo nuevo se corrige toda la serie. No se mezclan dos versiones.

## En R
```r
q <- c(.10, .14); t <- c(2007, 2017)
b <- diff(qlogis(q)) / diff(t)
q20 <- plogis(qlogis(.14) + 3 * b); round(q20, 3)              # 0.154
round(q20, 3) * 200000                                         # 30800
round(.12 / 1.08 * 90000); 100 * 950 / 1250                    # 10000 76
```

## Para el informe
:::anota
"La tasa usa {1:la población proyectada por el INEI para 2020}. {2:A nivel de distrito, esa proyección es una aproximación}. {3:En los tres distritos que más crecieron se usó además el padrón de salud}."
1 arriba | el divisor y su fuente
2 abajo | el límite
3 abajo | la comprobación
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1715/libro.pdf" target="_blank" rel="noreferrer">INEI, proyecciones por distrito, 2018 a 2020</a>, abierto. El método, paso a paso, y sus advertencias.
