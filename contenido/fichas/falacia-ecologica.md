---
en: ecological fallacy, ecological inference
simbolos: []
alias: [falacia ecológica, inferencia ecológica, correlación ecológica, datos agregados, ecological fallacy, método de los límites]
preguntas: ["En los distritos con más migrantes se gana más. ¿Ganan más los migrantes?", "¿Puedo saber cómo votó un grupo con los datos de las mesas?"]
respuesta: "Lo que se ve entre zonas no vale para las personas. Los distritos con más migrantes pueden ganar más sin que los migrantes ganen más."
formula: |
  $$\n{1}{\frac{m-(1-g)}{g}}\le\n{2}{p_g}\le\n{3}{\frac{m}{g}}$$
  1 abajo | si todos los demás lo tuvieran
  2 arriba | la proporción dentro del grupo
  3 abajo | si nadie más lo tuviera
  lee | la proporción dentro del grupo está entre m menos uno menos g, sobre g, y m sobre g.
figura: falacia-ecologica
confunde:
  - [zonas-trazadas, "Ahí cambia el resultado al cambiar los límites. Aquí los límites quedan fijos y el error es hablar de personas con datos de zonas."]
---
## La idea
Un cuadro por distritos dice que donde hay más migrantes los ingresos son mayores. Es tentador concluir que los migrantes ganan más. También puede ser que se muden a los lugares donde ya se gana bien, y que ellos ganen menos.

**Un caso real.** En 1950 el sociólogo William Robinson usó el censo de Estados Unidos de 1930. Entre los estados, la correlación entre tener más extranjeros y más gente que sabía leer era 0.53. Entre las personas era −0.11: el signo contrario. Los extranjeros vivían en los estados con mejores escuelas.

**Qué se puede decir con datos de zonas.** Si solo se conocen los totales, hay **límites** seguros. Con $g$ la parte que ocupa el grupo y $m$ la parte de todos que tiene la característica:
- como mucho, todos los casos son del grupo: $m/g$, sin pasar de 1;
- como poco, los demás la tienen todos: $(m-(1-g))/g$, sin bajar de 0.

Entre esos límites los datos no dicen nada. Los métodos que dan un número exacto agregan un supuesto, por lo general que el grupo se comporta igual en todas las zonas. En el caso de los migrantes eso es falso.

## Un ejemplo resuelto
Nueve personas inventadas, en tres distritos. El primer número son sus años de estudio por encima de la primaria y el segundo, su satisfacción con el municipio, de 1 a 7:

| Distrito | Personas | Promedios |
|:--|:--|:--|
| A | (1, 3), (2, 2), (3, 1) | 2 y 2 |
| B | (3, 5), (4, 4), (5, 3) | 4 y 4 |
| C | (5, 7), (6, 6), (7, 5) | 6 y 6 |

- **Entre distritos** la correlación es 1: más estudio, más satisfacción.
- **Dentro de cada distrito** es −1: quien estudió más está menos satisfecho.
- **Con las nueve personas juntas** es 0.6.

Las tres están bien calculadas. Si la municipalidad C educa más a sus vecinos, el cuadro por distritos le promete más satisfacción, y adentro pasa lo contrario.

## Problemas
### Límite superior
En un distrito, la mitad de los hogares es rural y 30 % no tiene agua. ¿Cuál es el mayor porcentaje posible de hogares rurales sin agua?
:::respuesta 60 %
Correcto.
:::
:::si 30
Eso supone que lo rural y lo urbano están igual.
:::
:::si 15
Multiplicaste. Ese es el porcentaje de hogares que son rurales y no tienen agua, si las dos cosas no se relacionan.
:::
:::pista
Imagina que todos los hogares sin agua son rurales.
:::
:::solución
$0.30/0.50=0.60$. El menor posible es 0, porque los sin agua podrían ser todos urbanos.
:::
### Límite inferior
En otro distrito, 80 % de los hogares es rural y 40 % no tiene agua. ¿Cuál es el menor porcentaje posible de rurales sin agua?
:::respuesta 25 %
Correcto.
:::
:::si 0
No alcanza: los urbanos son solo 20 % y hay 40 % sin agua. La mitad tiene que ser rural.
:::
:::si 50
Ese es el mayor posible.
:::
:::pista
Supón que ningún hogar urbano tiene agua.
:::
:::solución
De los 40 puntos, 20 pueden ser urbanos. Los otros 20 son rurales: $20/80=0.25$.
:::
### Frase para un informe
Los distritos con más hogares con internet tienen mejores notas. ¿Qué se puede escribir?
:::opciones
- "Los distritos con más internet tienen mejores notas en promedio" :: Correcto. Habla de distritos, que es lo que se midió.
- "Los alumnos con internet sacan mejores notas" :: Habla de alumnos, y no hay datos de alumnos.
- "Dar internet sube las notas" :: Agrega dos saltos: de zonas a personas y de relación a causa.
:::
:::pista
¿Cuál es la unidad de los datos?
:::
:::solución
Si la frase que interesa es la segunda, hay que conseguir una base de alumnos.
:::

## Cuándo no vale
- **Si la conclusión es sobre zonas,** no hay falacia. "Los distritos con más postas tienen menos muertes" es una frase sobre distritos.
- **El error contrario también existe.** Lo que pasa entre personas no siempre pasa entre países.
- **Con límites muy cerrados,** los datos de zonas alcanzan. Pasa cuando casi todos son del grupo, o casi nadie.
- **Con datos de personas y zonas a la vez,** se separan los dos efectos: [[multinivel|modelos multinivel]].

## En R
```r
d <- data.frame(z = rep(c("A", "B", "C"), each = 3), x = c(1:3, 3:5, 5:7), y = c(3:1, 5:3, 7:5))
m <- aggregate(cbind(x, y) ~ z, d, mean)
c(zonas = cor(m$x, m$y), personas = cor(d$x, d$y))                       # 1 y 0.6
sapply(split(d, d$z), function(s) cor(s$x, s$y))                         # -1 -1 -1
limites <- function(g, m) c(max(0, (m - (1 - g)) / g), min(1, m / g))
limites(.5, .3); limites(.8, .4)                                         # 0 0.6; 0.25 0.5
```

## Para el informe
"Los datos son por distrito y no permiten decir qué hogares carecen de agua. Con los totales, entre 25 y 50 % de los hogares rurales no la tiene. Para saberlo con precisión hace falta una encuesta."

## Dónde leerlo
<a href="https://www.stat.berkeley.edu/~census/549.pdf" target="_blank" rel="noreferrer">Ecological inference and the ecological fallacy</a>, de David Freedman, en inglés: el caso de Robinson, los límites y por qué fallan los métodos que prometen un número exacto.
