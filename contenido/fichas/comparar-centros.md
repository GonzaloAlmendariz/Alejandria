---
en: benchmarking, efficiency frontier, data envelopment analysis
simbolos: []
alias: [comparación entre centros, eficiencia de un servicio, frontera eficiente, análisis envolvente de datos, DEA, benchmarking, efficiency frontier, data envelopment analysis, productividad]
preguntas: ["¿Qué oficina usa mejor su personal?", "¿Cómo comparo centros que hacen cosas distintas?", "¿Qué significa que un municipio es 66 % eficiente?"]
respuesta: "Se compara a cada centro con los que más logran con los mismos recursos. Cuando hacen varias cosas, los mejores forman un borde y se mide la distancia a él."
formula: |
  $$\text{eficiencia}=\frac{\n{1}{\text{lo que logra por trabajador}}}{\n{2}{\text{lo del mejor parecido}}}$$
  1 arriba | el centro que se mira
  2 abajo | el que hace más, con la misma mezcla
  lee | lo que logra el centro por trabajador, entre lo que logra el mejor con una mezcla parecida.
figura: comparar-centros
confunde:
  - [costo-efectividad, "Allí se comparan programas por lo que cambian en la gente. Aquí, centros por lo que producen: consultas, vacunas, trámites."]
  - [distritos-chicos, "**\"El último de la lista es el que peor trabaja.\"** Es falso. Puede tener pocos casos, una zona más difícil o un año malo. La lista dice dónde ir a mirar."]
---
## La idea
Una red tiene cuatro centros con el mismo tipo de personal. Uno da muchas consultas y pocas vacunas. Otro, al revés. Sumar consultas y vacunas no tiene sentido, y calcular un cociente para cada cosa da dos ganadores.

El **análisis envolvente de datos** (*data envelopment analysis*, DEA) hace lo siguiente:

1. Se calcula lo que logra cada centro **por trabajador**, en cada producto.
1. Se dibuja un punto por centro. Los que nadie supera forman un borde: la **frontera eficiente**.
1. Para los demás, se traza una línea desde el origen que pasa por su punto y llega al borde. La **eficiencia** es qué parte de esa línea alcanza.

Un centro se compara así con otros que tienen **su misma mezcla** de productos.

## Un ejemplo resuelto
Atenciones por trabajador al día. Cifras inventadas.

| Centro | Consultas | Vacunas |
|:--|--:|--:|
| Norte | 8 | 2 |
| Sur | 5 | 6 |
| Este | 4 | 3 |

Norte y Sur están en el borde. Este tiene 3 vacunas por cada 4 consultas. Con esa mezcla, el borde está en 6.08 consultas y 4.56 vacunas:
:::anota
$$\frac{\n{1}{4}}{\n{2}{6.08}}=\n{3}{0.66}$$
1 arriba | consultas de Este
2 abajo | las del borde, con su misma mezcla
3 arriba | llega a dos tercios
:::
Se lee: si Este trabajara como una combinación de Norte y Sur, podría atender cerca de la mitad más con el mismo personal. **No dice cómo ni por qué.** Lo útil es a quién visitar: a Norte y a Sur.

**Un caso del Perú.** Un estudio comparó así a 26 gobiernos locales de Junín entre 2009 y 2014. Ninguno se mantuvo en el borde todos los años, y los de más presupuesto no salieron mejor. El autor concluyó que no se podía señalar un modelo a seguir. Es un resultado frecuente cuando hay pocas unidades y datos que cambian mucho.

## Problemas
### Con un solo producto
El mejor centro de una red da 12 atenciones por trabajador. Otro tiene 60 trabajadores y da 540 atenciones. ¿Cuál es su eficiencia?
:::respuesta 0.75
Correcto.
:::
:::si 9
Es lo que logra por trabajador. Falta compararlo con el mejor.
:::
:::si 1.3333
Dividiste al revés.
:::
:::pista
¿Cuántas da cada trabajador?
:::
:::solución
$540/60=9$ y $9/12=0.75$.
:::
### Cien por ciento
Un municipio sale con 100 % de eficiencia. ¿Qué significa?
:::opciones
- Que ninguno de los comparados logra más con lo mismo :: Correcto. Si todos trabajan mal, el menos malo sale con 100 %.
- Que no puede mejorar :: Se compara con los de la lista, no con lo posible.
- Que sus vecinos están satisfechos :: No se midió eso.
:::
:::pista
¿Contra quién se comparó?
:::
:::solución
La primera.
:::
### El centro de la sierra
Un centro rural sale con 40 %. Su personal viaja dos horas para visitar caseríos. ¿Qué haces antes de informarlo?
:::opciones
- Compararlo solo con centros rurales parecidos :: Correcto. Comparado con centros de ciudad se mide la distancia, no el trabajo.
- Informar el 40 % con una nota al pie :: La nota no la lee nadie, y el número se repite.
- Quitarlo de la lista :: Se pierde la ocasión de compararlo con sus iguales.
:::
:::pista
¿Con quién sería justo compararlo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Un dato malo mueve el borde.** Si un centro informa de más, los otros salen peores. Se [[verificar-registros|verifican]] primero los que quedaron en la frontera.
- **Con pocos centros y muchos productos** casi todos salen eficientes, cada uno en lo suyo. Suele pedirse que haya al menos tres centros por cada recurso y producto.
- **Cuenta cantidad, no calidad.** Un centro que atiende en dos minutos sale muy bien.
- **No trae margen de error.** Una diferencia de pocos puntos puede ser de un mes a otro.
- **La pregunta es quién atiende mejor.** Este cálculo solo dice quién aprovecha más su personal. En [[eficiencia-relativa]] está con otro ejemplo.

## En R
```r
norte <- c(8, 2); sur <- c(5, 6); este <- c(4, 3)
# Se busca la mezcla de Norte y Sur que está en la línea de Este
u <- uniroot(function(u) { b <- (1 - u) * norte + u * sur; b[2] / b[1] - este[2] / este[1] }, c(0, 1), tol = 1e-9)$root
borde <- (1 - u) * norte + u * sur
round(c(borde, eficiencia = este[1] / borde[1]), 2)
```

## Para el informe
:::anota
"Con el personal que tiene, {1:Este logra dos tercios de lo que logran los centros con una mezcla parecida}. {2:El dato no mide calidad ni distancia}. Proponemos {3:que su equipo visite Norte y Sur y compare cómo organizan el día}."
1 arriba | la comparación
2 abajo | lo que no dice
3 abajo | para qué sirve
:::

## Dónde leerlo
- Beasley, <a href="https://people.brunel.ac.uk/~mastjjb/jeb/or/dea.html" target="_blank" rel="noreferrer">Data envelopment analysis</a>, en inglés. Lo explica con sucursales de un banco, dibujos y sin álgebra al principio.
- Grijalva, 2015, <a href="https://dialnet.unirioja.es/descarga/articulo/5321495.pdf" target="_blank" rel="noreferrer">eficiencia de los gobiernos locales de Junín</a>.
