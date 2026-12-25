---
en: process tracing
simbolos: ["P(H|E)", s, q, p]
alias: [rastreo de procesos, seguimiento de procesos, process tracing, prueba del aro, pistola humeante, hoop test, smoking gun]
preguntas: ["Tengo un solo caso, ¿cómo sé si una explicación es la correcta?", "¿Qué evidencia prueba algo y cuál solo lo sugiere?"]
respuesta: "Estudia un solo caso a fondo. Cada pista vale según qué tan probable sería encontrarla si la explicación es cierta y si no lo es."
formula: |
  $$P(H\mid E)=\frac{\n{1}{p}\,\n{2}{s}}{p\,s+(1-p)\,\n{3}{q}}$$
  1 arriba | cuánto creías en la explicación antes de buscar
  2 arriba | probabilidad de hallar la pista si es cierta
  3 abajo | probabilidad de hallarla si es falsa
  lee | la probabilidad de la explicación, dado que apareció la pista.
figura: rastreo-procesos
confunde:
  - [condicional, "Es el teorema de Bayes con otros nombres: la explicación ocupa el lugar de A y la pista, el de B."]
  - [contribucion, "**\"Reunir muchas pruebas a favor es suficiente.\"** Es falso. Diez pistas que aparecerían igual con la explicación contraria no aportan nada. El análisis de contribución ordena todo el argumento; el rastreo juzga cada pista."]
---
## La idea
Una ONG dice que su informe hizo cerrar una fábrica que contaminaba. Es un solo caso y no hay otro para comparar. Sí hay pistas: fechas, correos, actas, entrevistas.

El **rastreo de procesos** (*process tracing*) trata las pistas como en una investigación policial. Ante cada una hace dos preguntas:

- $s$ | **Si la explicación es cierta,** ¿qué tan probable es encontrar esta pista? |
- $q$ | **Si es falsa,** ¿qué tan probable es encontrarla de todas formas? |
- $p$ | **Cuánto creías** en la explicación antes de buscar. |
- $H$ y $E$ | **La explicación y la pista.** Vienen del inglés *hypothesis* y *evidence*. |

Lo que importa es la diferencia entre $s$ y $q$. Si son iguales, la pista no enseña nada, aunque sea vistosa.

### Los cuatro tipos de prueba
| Prueba | Si aparece la pista | Si no aparece | Ejemplo |
|---|---|---|---|
| Aro | La explicación sigue en pie | Queda casi descartada | El informe se publicó antes del cierre |
| Pistola humeante | Queda casi confirmada | Casi no cambia | Un acta donde el ministro cita el informe al ordenar el cierre |
| Doblemente decisiva | Confirma y descarta las demás | Descarta | Un video de la reunión completa donde se decidió |
| Paja al viento | Suma un poco | Resta un poco | El ministro estuvo en la presentación del informe |

El nombre del aro viene de saltar por él: hay que pasarlo para seguir, y pasarlo no gana nada por sí solo.

## Un ejemplo resuelto
Antes de buscar, la explicación de la ONG parece tan probable como la contraria: $p=0.5$.

**Prueba del aro.** El informe tendría que haber llegado al ministerio antes del cierre. Si la explicación es cierta, casi seguro hay cargo de recepción, $s=0.95$. Si es falsa, también puede haberlo, $q=0.60$. El cargo aparece:
:::anota
$$\frac{0.5\cdot\n{1}{0.95}}{0.5\cdot0.95+0.5\cdot\n{2}{0.60}}=\n{3}{0.61}$$
1 arriba | casi seguro, si es cierta
2 abajo | bastante probable aunque sea falsa
3 arriba | subió poco: de 0.50 a 0.61
:::
**Pistola humeante.** Se busca un acta que cite el informe. Aunque la explicación sea cierta, puede no haber quedado escrito, $s=0.30$. Si es falsa, es muy raro que exista, $q=0.03$. El acta aparece, y ahora se parte de 0.61:
$$\frac{0.61\cdot0.30}{0.61\cdot0.30+0.39\cdot0.03}=0.94$$
Si el acta no hubiera aparecido, la probabilidad habría bajado solo a 0.53. No encontrar algo que rara vez queda escrito dice poco.

Los números son juicios, no mediciones. Escribirlos obliga a decir cuánto vale cada pista **antes** de saber si aparece, y permite que otra persona los discuta.

## Problemas
### Pista que aparece en los dos casos
Una entrevista favorable del director del proyecto es igual de probable si la explicación es cierta o si es falsa: 0.9 en ambos casos. Creías en la explicación con 0.4. ¿Cuánto crees después de la entrevista?
:::respuesta 0.4
Correcto. No cambió nada.
:::
:::si 0.9
Esa es la probabilidad de la pista, no la de la explicación.
:::
:::si 0.36
Falta dividir entre la probabilidad total de encontrar la pista.
:::
:::pista
$s$ y $q$ son iguales.
:::
:::solución
$\dfrac{0.4\cdot0.9}{0.4\cdot0.9+0.6\cdot0.9}=\dfrac{0.36}{0.9}=0.4$. Quien dirige el proyecto lo elogiaría en los dos casos.
:::
### Prueba del aro que falla
Partes de $p=0.5$. Con una prueba del aro de $s=0.95$ y $q=0.60$, la pista **no aparece**. ¿Cuál es la nueva probabilidad? Usa dos decimales.
:::respuesta 0.11 0.005
Correcto. La explicación queda casi descartada.
:::
:::si 0.61
Ese es el resultado si la pista aparece.
:::
:::si 0.05
Esa es la probabilidad de no hallarla si la explicación es cierta. Falta compararla con el caso contrario.
:::
:::pista
Usa $1-s=0.05$ y $1-q=0.40$.
:::
:::solución
$\dfrac{0.5\cdot0.05}{0.5\cdot0.05+0.5\cdot0.40}=\dfrac{0.025}{0.225}=0.11$.
:::
### Tipo de prueba
"Si nuestro taller cambió la norma, el texto de la norma tiene que incluir al menos una de nuestras propuestas". Las propuestas eran parecidas a las de otras cinco organizaciones. ¿Qué tipo de prueba es?
:::opciones
- Del aro :: Correcto. Si no está, la explicación cae. Si está, pudo venir de las otras cinco.
- Pistola humeante :: Lo sería si la propuesta tuviera algo que solo ustedes escribieron, como una tabla propia.
- Paja al viento :: Aquí la ausencia sí descarta la explicación, así que pesa más.
:::
:::pista
¿Qué pasa si no aparece? ¿Y si aparece?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No dice cuánto cambió el resultado.** Dice si una explicación es creíble en un caso.
- **No se generaliza solo.** Que haya funcionado así en un caso no dice con qué frecuencia ocurre.
- **Las pistas pueden depender unas de otras.** Tres entrevistas a personas que conversaron entre sí no valen por tres.
- **Si las probabilidades se asignan después de ver la pista,** cualquier cosa parece confirmar lo que ya se creía.
- **Hay que poner a prueba también las otras explicaciones,** con el mismo cuidado.
- **Una entrevista mal hecha da pistas débiles.** Preguntar por hechos y pedir ejemplos está en [[entrevista-profunda|entrevista en profundidad]].

## En R
```r
despues <- function(p, s, q, aparece = TRUE) { if (!aparece) { s <- 1 - s; q <- 1 - q }; p * s / (p * s + (1 - p) * q) }
aro <- despues(0.5, 0.95, 0.60)              # 0.61
despues(aro, 0.30, 0.03)                     # 0.94
despues(aro, 0.30, 0.03, aparece = FALSE)    # 0.53
```

## Para el informe
:::anota
"El acta del ministerio cita el informe como motivo del cierre. {1:Sería muy raro encontrarla si la decisión hubiera tenido otro origen}. {2:La entrevista con la ONG no se usó como prueba}, porque diría lo mismo en los dos casos."
1 arriba | por qué esta pista pesa
2 abajo | y por qué esta otra no
:::

## Dónde leerlo
- TASO, <a href="https://cdn.taso.org.uk/wp-content/uploads/TASO_Process-tracing-briefing.pdf" target="_blank" rel="noreferrer">Process tracing briefing</a>, en inglés. Guía corta con los cuatro tipos de prueba y un caso educativo.
