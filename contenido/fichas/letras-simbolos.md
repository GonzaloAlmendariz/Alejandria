---
en: statistical notation, hats, bars and subscripts
simbolos: ["ŷ", "ȳ", "μ", "σ"]
alias: [letras griegas, sombrero en una letra, barra sobre una letra, subíndice, notación estadística, hat, bar, subscript]
preguntas: ["¿Qué quiere decir el sombrerito sobre una letra?", "¿Por qué unas letras son griegas?"]
respuesta: "Los adornos dicen de dónde sale el número: la barra es un promedio, el sombrero, algo estimado, y el subíndice, a quién pertenece. Las griegas suelen ser de la población."
formula: |
  $$\n{1}{\hat{\n{2}{p}}}=\frac{\n{3}{45}}{\n{4}{100}}$$
  1 arriba | sombrero: sale de la muestra
  2 abajo | el porcentaje que se quiere conocer
  3 arriba | respondieron que sí
  4 abajo | entrevistados
  lee | pe sombrero es cuarenta y cinco entre cien.
figura: letras-simbolos
confunde:
  - [poblacion, "Esa ficha explica la diferencia entre la población y la muestra. Aquí se ve cómo la escriben las letras."]
---
## La idea
Una letra sola dice poco. Los adornos dicen el resto:

| Adorno | Qué quiere decir | Ejemplo |
|:--|:--|:--|
| Barra | Promedio | $\bar y$, el promedio de $y$ |
| Sombrero | Estimado con datos | $\hat p$, el porcentaje que salió |
| Subíndice | De quién o de qué grupo | $y_3$, el dato de la persona 3 |
| Dos subíndices | Grupo y persona | $y_{2,5}$, la quinta persona de la manzana 2 |
| Letra griega | Valor real, desconocido | $\mu$, $\sigma$, $\beta$ |
| Mayúscula | Toda la población o algo al azar | $N$, $Y$ |

:::anota
$$\n{1}{\hat{\beta}}\;\text{estima}\;\n{2}{\beta}$$
1 abajo | cambia con cada muestra
2 abajo | uno solo, y no se ve
:::

**Las griegas que más aparecen:** $\mu$ (mu) para un promedio, $\sigma$ (sigma) para una desviación, $\rho$ (ro) para una correlación, $\beta$ (beta) para un coeficiente, $\tau$ (tau) para un efecto, $\alpha$ (alfa) para el nivel de una prueba, $\lambda$ (lambda) para un ritmo, $\varepsilon$ (épsilon) para un error. La $\Sigma$ grande es una [[sumatorias|suma]].

**Es una costumbre, no una ley.** Cada libro cambia algo. Por eso toda fórmula seria lleva su lista de símbolos.

## Un ejemplo resuelto
Cinco familias gastan 3, 8, 10, 5 y 4 soles en pasajes. Se entrevista a las tres primeras:

| Símbolo | Cuenta | Vale |
|:--|:--|--:|
| $y_2$ | el dato de la familia 2 | 8 |
| $n$ | las entrevistadas | 3 |
| $\bar y$ | $(3+8+10)/3$ | 7 |
| $\mu$ | $(3+8+10+5+4)/5$ | 6 |

:::anota
$$\n{1}{\bar y}-\n{2}{\mu}=7-6=1$$
1 abajo | lo que se ve
2 abajo | lo que se quiere saber
:::
En la práctica no se conoce $\mu$, así que tampoco ese 1. Todo lo demás de la estadística es para decir qué tan grande puede ser.

## Problemas
### Un dato y un promedio
Tres personas esperan 6, 9 y 15 minutos. ¿Cuánto vale $\bar y-y_1$?
:::respuesta 4 0
Correcto.
:::
:::si 1
Restaste $y_2$. El subíndice 1 es la primera persona.
:::
:::pista
El promedio es 10. ¿Quién es $y_1$?
:::
:::solución
$10-6=4$.
:::
### Dos subíndices
La manzana 1 tiene los datos 4, 7 y 2. La manzana 2 tiene 5, 9 y 6. ¿Cuánto vale $y_{2,3}$?
:::respuesta 6 0
Correcto.
:::
:::si 9
Esa es la segunda persona de la manzana 2.
:::
:::pista
El primer número es la manzana y el segundo, la persona.
:::
:::solución
Tercera persona de la manzana 2: 6.
:::
### Símbolo de un resultado
Una encuesta encuentra que 45 % aprueba una gestión. ¿Cómo se escribe ese 45 %?
:::opciones
- $\hat p=0.45$ :: Correcto. Sale de una muestra y podría haber salido otro.
- $p=0.45$ :: Sin sombrero sería el valor en toda la población, que nadie conoce.
- $\bar p=0.45$ :: La barra diría que se promediaron varios porcentajes.
:::
:::pista
¿Es un cálculo con la muestra o el valor real?
:::
:::solución
$\hat p$. Escribir $p=0.45$ da por conocido lo que apenas se estimó.
:::

## Cuándo no vale
- **En esta app** el promedio de la población se escribe $\bar y_{\mathcal U}$, como en los libros de muestreo. En otros es $\mu$ o $\bar Y$.
- **En los modelos,** $\hat y$ es lo que el modelo predice para alguien, no un promedio.
- **El valor p** no es un porcentaje de personas, aunque use la misma letra.

## En R
```r
y <- c(3, 8, 10)
y[2]              # 8
mean(y)           # 7
mean(c(3, 8, 10, 5, 4))    # 6
m <- rbind(c(4, 7, 2), c(5, 9, 6)); m[2, 3]    # 6
```

## Para el informe
Al lector no se le ponen letras: "45 % aprueba la gestión, con un margen de 3 puntos".

## Dónde leerlo
La universidad de Queensland tiene <a href="https://uq.pressbooks.pub/portable-introduction-data-analysis/back-matter/notation/" target="_blank" rel="noreferrer">una lista de símbolos estadísticos</a>, con la diferencia entre mayúsculas y minúsculas. En inglés.
