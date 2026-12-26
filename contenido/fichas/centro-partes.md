---
en: compositional center, closed geometric mean
simbolos: []
alias: [centro composicional, media geométrica de porcentajes, compositional center, promedio de repartos, reparto típico]
preguntas: ["¿Cómo promedio repartos de varios hogares?", "¿Por qué hay dos promedios del uso del tiempo?"]
respuesta: "El promedio común de los porcentajes sirve para casi todo y suma 100. Si se trabaja con razones entre partes, se usa la media geométrica y se ajusta a 100."
confunde:
  - [tres-medias, "Allí están las tres medias de una sola cantidad. Aquí se promedia un reparto entero, y hay que ajustarlo a 100."]
  - [volver-logaritmo, "Es el mismo paso atrás del logaritmo, hecho en cada parte."]
---
## La idea
Hay tres promedios de un reparto, y contestan preguntas distintas:

1. **Sumar los soles de todos y dividir.** Describe el gasto del país. Pesan más los hogares que gastan más.
1. **Promediar los porcentajes.** Describe al hogar promedio. Cada hogar cuenta uno.
1. **Media geométrica ajustada.** Es el centro cuando se trabaja con razones, porque respeta "cuántas veces es una parte de la otra".

La tercera se calcula parte por parte, y se divide entre la suma:
:::anota
$$\n{1}{c_j}=\frac{\n{2}{g_j}}{g_1+\dots+g_k}$$
1 abajo | parte $j$ del centro
2 arriba | su media geométrica
:::
Aquí $k$ es el número de partes, y $g_j$ multiplica la parte $j$ de los $h$ hogares y saca la raíz de orden $h$.

**Los tres suman 100.** No se mezclan en una misma tabla.

## Un ejemplo resuelto
Dos hogares inventados:

| | Comida | Vivienda | Otros |
|:--|--:|--:|--:|
| Hogar 1 | 90 | 5 | 5 |
| Hogar 2 | 40 | 40 | 20 |
| Promedio común | 65 | 22.5 | 12.5 |
| Media geométrica | 60 | 14.1 | 10 |
| **Ajustada a 100** | **71.3** | **16.8** | **11.9** |

Para la comida, $\sqrt{90\cdot40}=60$. Las tres suman 84.1, y
:::anota
$$\frac{\n{1}{60}}{\n{2}{84.1}}=71.3\,\%$$
1 arriba | media geométrica
2 abajo | suma de las tres
:::
La comida es 18 veces la vivienda en un hogar e igual en el otro. En el centro es $\sqrt{18\cdot1}=4.2$ veces, y $71.3/16.8=4.2$. **El promedio común da 2.9.**

Si el informe dice "los hogares gastan en promedio 65 % en comida", el correcto es el promedio común.

## Problemas
### Centro de dos razones
En un hogar la comida es 9 veces la vivienda. En otro, son iguales. ¿Cuántas veces es en el centro geométrico?
:::respuesta 3 0.001 veces
Correcto.
:::
:::si 5
Es el promedio común de las razones.
:::
:::pista
$\sqrt{9\cdot1}$.
:::
:::solución
$\sqrt9=3$.
:::
### Ajuste a 100
Las medias geométricas de tres partes son 30, 20 y 10. ¿Qué porcentaje le toca a la primera en el centro?
:::respuesta 50 0.001 %
Correcto.
:::
:::si 30
Falta ajustar: las tres suman 60, no 100.
:::
:::pista
$30/60$.
:::
:::solución
$30/(30+20+10)=50\,\%$.
:::
### Promedio para un ministerio
Un ministerio pregunta qué parte de todo el gasto de los hogares del país va a medicinas. ¿Qué promedio se usa?
:::opciones
- Soles en medicinas de todos entre soles de todos :: Correcto. La pregunta es por el gasto del país.
- Promedio de los porcentajes de cada hogar :: Describe al hogar promedio, y pesa igual a quien gasta poco.
- Media geométrica ajustada :: No da el gasto de nadie. Sirve para trabajar con razones.
:::
:::pista
¿La unidad es el hogar o el sol?
:::
:::solución
Con una encuesta, es un [[razon|cociente de dos totales]].
:::

## Cuándo no vale
- **Hay ceros.** Una sola parte en cero deja en cero su media geométrica: [[cero-partes]].
- **El lector no conoce la media geométrica.** Se presenta el promedio común y la otra va en el anexo.
- **Se compara con otro estudio.** Primero se mira cuál de los tres usó.

## En R
```r
g <- rbind(c(90, 5, 5), c(40, 40, 20))
colMeans(g)                                         # 65, 22.5 y 12.5
geo <- exp(colMeans(log(g))); round(100 * geo / sum(geo), 1)   # 71.3, 16.8 y 11.9
```

## Para el informe
"Los porcentajes son el promedio simple entre hogares. Cada hogar cuenta igual, gaste mucho o poco."

## Dónde leerlo
El <a href="https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0139984" target="_blank" rel="noreferrer">estudio de Sebastien Chastin y otros</a> usa la media geométrica ajustada para describir las 24 horas del día. En inglés.
