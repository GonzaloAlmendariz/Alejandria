---
en: Slutsky's theorem, plug-in
simbolos: []
alias: [teorema de Slutsky, Slutsky's theorem, reemplazar un parámetro por su estimación, plug-in, error estándar estimado]
preguntas: ["Uso la desviación de mi muestra en lugar de la real. ¿Está bien?", "¿Cuándo tengo que contar el error de un dato que saqué de otra parte?"]
respuesta: "En el margen de error se puede usar un valor estimado, si la muestra es grande. Si el valor estimado multiplica al resultado, su error se tiene que sumar."
formula: |
  $$\frac{\bar x-\mu}{\n{1}{\sigma}/\sqrt n}\;\longrightarrow\;\frac{\bar x-\mu}{\n{2}{s}/\sqrt n}$$
  1 abajo | no se conoce nunca
  2 abajo | la de la muestra
  lee | se cambia la desviación real por la de la muestra.
figura: reemplazar-estimacion
confunde:
  - [t-no-z, "La t corrige este mismo reemplazo cuando la muestra es chica. Con muestras grandes ya no hace falta."]
  - [delta, "El método delta calcula el error de una función de una estimación. Aquí se ve cuándo se puede ignorar y cuándo no."]
---
## La idea
La fórmula del margen de error pide la desviación real. Nadie la tiene. Se pone la de la muestra y se sigue como si nada. **¿Por qué se puede?**

Porque la desviación de la muestra se acerca a la real cuando hay muchos casos. Dividir entre 7.9 o entre 8 casi no cambia el resultado. El **teorema de Slutsky** lo dice en general: si una pieza de la cuenta se acerca a un número fijo, se la puede tratar como ese número.

**La condición es que la pieza ya casi no varíe, comparada con lo demás.** Hay dos casos que se ven parecidos y no lo son:

| El dato estimado | ¿Se puede ignorar su error? |
|:--|:--|
| Está en el error estándar | Sí, con muestra grande |
| Multiplica o divide al resultado | No: su error se suma |

El segundo caso es el de un total: promedio por hogar **por número de hogares**. Si el número de hogares también es una estimación, trae su propio error, y no baja aunque la encuesta crezca.

## Un ejemplo resuelto
**Caso 1.** Se usa 1.96 con la desviación de la muestra, en una población en campana. ¿Cuántos intervalos aciertan de verdad?

| Muestra | Aciertan |
|--:|--:|
| 5 | 87.8 % |
| 10 | 91.8 % |
| 30 | 94.0 % |
| 100 | 94.7 % |
| 1000 | 95.0 % |

Con 30 ya falta solo un punto. Con 5 hay que usar la [[t-no-z|t]].

**Caso 2.** El gasto promedio tiene un error de 3 %. El número de hogares, tomado de otra encuesta, tiene un error de 4 %. El total:
:::anota
$$\sqrt{\n{1}{3^2}+\n{2}{4^2}}=5\,\%$$
1 arriba | del promedio
2 abajo | del número de hogares
:::
**Aunque la encuesta de gasto fuera enorme,** el total seguiría con 4 % de error.

## Problemas
### Error estándar de un porcentaje
En 400 entrevistas al azar, 20 % dijo que sí. ¿Cuál es el error estándar, con el porcentaje de la muestra?
:::respuesta 2 0.02 puntos
Correcto.
:::
:::si 2.5
Usaste 50 %, el peor caso. Con los datos en la mano se usa el 20 %.
:::
:::si 0.04
Es la varianza, 0.0004, escrita como porcentaje. Falta sacar la raíz.
:::
:::pista
$\sqrt{0.2\cdot0.8/400}$.
:::
:::solución
$\sqrt{0.0004}=0.02$, 2 puntos.
:::
### Error de un total
El consumo de agua por persona tiene un error de 6 %. La población del distrito, estimada aparte, tiene un error de 8 %. ¿Qué error tiene el consumo total?
:::respuesta 10 0.1 %
Correcto.
:::
:::si 6
Falta el error de la población.
:::
:::si 14
Los errores independientes no se suman directo. Se suman sus cuadrados.
:::
:::pista
$\sqrt{36+64}$.
:::
:::solución
10 %. Vale si los dos errores vienen de fuentes distintas y son chicos.
:::
### Pesos de otra encuesta
Se calibra una encuesta con totales que vienen de otra encuesta grande, y el programa los trata como exactos. ¿Qué pasa con el margen de error?
:::opciones
- Sale algo más chico de lo que es :: Correcto. Los totales de referencia también varían.
- Sale igual, porque son miles de casos :: Con miles varía poco, y no cero. En grupos chicos se nota.
- Sale más grande :: Tratar algo como exacto quita error, no lo agrega.
:::
:::pista
¿Qué está suponiendo el programa?
:::
:::solución
Si la fuente es un censo, casi no importa. Si es otra encuesta de tamaño parecido, se usan métodos que cuentan los dos errores.
:::

## Cuándo no vale
- **Con muestras chicas** la pieza estimada todavía varía. Hay que usar la t o el bootstrap.
- **Si la pieza se acerca a cero y está dividiendo,** el resultado se dispara. Es lo que pasa con un [[debil|instrumento débil]].
- **Con conglomerados,** lo que cuenta es el número de manzanas, no el de entrevistas.
- **Si el dato y la estimación salen de la misma muestra,** pueden ir juntos. La fórmula de los cuadrados ya no vale.

## En R
```r
n <- c(5, 10, 30, 100, 1000)
round(100 * (1 - 2 * pt(-1.96, n - 1)), 1)     # 87.8 91.8 94.0 94.7 95.0
sqrt(3^2 + 4^2)                                # 5
```

## Para el informe
"El error del total incluye el del promedio y el del número de hogares, que también es una estimación."

## Dónde leerlo
Las notas de un curso de Cornell sobre <a href="https://www.cs.cornell.edu/courses/cs2800/2017sp/lectures/lec17-chebychev.html" target="_blank" rel="noreferrer">por qué un promedio se acerca a su valor</a> dan la base de este resultado. En inglés.
