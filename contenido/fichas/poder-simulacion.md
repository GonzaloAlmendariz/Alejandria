---
en: power by simulation
simbolos: []
alias: [poder por simulación, power by simulation, simular el poder, DeclareDesign, simulación de un diseño, cálculo de poder con simulación]
preguntas: ["Mi diseño no está en ninguna calculadora. ¿Cómo calculo la muestra?", "¿Cómo sé si mi análisis da falsas alarmas?"]
respuesta: "Se inventan mil estudios iguales al que se hará, con un efecto conocido, y se analizan como el verdadero. El poder es la parte que lo detecta."
formula: |
  $$\text{poder}=\frac{\n{1}{831}}{\n{2}{2000}}=42\,\%$$
  1 arriba | estudios inventados que detectan el efecto
  2 abajo | estudios inventados
  lee | ochocientos treinta y uno entre dos mil es cuarenta y dos por ciento.
figura: poder-simulacion
confunde:
  - [comprobar-modelo, "Allí se comprueba un modelo ya ajustado contra los datos. Aquí todavía no hay datos: se ensaya el plan."]
  - [simulacion-montecarlo, "Es la misma herramienta. Allí se simula una cifra incierta y aquí, el estudio completo."]
---
## La idea
Las calculadoras de muestra cubren casos simples. Un estudio de verdad tiene aulas de distinto tamaño, gente que se pierde, un ajuste por la medición inicial. **En lugar de buscar la fórmula, se ensaya el estudio en la computadora.**

1. **Inventar el mundo.** Cuántas personas, cómo varían, cuánto se parecen las de un mismo colegio, y un efecto que se fija.
1. **Hacer el estudio.** Sortear y medir como se hará en el campo.
1. **Analizar** con el mismo código que se usará después.
1. **Repetir** mil veces y contar cuántas veces se detecta el efecto.

:::anota
$$\text{margen}=1.96\sqrt{\frac{\n{1}{P(1-P)}}{\n{2}{\text{simulaciones}}}}$$
1 arriba | $P$ es el poder que salió
2 abajo | mil dan unos 3 puntos
:::

**Se hace también con efecto cero.** Ahí debe dar 5 %. Si da mucho más, el análisis produce falsas alarmas y ese poder no vale nada.

## Un ejemplo resuelto
Veinte colegios con 25 alumnos, la mitad en el programa. Un efecto de 0.3 desviaciones. Los alumnos de un colegio se parecen, con [[icc|correlación]] de 0.1. Dos análisis de los mismos 2000 estudios inventados:

| Análisis | Con efecto de 0.3 | Con efecto cero |
|:--|--:|--:|
| Como 500 alumnos sueltos | 78 % | 28 % |
| Con el promedio de cada colegio | 42 % | 6 % |

:::anota
$$\n{1}{78\,\%}\quad\text{y}\quad\n{2}{28\,\%}$$
1 abajo | parece un gran estudio
2 abajo | y ve efectos donde no los hay
:::

**El primer análisis parece mejor y está mal.** Sin la columna de efecto cero nadie lo notaría. El segundo es honesto: con 20 colegios el estudio es chico, y conviene saberlo antes de salir al campo.

## Problemas
### Margen de una simulación
De 1000 estudios inventados, 780 detectan el efecto. ¿Cuál es el margen de error de ese 78 %, con 95 % de confianza?
:::respuesta 2.57 0.05 puntos
Correcto.
:::
:::si 1.31
Ese es el error estándar. Falta multiplicar por 1.96.
:::
:::pista
$1.96\sqrt{0.78\cdot0.22/1000}$.
:::
:::solución
$1.96\cdot0.0131=0.0257$. El poder está entre 75 % y 81 %. Para decidir, alcanza.
:::
### Detecciones con efecto cero
Se simulan 2000 estudios con efecto cero y un análisis correcto, con el límite de 5 %. ¿Cuántos se espera que detecten algo?
:::respuesta 100 0
Correcto.
:::
:::si 0
Aun sin efecto, una de cada veinte veces el azar pasa el límite.
:::
:::pista
$0.05\cdot2000$.
:::
:::solución
Cien falsas alarmas. Si salieran 560, como en el primer análisis del ejemplo, algo está mal.
:::
### Un solo efecto
Un equipo simula su estudio con un efecto de 0.5 porque "es lo que esperamos". Da 95 % de poder. ¿Qué falta?
:::opciones
- Probar con efectos más chicos, sobre todo el menor que importaría :: Correcto. El poder depende casi entero del efecto que se supuso.
- Repetir con más simulaciones :: Afina el decimal de una pregunta mal elegida.
- Nada: 95 % es muy alto :: Con un efecto de 0.2 el mismo estudio podría tener 30 %.
:::
:::pista
¿Quién eligió el 0.5?
:::
:::solución
Se muestra una curva: poder según el efecto. Y se marca el menor efecto que cambiaría una decisión.
:::

## Cuándo no vale
- **El mundo inventado es una apuesta.** Si los colegios se parecen más de lo que se supuso, el poder real es menor.
- **No reemplaza pensar el diseño.** Un poder de 95 % para una comparación sesgada es seguridad en un error.
- **Hay que mirar también el sesgo:** el promedio de los efectos estimados contra el que se inventó.

## En R
```r
estudio <- function(efecto) {
  colegio <- rep(1:20, each = 25); programa <- rep(0:1, each = 250)
  y <- efecto * programa + rnorm(20, sd = sqrt(0.1))[colegio] + rnorm(500, sd = sqrt(0.9))
  media <- tapply(y, colegio, mean); grupo <- rep(0:1, each = 10)
  c(sueltos = summary(lm(y ~ programa))$coef[2, 4], colegios = summary(lm(media ~ grupo))$coef[2, 4]) < 0.05
}
set.seed(1)
round(100 * rowMeans(replicate(2000, estudio(0.3))))    # 78 y 42
round(100 * rowMeans(replicate(2000, estudio(0))))      # 28 y 6
```

## Para el informe
"El poder se calculó con 2000 simulaciones del estudio completo. Con 20 colegios y un efecto de 0.3 desviaciones es de 42 %. Con efecto cero, el análisis da falsas alarmas en 6 % de los casos."

## Dónde leerlo
Macartan Humphreys resume en <a href="https://macartan.github.io/slides/202211_declaredesign_and_power.html" target="_blank" rel="noreferrer">unas láminas</a> cómo describir un diseño para simularlo, y por qué mirar solo el poder engaña. En inglés.
