---
en: microaggregation, data swapping
simbolos: []
alias: [microagregación, microaggregation, intercambio de datos, data swapping, rank swapping, tope superior, top coding, perturbar una base]
preguntas: ["¿Cómo entrego ingresos sin que se reconozca al más rico?", "¿Qué se daña al intercambiar valores?"]
respuesta: "Se cambian un poco los valores para que ninguno sea el verdadero de alguien. Los promedios se mantienen y la variación o las relaciones se dañan."
figura: mezclar-valores
confunde:
  - [imputar-donante, "También copia valores de otra persona, pero para llenar un dato que falta."]
  - [recorte, "Limita pesos muy grandes para bajar el error. Aquí se cambia el dato para proteger."]
---
## La idea
El ingreso exacto de alguien muy rico lo identifica, aunque la base no tenga su nombre. Hay tres formas de cambiarlo:

| Método | Qué se hace | Qué se conserva | Qué se pierde |
|:--|:--|:--|:--|
| Tope | Todo lo que pasa de un límite queda en "más de 10 000" | Mediana y cuantiles bajos | Promedio y desigualdad |
| Promedio de grupos | Se ordena, se arman grupos de 3 y cada uno recibe su promedio | El promedio general | Parte de la variación |
| Intercambio | Se cambian valores entre personas con ingresos cercanos | Toda la distribución del ingreso | La relación con lo demás |

**La cuenta del segundo es la división de siempre:** la variación total es la que hay dentro de los grupos más la que hay entre ellos. Al reemplazar por promedios, la de adentro desaparece:
:::anota
$$\n{1}{\text{total}}-\n{2}{\text{dentro}}=\text{lo que queda}$$
1 abajo | variación original
2 arriba | se borra
:::
Por eso los grupos se arman con valores parecidos: lo de adentro es poco.

## Un ejemplo resuelto
Nueve ingresos inventados, en soles, ya ordenados y en grupos de tres:

| Grupo | Ingresos | Se entrega |
|:--|:--|--:|
| 1 | 900, 1000, 1100 | 1000 |
| 2 | 2000, 2100, 2500 | 2200 |
| 3 | 4000, 5000, 12 000 | 7000 |

El promedio general es 3400 antes y después. El de 12 000 ya no se distingue.
:::anota
$$\n{1}{3311}\;\to\;\n{2}{2592}$$
1 abajo | desviación de los nueve
2 abajo | desviación que queda
:::
**La desviación baja 22 %, casi toda por el tercer grupo.** Quien calcule la desigualdad con estos datos la verá menor de lo que es. Si alguien va a estudiar eso, conviene otro método.

## Problemas
### Valor que se entrega
Tres personas ganan 800, 950 y 1250 soles, y forman un grupo. ¿Qué valor recibe cada una?
:::respuesta 1000 0.01 soles
Correcto.
:::
:::si 950
Es la mediana. También se usa a veces, pero no conserva el promedio general.
:::
:::pista
Promedio de los tres.
:::
:::solución
$3000/3=1000$.
:::
### Desviación que queda
La varianza de una variable es 100. Dentro de los grupos hay 36. ¿Cuál es la desviación después de reemplazar por promedios?
:::respuesta 8 0.001
Correcto.
:::
:::si 64
Es la varianza que queda. Falta la raíz.
:::
:::si 4
Restaste las desviaciones. Se restan las varianzas.
:::
:::pista
Queda $100-36$.
:::
:::solución
$\sqrt{64}=8$, en vez de 10.
:::
### Intercambio de ingresos
Se intercambiaron ingresos al azar entre todas las personas de la base. El promedio y la distribución quedaron iguales. ¿Para qué ya no sirve?
:::opciones
- Para relacionar el ingreso con la educación :: Correcto. Cada persona tiene el ingreso de otra. La relación se borró.
- Para calcular el ingreso mediano :: Los valores son los mismos, solo cambiaron de fila.
- Para nada, se perdió todo :: Las cuentas de una sola variable siguen bien.
:::
:::pista
¿Qué se conserva si se barajan los valores?
:::
:::solución
Por eso se intercambia solo entre personas parecidas: mismo sector, educación y zona.
:::

## Cuándo no vale
- **No se avisa.** Quien recibe la base tiene que saber qué variables se cambiaron y cómo. Si no, creerá que halló algo.
- **Se cambia una variable y se deja otra que la delata,** como el impuesto pagado junto al ingreso.
- **Los totales tienen que cuadrar** con una cifra publicada. El tope los rompe.

## En R
```r
ing <- c(900, 1000, 1100, 2000, 2100, 2500, 4000, 5000, 12000)
g <- rep(1:3, each = 3); nuevo <- ave(ing, g)
desv <- function(x) sqrt(mean((x - mean(x))^2))
c(mean(ing), mean(nuevo)); round(c(desv(ing), desv(nuevo)))   # 3400 y 3400; 3311 y 2592
```

## Para el informe
"El ingreso se entrega como el promedio de grupos de tres personas con ingresos parecidos. Los promedios coinciden con los del informe. No se recomienda usar esta base para medir desigualdad."

## Dónde leerlo
El capítulo de métodos de la <a href="https://sdcpractice.readthedocs.io/en/latest/anon_methods.html" target="_blank" rel="noreferrer">guía de Benschop y Welch</a> explica cada uno, qué conserva y cómo hacerlo en R. En inglés.
