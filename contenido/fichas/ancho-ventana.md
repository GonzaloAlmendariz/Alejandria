---
en: bandwidth selection
simbolos: []
alias: [selección del ancho de banda, bandwidth, ancho de banda, regla de Silverman, regla normal de referencia, suavizado de una densidad]
preguntas: ["¿Qué ancho uso para la curva de densidad?", "¿Qué hace R si no digo nada?"]
respuesta: "Hay una regla rápida que supone una sola loma. Si puede haber dos grupos, alisa de más. Se prueba también la mitad y el doble."
confunde:
  - [curva-suave, "Allí se elige cuánto puede doblarse una relación. El equilibrio es el mismo, con otra medida del error."]
  - [densidad-suave, "Allí se demuestra que hay un ancho mejor. Aquí se busca con los datos."]
---
## La idea
El mejor ancho depende de la forma de la curva verdadera, que es lo que se quiere conocer. Hay tres salidas.

**Suponer una curva normal.** Da una regla rápida, para la ventana en forma de campana que usan los programas:
:::anota
$$h=\n{1}{1.06}\cdot\n{2}{s}\cdot\n{3}{n^{-1/5}}$$
1 arriba | constante de la curva normal
2 abajo | desviación de los datos
3 arriba | baja despacio con más datos
:::
Si hay dos lomas, $s$ mide la distancia entre ellas y la regla sale ancha.

**Validación cruzada.** Se deja fuera un dato, se dibuja la curva con el resto y se mira qué altura le da a ese dato. Se elige el ancho que mejor predice en promedio. No supone una forma, pero salta mucho de una muestra a otra.

**Probar varios.** La mitad, el elegido y el doble. Es lo que más ayuda a leer.

## Un ejemplo resuelto
Las edades inventadas de 200 pacientes: 90 niños y 110 adultos. La desviación de toda la base es 15.
:::anota
$$1.06\cdot\n{1}{15}\cdot\n{2}{0.347}=5.5$$
1 arriba | mezcla los dos grupos
2 abajo | $200^{-1/5}$
:::

| Forma de elegir | Ancho, en años |
|:--|--:|
| Regla normal | 5.5 |
| La que usa R por defecto | 4.7 |
| Validación cruzada | 1.5 |

Dentro de cada grupo la variación es de unos 3 y 7 años. Un ancho de 5.5 todavía deja ver las dos lomas, pero las ensancha: hace parecer que hay niños de 15 años cuando casi no hay.

## Problemas
### Regla rápida
Hay 32 datos con desviación de 10 y una sola loma. ¿Qué ancho da la regla?
:::respuesta 5.3 0.01
Correcto.
:::
:::si 10.6
Falta el tamaño de la muestra. $32^{1/5}=2$.
:::
:::si 1.87
Dividiste entre la raíz cuadrada de 32. Es la raíz quinta.
:::
:::pista
$1.06\cdot10/2$.
:::
:::solución
$10.6/2=5.3$.
:::
### Más datos para la mitad del ancho
¿Por cuánto hay que multiplicar los datos para que la regla dé la mitad del ancho?
:::respuesta 32 0.001
Correcto. $2^5=32$.
:::
:::si 4
Así baja un error estándar, con la raíz cuadrada.
:::
:::pista
Busca el número cuya raíz quinta es 2.
:::
:::solución
$2^5=32$.
:::
### Curvas de dos grupos
Un gráfico compara la densidad de ingresos de 2000 hogares urbanos y 80 rurales. La curva rural sale más ancha y más lisa. ¿Qué se revisa primero?
:::opciones
- El ancho de ventana de cada curva :: Correcto. Con menos datos, la regla usa una ventana mayor y ensancha la curva.
- La desviación de cada grupo, porque la rural tiene que ser mayor :: Puede serlo, pero la curva sola no lo prueba.
- El color de cada curva :: No cambia la forma.
:::
:::pista
¿De qué depende la regla?
:::
:::solución
$80^{-1/5}=0.42$ y $2000^{-1/5}=0.22$. Con la misma desviación, la ventana rural es casi el doble. Se compara con el mismo ancho en las dos, o con percentiles.
:::

## Cuándo no vale
- **Ingresos y otras colas largas.** Un solo ancho borra el centro o hace temblar la cola. Se dibuja el logaritmo.
- **Valores redondeados.** La validación cruzada elige un ancho casi cero para calzar los montones.
- **Hay un límite en cero.** Ninguna regla corrige lo que se sale por el borde.

## En R
```r
set.seed(6); edad <- c(rnorm(90, 7, 3), rnorm(110, 36, 7))
round(1.06 * sd(edad) * length(edad)^(-1 / 5), 1)   # 5.5
round(c(bw.nrd0(edad), bw.ucv(edad)), 1)            # 4.7, la que R usa por defecto, y 1.5
# plot(density(edad, bw = "SJ")) usa otra regla, que suele funcionar bien con dos lomas
```

## Para el informe
"La curva se dibujó con una ventana de 2 años. Con 1 y con 4 años se ven los mismos dos grupos."

## Dónde leerlo
El <a href="https://www.stat.cmu.edu/~larry/=sml/densityestimation.pdf" target="_blank" rel="noreferrer">capítulo de Larry Wasserman</a> compara la regla normal y la validación cruzada. En inglés.
