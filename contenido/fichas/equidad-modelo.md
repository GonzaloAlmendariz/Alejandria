---
en: algorithmic fairness, error rate balance, predictive parity
simbolos: ["s", "f", "v"]
alias: [equidad algorítmica, sesgo algorítmico, algoritmo injusto, fairness, discriminación de un modelo, modelo justo, errores por grupo, paridad predictiva, sesgo de la inteligencia artificial]
preguntas: ["¿Mi modelo trata igual a los dos grupos?", "¿Puede un puntaje ser justo de todas las maneras a la vez?"]
respuesta: "Hay varias formas de tratar igual a dos grupos, y si uno tiene más casos que el otro no se pueden cumplir todas. Hay que elegir cuál importa y decirlo."
formula: |
  $$v=\frac{\n{1}{p\,s}}{p\,s+\n{2}{(1-p)\,f}}$$
  1 arriba | pobres que el puntaje elige
  2 abajo | no pobres que también elige
  lee | ve es pe por ese, entre pe por ese más uno menos pe por efe.
figura: equidad-modelo
apuesta:
  p: "Un puntaje encuentra al 75 % de los pobres en dos distritos y se equivoca igual con los no pobres. En uno hay 60 % de pobres y en el otro, 20 %. ¿En cuál acierta más con los que elige?"
  o: ["En el de 60 %", "Igual en los dos", "En el de 20 %"]
  x: "Donde hay pocos pobres, hay muchos más no pobres para equivocarse."
confunde:
  - [clasificacion, "Ahí se miden los errores para todos. Aquí se comparan entre grupos."]
  - [calibrar-modelo, "**\"Está calibrado en los dos grupos, así que es justo.\"** Puede estarlo y dejar fuera a muchos más pobres de un grupo que del otro."]
---
## Notación
Dos barrios con 100 casas cada uno. Un puntaje elige a quién se visita.

| | Norte | Sur |
|:--|--:|--:|
| Casas pobres | 60 | 20 |
| Pobres elegidas | 45 | 15 |
| No pobres elegidas | 10 | 20 |
| Total elegidas | 55 | 35 |

- $p$ | **Qué parte es pobre** en el barrio. | $0.60$ y $0.20$
- $s$ | **Qué parte de los pobres elige** el puntaje. | $0.75$ en los dos
- $f$ | **Qué parte de los no pobres elige** por error. | $0.25$ en los dos
- $v$ | **Qué parte de los elegidos es pobre.** | $0.82$ y $0.43$

### Símbolos de fichas anteriores
- $s,\;v$ | **La sensibilidad y el valor predictivo** de la ficha de clasificación. $f$ es uno menos la especificidad. |

## Definición y supuestos
Tres maneras de tratar igual a los dos barrios:

| Se iguala | Quiere decir | A quién protege |
|:--|:--|:--|
| Los errores, $s$ y $f$ | Un pobre tiene la misma probabilidad de ser elegido en los dos | A quien puede quedar fuera |
| El acierto, $v$ | Un elegido tiene la misma probabilidad de ser pobre en los dos | A quien paga, y al elegido que será juzgado por su puntaje |
| La parte elegida | Se elige el mismo porcentaje en los dos | A quien pide cupos iguales |

Se supone que:
1. En cada barrio hay pobres y no pobres: $p$ está entre 0 y 1.
1. Se sabe quién es pobre de verdad. **Es el supuesto más delicado.** Si ese dato también está sesgado, ninguna cuenta lo muestra.

## Teorema
### a. El acierto depende de cuántos pobres hay
$$v=\frac{p\,s}{p\,s+(1-p)\,f}$$
### b. No se puede todo
Si dos barrios tienen los mismos $s$ y $f$, con $f>0$ y $s>0$, y distinto $p$, entonces tienen distinto $v$.
### c. El precio de igualar el acierto
:::anota
$$f=\n{1}{\frac{p}{1-p}}\cdot\n{2}{\frac{1-v}{v}}\cdot s$$
1 abajo | pobres por cada no pobre
2 arriba | igual en los dos si se iguala $v$
:::
Con el mismo $v$ y el mismo $s$, el barrio con más pobres tiene más errores entre los no pobres.

## Demostración
**El plan.** (a) cuenta elegidos. (b) muestra que esa cuenta crece con $p$. (c) despeja $f$.

### 1. Contar elegidos
De cada 100 casas, $100\,p\,s$ son pobres elegidas y $100(1-p)f$ son no pobres elegidas. $v$ es la primera cantidad entre la suma. **Queda probado (a).**
:::usa clasificacion
El valor predictivo es la parte de los elegidos que sí cumple.
:::
:::casas
En el norte, $45/(45+10)=0.82$. En el sur, $15/(15+20)=0.43$. Encuentra a la misma parte de los pobres, y menos de la mitad de los elegidos del sur lo es.
:::
### 2. Crece con los pobres
Se divide arriba y abajo entre $p\,s$:
:::anota
$$v=\frac{1}{1+\n{1}{\frac{1-p}{p}}\cdot\n{2}{\frac fs}}$$
1 arriba | no pobres por cada pobre: baja si $p$ sube
2 abajo | igual en los dos barrios
:::
Si $p$ sube, el denominador baja y $v$ sube. Con distinto $p$ no puede dar lo mismo. **Queda probado (b).**
:::casas
No pobres por cada pobre: 0.67 en el norte y 4 en el sur. $f/s=1/3$. Quedan $1/1.22=0.82$ y $1/2.33=0.43$.
:::
### 3. Despejar los errores
De (a), $v(1-p)f=p\,s\,(1-v)$. Se divide entre $v(1-p)$. **Queda probado (c).**
:::casas
Para que en el sur $v$ fuera también 0.82, con $s=0.75$, haría falta $f=\frac{20}{80}\cdot\frac{10}{45}\cdot0.75=0.042$. Seis veces menos errores que en el norte.
:::

## Un ejemplo resuelto
Un puntaje elige hogares para un bono en la costa, con 20 % de pobres, y en la sierra, con 50 %. En las dos encuentra al 80 % de los pobres y elige por error al 10 % de los demás. Son datos inventados.

| De cada 1000 hogares | Costa | Sierra |
|:--|--:|--:|
| Pobres elegidos | 160 | 400 |
| No pobres elegidos | 80 | 50 |
| Elegidos que son pobres | **67 %** | **89 %** |

:::anota
$$\frac{\n{1}{160}}{160+\n{2}{80}}=67\,\%$$
1 arriba | $1000\cdot0.20\cdot0.80$
2 abajo | $1000\cdot0.80\cdot0.10$
:::

**¿Es injusto?** Un diario dirá que "en la costa, uno de cada tres bonos se desperdicia". El equipo responderá que un hogar pobre tiene la misma oportunidad en las dos regiones. **Los dos dicen la verdad.** Igualar los aciertos obligaría a dejar fuera a más pobres de la costa.

No hay una cuenta que decida. Se escribe antes qué error es peor y para quién, se publica la tabla completa y lo decide quien responde por el programa.

## Problemas
### Acierto en un grupo
En una región el 10 % de los hogares es pobre. El puntaje encuentra al 90 % de ellos y elige por error al 10 % de los demás. ¿Qué porcentaje de los elegidos es pobre?
:::respuesta 50 %
Correcto.
:::
:::si 90
Esa es la parte de los pobres que encuentra. Se pregunta por los elegidos.
:::
:::si 9
Esa es la parte de todos los hogares que es pobre y elegida. Falta dividir entre los elegidos.
:::
:::pista
De 1000 hogares, 90 son pobres elegidos y 90, no pobres elegidos.
:::
:::solución
$90/(90+90)=50\,\%$.
:::
### Igualar el acierto
Un grupo tiene $p=0.5$, $s=0.8$ y se le exige $v=0.8$. ¿Qué parte de los no pobres se elige por error?
:::respuesta 0.2 0.003
Correcto.
:::
:::si 0.25
Falta multiplicar por $s$: $0.25\cdot0.8$.
:::
:::si 0.8
Ese es el acierto. Usa la parte (c).
:::
:::pista
$\frac{0.5}{0.5}\cdot\frac{0.2}{0.8}\cdot0.8$.
:::
:::solución
$1\cdot0.25\cdot0.8=0.20$. Con $p=0.2$ y lo demás igual, sería 0.05.
:::
### Mismo porcentaje de elegidos
Se elige al 30 % en cada distrito. En uno es pobre el 60 % y en otro, el 10 %. ¿Qué pasa aunque el puntaje sea perfecto?
:::opciones
- En uno quedan pobres fuera, y en el otro entran no pobres :: Correcto. Con 60 % de pobres no alcanzan los cupos, y con 10 % sobran.
- Nada, el puntaje es perfecto :: El puntaje sí, y la regla de cupos iguales obliga a equivocarse.
- Es lo más justo posible :: Es justo entre distritos y muy desigual entre dos hogares pobres.
:::
:::pista
¿Cuántos pobres hay por cada cupo en cada distrito?
:::
:::solución
Donde es pobre el 60 %, la mitad de ellos queda fuera. Donde es pobre el 10 %, dos de cada tres elegidos no lo son.
:::
### Quitar la variable
Para que el modelo no discrimine, un equipo quita la variable "región". ¿Qué asegura eso?
:::opciones
- Casi nada, otras variables la delatan :: Correcto. El idioma, el piso de la vivienda o el código postal dicen casi lo mismo.
- Que trata igual a todas las regiones :: Sin la variable tampoco se puede revisar si lo hace.
- Que es legal :: Depende de la ley y del resultado, no solo de la lista de variables.
:::
:::pista
¿Se puede adivinar la región con las demás variables?
:::
:::solución
Se guarda la variable para medir los errores por región, aunque el modelo no la use.
:::
### Un caso en que sí se puede todo
Demuestra que si $f=0$ en los dos barrios, el acierto es igual aunque $p$ sea distinto.
:::pista
Pon $f=0$ en (a).
:::
:::solución
$v=\dfrac{p\,s}{p\,s+0}=1$ en los dos. Si nunca se elige por error a un no pobre, todos los elegidos son pobres. Solo un puntaje sin ese error, o dos barrios con la misma pobreza, permiten cumplir todo.
:::

## Cuándo no vale
- **Si el dato verdadero está sesgado,** el modelo aprende el sesgo y la tabla no lo muestra. "Detenido por la policía" no es lo mismo que "cometió un delito".
- **Igualar errores empeorando al grupo que iba mejor** cumple la regla y no ayuda a nadie. Es mejor conseguir más datos del grupo que va peor.
- **Un puntaje justo puede servir a un programa injusto.** La cuenta no juzga para qué se usa.
- **Con pocos casos en un grupo,** las diferencias pueden ser azar. Van con su intervalo.

## En R
```r
v <- function(p, s, f) p * s / (p * s + (1 - p) * f)
v(c(0.6, 0.2), 0.75, 0.25)                           # 0.82 y 0.43
v(c(0.2, 0.5), 0.80, 0.10)                           # 0.67 y 0.89
f <- function(p, s, v) p / (1 - p) * (1 - v) / v * s
c(f(0.2, 0.75, 45 / 55), f(0.5, 0.8, 0.8))           # 0.042 y 0.20
```

## Para el informe
"El puntaje encuentra a 8 de cada 10 hogares pobres en las dos regiones. En la costa, donde hay menos pobreza, un tercio de los elegidos no es pobre; en la sierra, uno de cada nueve. Se priorizó no dejar fuera a hogares pobres."

## Dónde leerlo
<a href="https://e-pet.github.io/posts/2022/2022-06-06-separation-sufficiency" target="_blank" rel="noreferrer">Eike Petersen</a> ordena las definiciones, muestra cuáles se pueden cumplir juntas y da un ejemplo con cien personas. En inglés.

## Explícalo sin mirar
1. Tres maneras de tratar igual a dos grupos.
1. Por qué el acierto depende de cuántos pobres hay.
1. Qué se sacrifica al igualar el acierto.
1. Por qué quitar una variable no basta.
:::modelo Por qué el acierto depende de cuántos pobres hay.
El puntaje se equivoca con una parte de los no pobres. Donde hay pocos pobres, los no pobres son muchos, y esa misma parte es mucha gente. Entre los elegidos pesan más los errores, aunque el puntaje funcione igual.
- El error se aplica a un grupo más grande.
- Los pobres encontrados son menos.
- El puntaje no cambió: cambió la población.
falta | Decir que el puntaje "funciona peor" donde hay menos pobres.
:::
