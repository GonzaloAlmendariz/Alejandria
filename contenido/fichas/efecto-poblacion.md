---
en: generalized estimating equations, population-averaged effect, marginal model
simbolos: []
alias: [GEE, generalized estimating equations, ecuaciones de estimación generalizadas, efecto promedio poblacional, population averaged, modelo marginal, efecto marginal poblacional, correlación de trabajo, working correlation]
preguntas: ["¿GEE o modelo multinivel?", "¿Por qué los dos modelos dan momios distintos?"]
respuesta: "Con respuestas de sí o no, el efecto en una persona y el de la población son números distintos. El multinivel da el primero y GEE el segundo."
formula: |
  $$\n{1}{9}\;\text{y}\;\n{2}{2.9}$$
  1 arriba | veces que crecen los momios de cada persona
  2 abajo | veces que crecen los de la población
  lee | nueve veces en cada persona, dos punto nueve en la población.
figura: efecto-poblacion
confunde:
  - [multinivel, "Compara a una persona consigo misma, o a dos del mismo grupo. GEE compara a la población con el cambio y sin él."]
  - [coeficientes-logit, "Es la misma causa: en los momios, promediar grupos distintos acerca el efecto a 1. Ahí aparece al agregar variables."]
---
## La idea
Se visita a las mismas personas varias veces y se les pregunta si usan mosquitero. Las respuestas de una persona se parecen entre sí, y eso hay que tenerlo en cuenta. Hay dos caminos.

- **Modelo multinivel.** Cada persona tiene su punto de partida. El coeficiente dice qué cambia **en una persona**.
- **GEE.** No modela a cada persona. El coeficiente dice qué cambia en el **porcentaje de la población.** Lo que se repite se usa solo para calcular bien el margen de error.

**Con una recta los dos coinciden.** El promedio de las subidas es la subida del promedio. **Con momios no,** porque la curva se aplana cerca de 0 y de 100 %. Quien ya casi siempre lo usa no puede subir mucho, por fuerte que sea el efecto en sus momios.

| La pregunta | Modelo |
|:--|:--|
| ¿Cuánto cambia la probabilidad de esta paciente? | Multinivel |
| ¿Cuánto subirá el uso en la región? | GEE, o el efecto promedio del multinivel |
| ¿Cuánto varían las personas entre sí? | Multinivel |

**La ventaja de GEE.** Pide decir cómo se parecen las respuestas de una persona, la "correlación de trabajo". Si se dice mal, el coeficiente sigue siendo válido y el margen también, con muchas personas.

## Un ejemplo resuelto
Dos clases de personas en partes iguales. Sin charla, unas usan mosquitero el 10 % de las noches y otras el 90 %. La charla multiplica por 9 los momios de cada una. Son datos inventados.

| | Sin charla | Momios | Por 9 | Con charla |
|:--|--:|--:|--:|--:|
| Clase 1 | 10 % | 0.11 | 1 | 50 % |
| Clase 2 | 90 % | 9 | 81 | 98.8 % |
| **Población** | **50 %** | **1** | | **74.4 %** |

:::anota
$$\frac{\n{1}{0.744/0.256}}{\n{2}{0.5/0.5}}=2.9$$
1 arriba | momios de la población, con charla
2 abajo | sin charla
:::

**En cada persona, 9. En la población, 2.9.** No hay ningún error. En un informe para la región sirve lo segundo, y mejor en puntos: de 50 a 74 %.

## Problemas
### La población después
Dos clases de personas en partes iguales. Con el programa, el 80 % de unas y el 40 % de las otras asiste. Sin programa eran 50 y 10 %. ¿Cuántos puntos sube la población?
:::respuesta 30 0.2 puntos
Correcto.
:::
:::si 60
Sumaste las dos subidas. La población sube el promedio de ellas.
:::
:::si 100
Ese es el aumento relativo, de 30 a 60 %.
:::
:::pista
Promedia las dos clases antes y después.
:::
:::solución
De $(50+10)/2=30$ a $(80+40)/2=60$: 30 puntos. En puntos, promediar primero o restar primero da lo mismo.
:::
### Momios de la población
La población pasa de 50 a 75 %. ¿Por cuánto se multiplican sus momios?
:::respuesta 3 0.03 veces
Correcto.
:::
:::si 1.5
Esa es la división entre los porcentajes.
:::
:::si 25
Esos son los puntos que sube.
:::
:::pista
Los momios de 75 % son $0.75/0.25$.
:::
:::solución
$3/1=3$. En cada persona el número es mayor, si las personas son distintas entre sí.
:::
### Cuál se informa
Un multinivel da momios de 4.1, y un GEE de los mismos datos, 2.3. El Ministerio pregunta cuánto subirá la cobertura nacional. ¿Qué se responde?
:::opciones
- El cambio en puntos del porcentaje nacional :: Correcto. Los dos modelos pueden dar esa cifra, y coinciden bastante.
- 4.1, porque es el mayor :: Vale para una persona. La cobertura sube menos que eso.
- Que hay que revisar los datos :: Se espera que sean distintos. Lo raro sería que coincidieran.
:::
:::pista
¿La pregunta es sobre una persona o sobre el país?
:::
:::solución
El 2.3 responde en momios, que casi nadie lee bien. Se pasa a puntos con [[efecto-promedio]].
:::

## Cuándo no vale
- **Con pocos grupos,** menos de unos 40, el margen de GEE sale angosto. Hay correcciones.
- **Si la gente abandona según cómo le iba,** GEE se tuerce antes que el multinivel. Necesita que falten al azar.
- **No dice cuánto varían las personas** ni permite predecir la de una en particular.
- **Con un resultado numérico y una recta,** la diferencia desaparece y se elige por comodidad.

## En R
```r
F <- plogis; L <- qlogis
antes <- c(.1, .9); con <- F(L(antes) + log(9))
round(100 * con, 1); round(100 * mean(con), 1)                       # 50 y 98.8; 74.4
o <- function(p) p / (1 - p); round(o(mean(con)) / o(mean(antes)), 1)   # 2.9
# geepack::geeglm(usa ~ charla, id = persona, family = binomial, corstr = "exchangeable")
# lme4::glmer(usa ~ charla + (1 | persona), family = binomial)
```

## Para el informe
"El uso sube de 50 a 74 % en el conjunto de la población. El modelo considera que cada persona fue entrevistada varias veces."

## Dónde leerlo
<a href="https://m-clark.github.io/clustered-data/gee.html" target="_blank" rel="noreferrer">Michael Clark</a> compara GEE con otras maneras de tratar datos agrupados. En inglés.
