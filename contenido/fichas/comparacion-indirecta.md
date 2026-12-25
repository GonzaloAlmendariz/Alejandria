---
en: indirect comparison
simbolos: ["d_AB", "d_AC", "d_BC"]
alias: [comparación indirecta, indirect comparison, método de Bucher, comparar dos programas que nunca se compararon, comparador común, transitividad]
preguntas: ["Los dos se probaron contra no hacer nada, nunca entre sí. ¿Cuál es mejor?", "¿Puedo restar los efectos de dos estudios?"]
respuesta: "Si dos programas se compararon con lo mismo, se restan sus efectos. El error se suma, así que hace falta mucha más gente que comparándolos directamente."
formula: |
  $$\hat d_{AB}=\n{1}{\hat d_{AC}}-\n{2}{\hat d_{BC}}$$
  1 abajo | A contra la comparación
  2 abajo | B contra la misma comparación
  lee | la ventaja de A sobre B es el efecto de A menos el efecto de B, medidos los dos contra C.
figura: comparacion-indirecta
apuesta:
  p: "Tutorías y becas se probaron por separado, cada una contra no hacer nada y con 1000 personas. ¿Con cuántas personas, comparándolas directamente, se tendría la misma precisión?"
  o: ["500", "1000", "2000"]
  x: "Restar dos efectos suma sus varianzas. Los 2000 participantes informan lo mismo que 500 en un solo estudio."
confunde:
  - [significativo-no, "Allí se advierte que \"uno significativo y el otro no\" no es una comparación. Aquí está la cuenta que sí la hace."]
  - [red-comparaciones, "Aquí hay tres opciones y un camino. Allí, muchas opciones y varios caminos que se combinan."]
---
## Notación
Las tutorías (A) y las becas (B) se evaluaron por separado contra ningún programa (C). Los datos son inventados, en puntos de una prueba.

- $d_{AC}$ | **Efecto de A comparado con C.** | $30$
- $d_{BC}$ | **Efecto de B comparado con C.** | $20$
- $d_{AB}$ | **Efecto de A comparado con B.** Nadie lo midió. | $10$
- $\mu_A,\;\mu_B,\;\mu_C$ | **Promedio del resultado con A, con B y con C.** | $330$, $320$ y $300$
- $\sigma^2$ | **Varianza del resultado entre personas.** | $100^2$
- $m$ | **Personas por grupo.** | $500$

### Símbolos de fichas anteriores
- $V(\cdot)$ | **Varianza de una estimación.** Su raíz es el error estándar. | $40$

## Definición y supuestos
La comparación indirecta resta dos efectos medidos contra la misma comparación:
:::anota
$$\hat d_{AB}=\n{1}{\hat d_{AC}}-\n{2}{\hat d_{BC}}$$
1 arriba | del estudio de tutorías
2 abajo | del estudio de becas
:::

1. Cada estudio, por su cuenta, es válido.
1. Los dos estudios no comparten personas.
1. **La comparación es la misma,** de verdad. "Ningún programa" en un lugar con refuerzo escolar no es lo mismo que en otro sin él.
1. **El efecto de A habría sido el mismo en el estudio de B.** Se llama transitividad. No se puede probar con los datos: se argumenta comparando edades, lugares y años.

## Teorema
### a. La resta estima lo que se busca
Con esos supuestos, $E(\hat d_{AB})=d_{AB}$.
### b. Los errores se suman
$V(\hat d_{AB})=V(\hat d_{AC})+V(\hat d_{BC})$.
### c. Cuatro veces más personas
Con grupos de $m$ personas, la comparación indirecta usa $4m$ y tiene la varianza de un estudio directo con $m$ personas en total.

## Demostración
**El plan.** Se escribe cada efecto como una resta de promedios. El promedio de C se cancela. Después se cuentan las varianzas.

### 1. La comparación se cancela
En una misma población, $d_{AC}=\mu_A-\mu_C$ y $d_{BC}=\mu_B-\mu_C$. Al restar:
:::anota
$$(\mu_A-\n{1}{\mu_C})-(\mu_B-\n{2}{\mu_C})=\mu_A-\mu_B$$
1 arriba | con y sin C: se va
2 abajo | la misma cantidad
:::
Por el supuesto 4, los efectos medidos en cada estudio son los de esa población. **Queda probado (a).**
:::cuenta Con los datos
$30-20=10$ puntos a favor de las tutorías.
:::
### 2. Varianza de la resta
Los estudios son independientes, así que la varianza de la resta es la suma. **Queda probado (b).**
:::usa var-combinacion
La varianza de una resta de estimaciones independientes es la suma de sus varianzas.
:::
:::cuenta Con los datos
Cada efecto tiene varianza $2\cdot100^2/500=40$. La resta, $80$. El error estándar es $8.9$ puntos.
:::
### 3. Personas necesarias
La comparación indirecta usa cuatro grupos de $m$, y cada efecto tiene varianza $2\sigma^2/m$. La resta tiene $4\sigma^2/m$. Un estudio directo con dos grupos de $h$ tiene $2\sigma^2/h$. Se igualan:
:::anota
$$\frac{2\sigma^2}{\n{1}{h}}=\frac{4\sigma^2}{\n{2}{m}}\;\Rightarrow\;h=\frac m2$$
1 abajo | grupo del estudio directo
2 abajo | grupo de cada estudio separado
:::
El estudio directo usa $2h=m$ personas, la cuarta parte de $4m$. **Queda probado (c).**
:::cuenta Con los datos
Los 2000 participantes informan como 500 en un estudio de tutorías contra becas.
:::

## Un ejemplo resuelto
| Comparación | Diferencia | Error | Intervalo |
|:--|--:|--:|--:|
| Tutorías contra nada | 30 | 6.3 | 17.6 a 42.4 |
| Becas contra nada | 20 | 6.3 | 7.6 a 32.4 |
| **Tutorías contra becas** | **10** | **8.9** | **−7.5 a 27.5** |

:::anota
$$\sqrt{\n{1}{40}+\n{2}{40}}=8.9$$
1 arriba | duda sobre las tutorías
2 abajo | duda sobre las becas
:::

Las dos opciones funcionan. **Cuál es mejor sigue sin saberse:** el intervalo va de 7.5 puntos a favor de las becas a 27.5 a favor de las tutorías.

**Lo que no se debe hacer** es comparar los grupos con programa y olvidar los de comparación. Si los niños de las tutorías ya partían de un puntaje mayor, eso se tomaría como efecto.

## Problemas
### Ventaja de A sobre B
El programa A sube 0.35 desviaciones contra ningún programa y el B, 0.20. Sus errores estándar son 0.06 y 0.08. ¿Cuál es el error estándar de la diferencia entre A y B?
:::respuesta 0.1 0.001 desviaciones
Correcto.
:::
:::si 0.14
Se suman las varianzas, no los errores.
:::
:::si 0.02
Restar los errores daría menos duda que cualquiera de los dos.
:::
:::pista
$\sqrt{0.06^2+0.08^2}$.
:::
:::solución
$\sqrt{0.0036+0.0064}=0.10$. La diferencia es 0.15 y el intervalo, de −0.05 a 0.35.
:::
### Tamaño de un estudio directo
Dos estudios de 800 personas cada uno probaron dos programas contra ninguno. ¿Con cuántas personas se tendría la misma precisión en un estudio que los compare directamente?
:::respuesta 400 0 personas
Correcto. La cuarta parte de las 1600.
:::
:::si 1600
Los dos estudios juntos no equivalen a uno de ese tamaño, porque la mitad de la gente está en grupos sin programa.
:::
:::pista
La indirecta necesita cuatro veces más personas.
:::
:::solución
$1600/4=400$. Si la pregunta es cuál elegir, sale más barato compararlos entre sí.
:::
### Comparación que no es la misma
El programa A se comparó con las clases de siempre. El B, con un taller de computación. ¿Se pueden restar los efectos?
:::opciones
- No, porque no tienen una comparación en común :: Correcto. Falta saber cuánto da el taller frente a las clases de siempre.
- Sí, porque los dos grupos de comparación no recibieron el programa :: Los dos recibieron algo, y algo distinto.
- Sí, si los dos estudios sortearon a los participantes :: El sorteo hace válido cada estudio. No hace iguales las comparaciones.
:::
:::pista
¿Qué se cancela al restar?
:::
:::solución
La resta funciona porque $\mu_C$ es la misma en los dos lados. Aquí hay dos grupos de comparación diferentes, y queda una diferencia que no se conoce.
:::
### Transitividad
Las tutorías se probaron en primaria y las becas, en secundaria. ¿Qué se discute antes de restar?
:::opciones
- Si el efecto de las tutorías sería parecido en secundaria :: Correcto. Si no lo es, la resta mezcla programa con edad.
- Si los dos estudios tienen el mismo tamaño :: Afecta la precisión, no la validez.
- Si los dos efectos son significativos :: No hace falta. La resta tiene su propio intervalo.
:::
:::pista
¿Qué otra cosa cambia entre los dos estudios?
:::
:::solución
La diferencia de 10 puntos podría deberse a la edad. Los datos no lo pueden separar, porque cada programa se probó en una sola.
:::
### Sin grupo de comparación
Demuestra que si se comparan directamente los grupos con programa, y los lugares parten de promedios $\mu_C$ y $\mu_C'$, el resultado se aleja de $d_{AB}$ en $\mu_C-\mu_C'$.
:::pista
Escribe el promedio con programa como el de partida más el efecto.
:::
:::solución
El grupo con A tiene promedio $\mu_C+d_{AC}$ y el grupo con B, $\mu_C'+d_{BC}$. Su resta es $(d_{AC}-d_{BC})+(\mu_C-\mu_C')=d_{AB}+(\mu_C-\mu_C')$. Solo coincide con $d_{AB}$ si los dos lugares parten del mismo promedio. Los grupos de comparación sirven para quitar esa parte.
:::

## Cuándo no vale
- **Si el efecto depende de la edad, el lugar o el año,** y eso cambia entre los dos grupos de estudios.
- **No es un resultado de sorteo.** Nadie sorteó entre A y B. Es una comparación entre estudios.
- **Si hay un estudio directo, se mira primero.** Lo indirecto puede sumarse: [[red-comparaciones]].
- **Que un efecto sea significativo y el otro no,** no dice cuál es mejor: [[significativo-no]].

## En R
```r
ac <- 30; bc <- 20; v <- 2 * 100^2 / 500
dif <- ac - bc; ee <- sqrt(v + v)
round(c(dif, ee, dif + c(-1, 1) * 1.96 * ee), 1)     # 10, 8.9, de -7.5 a 27.5
```

## Para el informe
"No hay estudios que comparen tutorías con becas. Al restar sus efectos contra ningún programa, las tutorías quedan 10 puntos arriba (IC 95 %: −7.5 a 27.5). Los datos no permiten decir cuál es mejor."

## Dónde leerlo
La <a href="https://doing-meta.guide/netwma" target="_blank" rel="noreferrer">guía de Harrer y otros</a> empieza su capítulo sobre redes con esta comparación y discute la transitividad. En inglés.

## Explícalo sin mirar
1. Por qué se restan los efectos y no los promedios con programa.
1. Por qué hace falta cuatro veces más gente.
1. Qué hay que creer para restar, y por qué los datos no lo prueban.
:::modelo Por qué se restan los efectos y no los promedios con programa.
Cada estudio se hizo en un lugar con su propio punto de partida. Si se comparan los promedios con programa, se mezcla lo que hizo el programa con lo que ya tenían. Al restar primero el grupo de comparación de cada lugar, el punto de partida desaparece y quedan los dos efectos.
- Cada lugar parte de un promedio distinto.
- El grupo de comparación mide ese punto de partida.
- Al restar se cancela y quedan los efectos.
falta | Que las dos comparaciones tienen que ser la misma cosa.
:::
