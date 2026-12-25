---
en: epidemic curve
simbolos: []
alias: [curva epidémica, epidemic curve, casos por día, fecha de inicio de síntomas, fuente común, brote propagado, periodo de incubación, olas de contagio]
preguntas: ["¿Fue una sola comida o se están contagiando entre ellos?", "¿Cómo sé cuándo se expusieron?"]
respuesta: "Se cuentan los casos según el día en que empezó cada uno. La forma dice si hubo una sola exposición, una que sigue o contagio entre personas."
figura: curva-brote
confunde:
  - [exceso-muertes, "Allí se compara un total con lo esperado en años normales. Aquí se mira la forma, día por día."]
---
## La idea
Un gráfico de barras con los casos por día **de inicio de los síntomas** se llama curva epidémica. Su forma da la primera pista.

| Forma | Lo que suele haber detrás |
|:--|:--|
| Sube rápido, baja despacio y termina | Una exposición única: un almuerzo, un evento |
| Sube y se queda en una meseta | Una fuente que sigue abierta, como un pozo |
| Picos sueltos y desiguales | Una fuente que aparece y desaparece |
| Olas separadas, cada una mayor | Contagio de persona a persona |

**La incubación permite volver atrás.** Es el tiempo entre la exposición y los síntomas. Si se conoce la enfermedad, hay dos cuentas para la fecha de una exposición única:
1. Desde el pico, se resta la incubación promedio.
1. Desde el primer caso, se resta la incubación mínima.

Si las dos fechas caen cerca, se busca qué pasó en esos días y en algunos de alrededor.

**Con otras cosas también sirve.** Los reclamos por día después de un cobro mal hecho forman una exposición única. Los de una falla que nadie corrige, una meseta.

## Un ejemplo resuelto
Datos inventados: una infección con incubación mínima de 10 días y promedio de 20. El primer caso empezó el 24 de junio y el pico fue el 3 de julio.

:::anota
$$\n{1}{\text{3 de julio}}-20=\text{13 de junio}$$
1 arriba | el pico
:::
:::anota
$$\n{1}{\text{24 de junio}}-10=\text{14 de junio}$$
1 arriba | el primer caso
:::

Las dos cuentas señalan el 13 o el 14 de junio. Se revisa qué hicieron en común los enfermos entre el 10 y el 17: una comida, un viaje, un proveedor nuevo.

## Problemas
### Fecha de la exposición
Los casos de un brote tienen su pico el día 30 del mes. La incubación promedio es de 12 días. ¿Qué día fue la exposición, si fue una sola?
:::respuesta 18 0
Correcto.
:::
:::si 42
La exposición ocurre antes de los síntomas. Se resta.
:::
:::pista
Del pico hacia atrás.
:::
:::solución
$30-12=18$. Con el primer caso y la incubación mínima se comprueba.
:::
### Contagios por caso
Un brote de persona a persona tiene tres olas: 4 casos alrededor del día 3, 12 alrededor del día 17 y 36 alrededor del día 31. ¿A cuántas personas contagió cada caso, en promedio?
:::respuesta 3 0
Correcto.
:::
:::si 9
Eso compara la tercera ola con la primera. Hay dos pasos entre ellas.
:::
:::si 14
Esos son los días entre una ola y la siguiente.
:::
:::pista
Divide una ola entre la anterior.
:::
:::solución
$12/4=3$ y $36/12=3$. Las olas están separadas 14 días, que es lo que tarda un contagio en producir el siguiente caso.
:::
### Forma de una falla
Los reclamos por día suben de golpe el lunes, siguen casi iguales tres semanas y no bajan. ¿Qué se busca?
:::opciones
- Algo que empezó el lunes y sigue ocurriendo :: Correcto. Una meseta indica una fuente que nadie ha cerrado.
- Un error de un solo día, ya corregido :: Habría una subida y luego una bajada.
- Clientes que se avisan entre ellos y reclaman por contagio :: Se verían olas que crecen, no una meseta desde el primer día.
:::
:::pista
¿Se terminó la causa?
:::
:::solución
La forma dice que la causa sigue abierta. La fecha de la subida dice desde cuándo.
:::

## Cuándo no vale
- **Los últimos días siempre parecen bajar.** Muchos casos recientes aún no se han notificado. La bajada puede ser solo retraso.
- **Se cuenta por inicio de síntomas,** no por la fecha del registro. Un feriado hace un hueco falso en los registros.
- **El ancho de la barra cambia la forma.** Con barras de una semana, una exposición única y una meseta corta se parecen. Conviene probar varios anchos.
- **Las olas limpias son raras.** Después de dos o tres se mezclan.

## En R
```r
inicio <- as.Date("2026-06-24") + c(0, 5, 7, 8, 9, 9, 9, 10, 11, 13, 16, 20)
barplot(table(cut(inicio, "day")))
as.Date("2026-07-03") - 20        # 13 de junio
min(inicio) - 10                  # 14 de junio
```

## Para el informe
"Los casos empezaron entre el 24 de junio y el 14 de julio, con el pico el 3 de julio. La forma y la incubación conocida apuntan a una exposición única alrededor del 13 de junio."

## Dónde leerlo
La <a href="https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson6/section2.html" target="_blank" rel="noreferrer">lección 6 del curso de epidemiología de los CDC</a> muestra las cuatro formas con brotes reales y el cálculo de la exposición. En inglés.
