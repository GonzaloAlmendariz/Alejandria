---
en: small cells, cell suppression
simbolos: []
alias: [celdas pequeñas, supresión de celdas, cell suppression, supresión secundaria, umbral mínimo de casos, ocultar celdas, tabla con pocos casos]
preguntas: ["¿Puedo publicar una celda con 2 casos?", "¿Por qué hay que ocultar una segunda celda?"]
respuesta: "Una celda con uno o dos casos puede señalar a alguien. Al ocultarla hay que ocultar otras, porque si no sale restando del total."
confunde:
  - [publicable, "Allí se oculta porque el dato tiene mucho error. Aquí, porque señala a una persona, aunque sea exacto."]
  - [riesgo-base, "Allí se revisa la base completa. Aquí, una tabla ya hecha."]
---
## La idea
Una tabla no trae nombres y aun así puede señalar. "Docentes con licencia por salud mental, colegio X: 1." Los compañeros saben quién es, y esa persona se reconoce sola.

**Primero se fija un mínimo.** Con encuestas de hogares suele pedirse 3 casos o más. Con registros de toda la población se pide más, entre 5 y 10.

**Después se elige el arreglo,** en este orden:

1. **Juntar** filas o columnas. No deja huecos.
1. **Ocultar** la celda y las necesarias para que no salga restando.
1. **[[redondeo-azar|Redondear]]** toda la tabla.

**La segunda celda es la que se olvida:**
:::anota
$$\n{1}{\text{total}}-\n{2}{\text{las demás}}=\text{la oculta}$$
1 abajo | está publicado
2 arriba | también
:::
En una tabla con totales por fila y por columna hacen falta cuatro celdas ocultas, en forma de rectángulo.

## Un ejemplo resuelto
Personas de una empresa inventada que pidieron licencia por salud mental:

| | Sí | No | Total |
|:--|--:|--:|--:|
| Ventas | **2** | 38 | 40 |
| Planta | 15 | 45 | 60 |
| Total | 17 | 83 | 100 |

Se oculta el 2. Con la tabla publicada, cualquiera lo recupera:
:::anota
$$\n{1}{17}-\n{2}{15}=2$$
1 abajo | total de la columna
2 arriba | la otra celda
:::
Si también se oculta el 15, queda el camino de la fila: $40-38=2$. Hay que ocultar las cuatro del centro, y entonces la tabla solo muestra totales. **Con dos áreas no queda nada que contar.** Es mejor publicar que 17 de 100 pidieron licencia y decir que no se desagrega por área.

## Problemas
### Celda recuperada
Una fila tiene cuatro celdas: 23, 19, 6 y una oculta. El total de la fila dice 50. ¿Cuánto vale la oculta?
:::respuesta 2 0.001 casos
Correcto. Ocultarla sola no sirvió de nada.
:::
:::si 48
Es la suma de las tres visibles.
:::
:::pista
Resta las que se ven.
:::
:::solución
$50-(23+19+6)=2$.
:::
### Cantidad de celdas ocultas
Una tabla muestra los totales de todas sus filas y columnas. Hay una celda con 1 caso. ¿Cuántas celdas hay que ocultar en total, como mínimo, para que no salga con una resta?
:::respuesta 4 0.001 celdas
Correcto. Una más en su fila, una más en su columna y la que cierra el rectángulo.
:::
:::si 2
La segunda protege la fila. Por la columna todavía sale.
:::
:::si 3
La tercera protege la columna, pero esa celda queda sola en su propia fila y se recupera.
:::
:::pista
En cada fila y columna con una celda oculta tiene que haber otra.
:::
:::solución
Con cuatro en las esquinas de un rectángulo, cada fila y cada columna afectada tiene dos incógnitas.
:::
### Columna con ceros
En una escuela, los 30 alumnos de una sección declaran haber visto violencia en casa. La celda "no" tiene 0. ¿Alcanza con que 30 sea un número grande?
:::opciones
- No, se sabe qué contestó cada uno :: Correcto. El problema es que todos contestaron lo mismo.
- Sí, 30 está muy por encima del mínimo :: El mínimo cuida que no se reconozca a uno. Aquí se conocen los 30.
- Sí, si se oculta el 0 :: El total de la sección es 30. El cero sale restando.
:::
:::pista
¿Qué sabrías de un alumno de esa sección?
:::
:::solución
Se presenta la escuela completa o el grado. Es el caso de [[respuestas-iguales]].
:::

## Cuándo no vale
- **La tabla es de porcentajes con pesos,** sin el número de casos. Es más difícil recuperar uno, aunque si se publica la base por celda, se puede.
- **El dato ya es público,** como los votos de un congresista.
- **Hay que ocultar más de la mitad.** Esa tabla está mal elegida. Se arma otra con menos cruces.

## En R
```r
tabla <- rbind(Ventas = c(si = 2, no = 38), Planta = c(15, 45))
addmargins(tabla)["Sum", "si"] - tabla["Planta", "si"]   # 2: la celda oculta
which(tabla < 3, arr.ind = TRUE)                         # celdas por revisar
```

## Para el informe
"No se muestran celdas con menos de 5 casos. Donde fue necesario, se ocultó otra celda para que no se pudiera obtener por diferencia. Los totales incluyen todos los casos."

## Dónde leerlo
La <a href="https://analysisfunction.civilservice.gov.uk/policy-store/statistical-disclosure-control-for-tables-produced-from-surveys/" target="_blank" rel="noreferrer">guía del gobierno británico para tablas de encuestas</a> da los mínimos que usa y los métodos en orden de preferencia. En inglés.
