---
en: area and volume in charts, pictograms, proportional ink
simbolos: []
alias: [gráfico de burbujas, pictograma, dibujos proporcionales, tinta proporcional, burbujas, área proporcional, gráfico en tres dimensiones, 3D, bubble chart]
preguntas: ["¿De qué tamaño hago el círculo?", "¿Por qué el dibujo se ve cuatro veces más grande?"]
respuesta: "El ojo compara la superficie pintada. Si un valor es el doble, el área debe ser el doble, y el radio solo 1.41 veces. Agrandar el dibujo entero exagera."
formula: |
  $$\frac{\n{1}{r_2}}{r_1}=\n{2}{\sqrt{\frac{x_2}{x_1}}}$$
  1 arriba | el radio del segundo círculo
  2 abajo | la raíz del cociente entre los valores
  lee | el radio crece como la raíz de lo que crece el valor.
figura: areas-dibujo
confunde:
  - [grafico, "Ahí la barra engaña si no empieza en cero. Aquí empieza bien, pero se agranda a lo ancho además de a lo alto."]
---
## La idea
Un informe muestra dos casas dibujadas: la de este año es el doble de alta que la del año pasado, porque se construyó el doble. Pero al agrandar el dibujo también creció a lo ancho. Ocupa **cuatro veces** más papel, y eso es lo que se ve.

**La regla es una sola:** la cantidad de tinta va en proporción al número.

| Se dibuja con | Si el valor es el doble | Se multiplica por |
|:--|:--|--:|
| Barra del mismo ancho | El largo | 2 |
| Círculo o cuadrado | El radio o el lado | 1.41 |
| Cubo o dibujo en relieve | El lado | 1.26 |

**Aun bien hecho, un área se lee mal.** Se compara peor que un largo, y la mayoría queda corta: a un círculo del doble de área lo siente menos que doble. Por eso el círculo lleva el número escrito.

**Los gráficos en relieve** agregan un problema: lo que está adelante tapa y parece más grande. No aportan ningún dato.

**Un pictograma honesto** repite el mismo dibujo: una casita por cada 100 casas. Se cuentan, y ninguna cambia de tamaño.

## Un ejemplo resuelto
Una región atendió a 2000 familias y otra, a 8000. Se dibujan con círculos. El primero tiene 1 centímetro de radio.
:::anota
$$\sqrt{\frac{8000}{2000}}=\sqrt{\n{1}{4}}=\n{2}{2}$$
1 abajo | cuatro veces más familias
2 arriba | centímetros de radio
:::

Con un radio de 4 centímetros, el segundo círculo tendría 16 veces el área del primero. El lector vería dieciséis, y son cuatro.

## Problemas
### Radio de un círculo
Una ciudad tiene 9 veces la población de otra. ¿Cuántas veces mayor debe ser el radio de su círculo?
:::respuesta 3 0.01
Correcto. El área es 9 veces mayor.
:::
:::si 9
Con ese radio el área es 81 veces mayor.
:::
:::si 4.5
Dividiste entre 2. La operación que deshace un cuadrado es la raíz.
:::
:::pista
El área crece con el cuadrado del radio.
:::
:::solución
$\sqrt9=3$.
:::
### Dibujo agrandado
Una moneda dibujada pasa de 2 a 6 centímetros de alto, sin deformarse, para mostrar que el gasto se triplicó. ¿Cuántas veces más superficie ocupa?
:::respuesta 9 0.05
Correcto. Triplicar se ve como nueve.
:::
:::si 3
Eso crece el alto. El ancho también se triplicó.
:::
:::pista
¿Cuánto creció el ancho?
:::
:::solución
$3\cdot3=9$. Para que se vea el triple, el alto debía ser $2\sqrt3=3.5$ centímetros.
:::
### Burbujas con programa
Un programa pide "tamaño" para las burbujas y no aclara si es radio o área. ¿Cómo se averigua?
:::opciones
- Se dibujan un 1 y un 4: si el segundo mide el doble de ancho, usa el área :: Correcto. Si mide cuatro veces más de ancho, usa el radio y hay que darle la raíz.
- Se supone que usa el área, porque es lo correcto :: Muchos lo hacen y otros no. Se comprueba en un minuto.
- No importa: el orden se mantiene igual :: El orden sí. La proporción, que es lo que se ve, no.
:::
:::pista
Inventa dos números de los que sepas la respuesta.
:::
:::solución
En R, `symbols()` y `cex` usan el radio. `scale_size_area()` de `ggplot2` usa el área y hace que el cero no se vea.
:::

## Cuándo no vale
- **Si los valores se parecen mucho,** 48 y 52, en círculos no se distinguen. Una barra o un punto, sí.
- **Con negativos,** no hay área que los represente. Se necesita otro color o una barra.
- **Un mapa pintado también engaña con el área:** un distrito enorme y vacío pesa más a la vista que uno chico y lleno de gente. Mira [[mapas-coropletas|mapa de colores por zona]].

## En R
```r
x <- c(2000, 8000); r <- sqrt(x / x[1]); rbind(radio = r, area = r^2)    # radio 1 y 2, área 1 y 4
symbols(c(1, 6), c(0, 0), circles = r, inches = FALSE, asp = 1, xlab = "", ylab = "")
```

## Para el informe
En la nota: "El área de cada círculo es proporcional al número de familias". Y el número, escrito dentro o al lado.

## Dónde leerlo
<a href="https://clauswilke.com/dataviz/proportional-ink.html" target="_blank" rel="noreferrer">Fundamentals of Data Visualization, capítulo 17</a>, de Claus Wilke, en inglés: el principio de la tinta proporcional. El <a href="https://clauswilke.com/dataviz/no-3d.html" target="_blank" rel="noreferrer">capítulo 26</a> trata los gráficos en relieve.
