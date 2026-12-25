---
en: conditional statements, necessary and sufficient
simbolos: ["⇒", "⇔"]
alias: [condición necesaria, condición suficiente, implica, recíproco, contrarrecíproco, si y solo si, converse, contrapositive]
preguntas: ["¿\"Si A entonces B\" es lo mismo que \"si B entonces A\"?", "¿Qué es una condición necesaria?"]
respuesta: "\"Si A, entonces B\" solo promete algo cuando se cumple A. No dice nada cuando A falla, y no permite pasar de B a A."
formula: |
  $$\n{1}{A}\Rightarrow\n{2}{B}\quad\text{es}\quad\n{3}{\text{no }B}\Rightarrow\text{no }A$$
  1 abajo | la condición: tiene internet
  2 abajo | lo que promete: tiene luz
  3 abajo | sin luz, sin internet
  lee | si A, entonces B es lo mismo que si no B, entonces no A.
figura: si-entonces
confunde:
  - [probabilidad-al-reves, "Es el mismo error con porcentajes: confundir la probabilidad de B dado A con la de A dado B."]
  - [demostrar, "Una demostración es una cadena de estos \"si, entonces\"."]
---
## La idea
"Si un hogar tiene internet, tiene luz." Con esa frase se pueden armar cuatro:

| Frase | ¿Vale? |
|:--|:--|
| Si tiene internet, tiene luz | sí, es la original |
| Si no tiene luz, no tiene internet | sí, siempre dice lo mismo |
| Si tiene luz, tiene internet | no se deduce |
| Si no tiene internet, no tiene luz | no se deduce |

**Solo un caso rompe la promesa:** un hogar con internet y sin luz. Uno con luz y sin internet no la contradice.

- **Suficiente:** internet basta para saber que hay luz.
- **Necesaria:** la luz hace falta para tener internet, y no basta.
- **$A\Leftrightarrow B$,** "si y solo si": valen las dos direcciones.

:::anota
$$\n{1}{\text{internet}}\Rightarrow\n{2}{\text{luz}}$$
1 abajo | suficiente
2 abajo | necesaria
:::

## Un ejemplo resuelto
Cuatro frases de un informe, y lo que de verdad dicen:

| Frase | Error que invita |
|:--|:--|
| Si no hay efecto, un resultado así es raro | "Es raro, entonces hay efecto". Falta saber qué tan probable era el efecto |
| Si el sorteo salió bien, los grupos se parecen | "Se parecen, entonces hubo sorteo" |
| Si la correlación es causal, hay correlación | "Hay correlación, entonces es causal" |
| Si las variables son independientes, la covarianza es cero | "Covarianza cero, entonces independientes" |

:::anota
$$\text{sirve}\Rightarrow\text{mejoran}\quad\n{1}{\not\Leftarrow}$$
1 abajo | pudieron mejorar por otra razón
:::
**Casi todos los errores de interpretación en evaluación tienen esta forma:** leer la flecha al revés.

## Problemas
### Hogares que rompen la regla
Regla: "si recibe el bono, tiene DNI". De 200 hogares con bono, 185 tienen DNI. De 300 sin bono, 100 no tienen DNI. ¿Cuántos hogares rompen la regla?
:::respuesta 15 0 hogares
Correcto.
:::
:::si 115
La regla no dice nada de quienes no reciben el bono.
:::
:::si 100
Esos no reciben el bono, así que no la contradicen.
:::
:::pista
Solo la rompe quien recibe el bono y no tiene DNI.
:::
:::solución
$200-185=15$.
:::
### Fichas por revisar
Hay cuatro fichas. Un lado dice si recibe el bono y el otro, si tiene DNI. Se ve: "recibe bono", "no recibe bono", "tiene DNI", "no tiene DNI". ¿Cuántas hay que dar vuelta para saber si se cumple "si recibe el bono, tiene DNI"?
:::respuesta 2 0 fichas
Correcto. "Recibe bono" y "no tiene DNI".
:::
:::si 1
Falta "no tiene DNI": atrás podría decir que recibe el bono.
:::
:::si 4
"No recibe bono" y "tiene DNI" cumplen la regla, diga lo que diga el otro lado.
:::
:::pista
¿Cuáles podrían romper la regla?
:::
:::solución
La mayoría elige "recibe bono" y "tiene DNI". Esta última no puede romperla: la regla no prohíbe tener DNI sin bono.
:::
### Conclusión de un taller
"Quien termina el taller consigue empleo." Rosa consiguió empleo. ¿Qué se sabe?
:::opciones
- Nada sobre si terminó el taller :: Correcto. Se puede conseguir empleo por otros caminos.
- Que terminó el taller :: Esa es la flecha al revés.
- Que no terminó el taller :: La frase tampoco dice eso.
:::
:::pista
¿La frase dice que es el único camino?
:::
:::solución
Si Rosa **no** hubiera conseguido empleo, sí se sabría algo: que no terminó el taller, o que la frase es falsa.
:::

## Cuándo no vale
- **En el habla común, "si" a veces quiere decir "solo si".** "Si terminas, sales" suele entenderse en las dos direcciones.
- **En datos casi nada es "siempre".** Se usa la [[condicional|probabilidad condicional]], y la flecha al revés sigue siendo otra pregunta.
- **Que A implique B no dice que A la cause.** La fiebre no causa la infección que revela.

## En R
```r
bono <- rep(c(TRUE, FALSE), c(200, 300))
dni <- c(rep(c(TRUE, FALSE), c(185, 15)), rep(c(TRUE, FALSE), c(200, 100)))
sum(bono & !dni)          # 15, los que rompen la regla
all(!bono | dni)          # FALSE: la regla no se cumple en todos
```

## Para el informe
"Todos los hogares con internet tienen electricidad. Lo contrario no ocurre: 30 % de los hogares con electricidad no tiene internet."

## Dónde leerlo
El <a href="https://math.colorado.edu/~casa/teaching/20spring/2001/hw/books/Hammack.pdf" target="_blank" rel="noreferrer">libro abierto de Richard Hammack</a> sobre demostraciones dedica el segundo capítulo a estas frases y a lo que cambia al invertirlas. En inglés.
