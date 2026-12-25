---
en: difference estimation, inventory valuation by sampling
simbolos: []
alias: [valor de un inventario, estimación por diferencia, valorización de existencias, auditoría de inventarios, difference estimation, inventory valuation]
preguntas: ["¿Cómo estimo el valor real de un almacén sin contarlo todo?", "¿Cómo uso lo que dice el sistema?"]
respuesta: "Se cuenta todo lo más caro y una muestra del resto. El total del sistema se corrige con la diferencia promedio que aparece en la muestra."
formula: |
  $$V=\n{1}{A}+\n{2}{L}+\n{3}{\bar d\,N}$$
  1 abajo | lo caro, contado todo
  2 arriba | el resto, según el sistema
  3 abajo | diferencia promedio, por los productos
  lee | el valor estimado es lo contado de los caros, más lo que el sistema dice del resto, más la diferencia promedio por el número de productos.
figura: valor-inventario
confunde:
  - [estimador-regresion, "**\"Se promedia el valor contado y se multiplica por el número de productos.\"** Es correcto y desperdicia lo que el sistema ya dice. La otra ficha explica por qué restar un valor conocido baja el error."]
---
## La idea
Un almacén tiene 2050 productos. Contarlo todo toma dos semanas. **El sistema ya dice cuánto debería haber. Solo falta saber cuánto se equivoca.**

**Tres pasos:**
1. **Contar todos los caros.** Pocos productos hacen la mayor parte del valor. En esos no hay azar.
1. **Sortear una muestra del resto** y contarla. En cada uno se anota la **diferencia**: lo contado menos lo registrado, en soles.
1. **Corregir el total del sistema** con la diferencia promedio.

**Por qué con la diferencia.** Los productos valen cosas muy distintas: uno 5 soles y otro 900. Las diferencias son más parejas, casi todas cero o pequeñas. **Lo que varía poco se estima bien con pocos casos.**

Revisar todo lo de mayor valor y sortear lo demás es práctica común en auditoría, según la guía de muestreo de la Comisión Europea.

## Un ejemplo resuelto
Son datos inventados. Los 50 productos caros se cuentan todos: 400 000 soles. El sistema dice que los otros 2000 valen 300 000. Se cuentan 100 de ellos y en promedio valen **6 soles menos** de lo registrado.
:::anota
$$400\,000+300\,000+\n{1}{2000\cdot(-6)}=\n{2}{688\,000}$$
1 abajo | faltan 12 000 soles
2 abajo | valor estimado
:::
**Cuánto error tiene.** Las diferencias tienen una desviación estándar de 30 soles y los valores, de 200:

| Manera | Error estándar | Margen |
|:--|--:|--:|
| Con las diferencias | 6000 soles | 11 760 |
| Solo con los valores contados | 40 000 soles | 78 400 |

:::anota
$$2000\cdot\frac{\n{1}{30}}{\sqrt{100}}=6000$$
1 arriba | la desviación de las diferencias
:::
**Con la misma muestra, un margen casi siete veces menor.** El faltante de 12 000 soles apenas supera su margen: se informa como probable, con el intervalo al lado.

## Problemas
### Valor corregido
El sistema dice que 500 productos valen 80 000 soles. En una muestra, lo contado vale en promedio 4 soles menos que lo registrado. ¿Cuál es el valor estimado, en soles?
:::respuesta 78000
Correcto.
:::
:::si 79996
Restaste 4 una sola vez. Es por producto, y son 500.
:::
:::si 82000
Sumaste. Lo contado vale menos.
:::
:::pista
$80\,000-500\cdot4$.
:::
:::solución
$$80\,000-2000=78\,000\text{ soles}$$
:::
### Error estándar del total
Son 1000 productos y se cuentan 100. Las diferencias tienen una desviación estándar de 20 soles. ¿Cuál es el error estándar del total, en soles, sin la corrección por población finita?
:::respuesta 2000
Correcto.
:::
:::si 2
Ese es el de la diferencia promedio. Falta multiplicarlo por 1000.
:::
:::si 20000
Falta dividir entre la raíz de 100.
:::
:::pista
$1000\cdot20/\sqrt{100}$.
:::
:::solución
$$1000\cdot2=2000\text{ soles}$$
:::
### Muestra sin diferencias
Se cuentan 60 productos y todos coinciden con el sistema. El informe dice: "La diferencia es 0, con un margen de 0 soles". ¿Qué está mal?
:::opciones
- El margen: 60 sin errores no asegura que los demás estén bien :: Correcto. Con 60 coincidencias todavía puede haber hasta 5 % de productos con error.
- Nada, porque la desviación estándar es 0 :: La fórmula da 0 porque no vio ningún error. Los errores raros se le escapan.
- La muestra, porque debió ser el 10 % :: Importa cuántos se cuentan, no qué parte del almacén son.
:::
:::pista
¿Qué pasa si 1 de cada 50 productos tiene un error grande?
:::
:::solución
La primera. Con pocos errores se usa la ficha [[ningun-caso|Ningún caso encontrado]] o un [[unidad-monetaria|sorteo por monto]].
:::

## Cuándo no vale
- **Pocos errores y grandes.** Es lo habitual en contabilidad. El margen sale demasiado angosto, porque la muestra casi no los ve.
- **Productos que no están en el sistema.** La diferencia se calcula solo sobre lo registrado.
- **Precio equivocado.** Contar bien no corrige un precio mal puesto. Se revisa aparte.
- **La diferencia crece con el valor.** Si a los caros les falta más, conviene la [[razon|razón]]: un porcentaje en vez de soles.

## En R
```r
valor <- function(A, libro, N, d) A + libro + N * d
c(valor(400000, 300000, 2000, -6), valor(0, 80000, 500, -4))       # 688000 78000
ee <- function(N, s, n) N * s / sqrt(n)
c(ee(2000, 30, 100), 1.96 * ee(2000, 30, 100), ee(2000, 200, 100), ee(1000, 20, 100))      # 6000 11760 40000 2000
```

## Para el informe
:::anota
"El almacén vale {1:688 000 soles, entre 676 000 y 700 000}. {2:Se contaron los 50 productos de más valor y 100 sorteados del resto}. {3:El sistema registra 700 000}."
1 arriba | con su intervalo
2 abajo | qué se contó
3 abajo | con qué se compara
:::

## Dónde leerlo
- <a href="https://ec.europa.eu/regional_policy/sources/guidance/guidance_sampling_method_en.pdf" target="_blank" rel="noreferrer">Comisión Europea, guía de muestreo para auditores</a>, abierta. Cuándo usar la diferencia y por qué contar todo lo de mayor valor.
- @lohr(4.2) trata la estimación con una variable conocida.
