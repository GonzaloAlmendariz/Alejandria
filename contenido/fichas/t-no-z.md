---
en: Student's t distribution
simbolos: [t, gl, df]
alias: [t de student, prueba t, t-test, student, grados de libertad, muestra pequeña, muestras chicas, "2.26", "1.96", distribución t]
preguntas: ["¿Por qué uso t y no z?", "Tengo pocos casos, ¿qué uso?"]
respuesta: "La distribución t da un multiplicador más grande que la normal cuando la muestra es chica, porque la desviación también se estima con esos datos."
formula: |
  $$\bar y\pm \n{1}{t_{n-1}}\cdot\frac {\n{2}{s}}{\sqrt n}$$
  1 abajo | ocupa el lugar del 1.96 y es más grande
  2 arriba | la desviación de tu muestra, que también es una estimación
  lee | el promedio, más y menos $t$ veces la desviación de la muestra dividida entre la raíz de $n$.
figura: t-no-z
confunde:
  - [n-1, "**\"La t se usa porque los datos no son normales.\"** Es falso. Se usa porque la desviación también se estima, y con pocos casos esa estimación es insegura. En la otra ficha, $n-1$ corrige el tamaño de la varianza. Aquí dice qué tan insegura es."]
---
## La idea
El 1.96 sale de una campana que supone conocida la desviación $S$. En una encuesta no la conoces: usas $s$, que también cambia de muestra a muestra.

Cuando $s$ sale chica por casualidad, tu intervalo queda demasiado angosto, y es más probable que no contenga el valor real. Cuando sale grande, queda demasiado ancho. Los dos errores no se compensan. Con 5 casos, un intervalo hecho con 1.96 contiene el valor real 87.8 de cada 100 veces, en lugar de 95.

William Gosset encontró en 1908 la curva exacta de
:::anota
$$t=\frac{{\n{1}{\bar y-\mu}}}{\n{2}{s}/\sqrt n}$$
1 arriba | cuánto falló tu promedio
2 abajo | esto también cambia de muestra a muestra
:::
cuando la población es normal. Depende de los **grados de libertad**, $n-1$, y tiene más gente lejos del centro que la campana. Trabajaba en la cervecería Guinness y firmó como Student.

Con más casos, $s$ se acerca a $S$ y la t se junta con la campana.

## Un ejemplo resuelto
| Casos | Con 1.96 cubre | Multiplicador que hace falta |
|---|---|---|
| 5 | 87.8 % | 2.78 |
| 10 | 91.8 % | 2.26 |
| 30 | 94.0 % | 2.05 |
| 100 | 94.7 % | 1.98 |

Con 10 hogares, promedio 24 y $s=6$: el error estándar es $6/\sqrt{10}=1.90$. El margen:
:::anota
$$\n{1}{2.26}\cdot\n{2}{1.90}=4.29$$
1 arriba | en vez de 1.96, porque son 10 casos
2 abajo | el error estándar
:::
Con 1.96 habrías dicho 3.72.

:::repite
- Casos | 10 | 5 | 30
- Desviación estándar | 6 | 4 | 11
- Multiplicador de la t | 2.26 | 2.78 | 2.05
- Error estándar :: la desviación entre la raíz de los casos | 1.90 | 1.79 | [2.01]
- Margen :: el multiplicador por el error estándar | 4.29 | [4.97] | [4.12]
si Margen | 3.72 | 3.51 | 3.94 | Usaste 1.96. Con tan pocos casos va el multiplicador de la t.
tol Margen | 0.01
:::

## Problemas
### Margen con cinco talleres
Cinco talleres tienen en promedio 30 asistentes, con $s=5$. ¿Cuál es el margen del 95 %? Con 4 grados de libertad, t vale 2.776.
:::respuesta 6.21 0.05
Correcto.
:::
:::si 4.38
Usaste 1.96.
:::
:::si 13.88
Falta dividir $s$ entre la raíz de 5.
:::
:::pista
Multiplicador por $s/\sqrt n$.
:::
:::solución
:::anota
$$2.776\cdot\frac{\n{1}{5}}{\n{2}{\sqrt5}}\approx6.21$$
1 arriba | la desviación, en asistentes
2 abajo | la raíz de cinco talleres
:::
:::
### Uso de t o z con mil entrevistas
Con 1000 casos, ¿importa usar t o z?
:::opciones
- Casi nada, los multiplicadores son 1.962 y 1.960 :: Correcto. Usa siempre la t y no tendrás que decidir.
- Sí, con muchos casos hay que usar z :: No hace falta cambiar. La t se convierte sola en la z.
- Sí, la t solo vale para menos de 30 :: Vale siempre que la z. El 30 es una costumbre de cuando se usaban tablas impresas.
:::
:::pista
¿Qué tan insegura es $s$ con 1000 casos?
:::
:::solución
La primera. La diferencia aparece con pocos casos.
:::

## Cuándo no vale
- **La t no corrige datos muy desiguales.** Es exacta con poblaciones normales. Con 8 ingresos muy desiguales, el intervalo del 95 % cubre cerca de 90.
- **En una muestra por manzanas,** los grados de libertad se cuentan con manzanas, no con hogares: [[ultimo|último conglomerado]].

## En R
```r
qt(0.975, c(4, 9, 29, 99))            # 2.776 2.262 2.045 1.984
1 - 2 * pt(-1.96, c(4, 9, 29, 99))    # 0.878 0.918 0.940 0.947
```

## Para el informe
"Promedio de 24 soles (IC 95 %: 19.7 a 28.3; n = 10, t con 9 grados de libertad)."

## Dónde leerlo
@lohr(2.5) usa la t en sus intervalos.
