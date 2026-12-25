---
en: negative binomial distribution, overdispersion
simbolos: ["r", "μ²/r"]
alias: [distribución binomial negativa, sobredispersión, exceso de dispersión, mezcla de Poisson, conteos dispersos]
preguntas: ["¿Qué hago si la varianza es mayor que la media?", "Casi todos tienen cero y unos pocos tienen muchos. ¿Qué uso?"]
respuesta: "La binomial negativa describe conteos que varían más que una Poisson, porque la tasa cambia de una persona a otra o porque un hecho trae otros."
formula: |
  $$V(X)=\n{1}{\mu}+\n{2}{\frac{\mu^2}r}$$
  1 abajo | lo que varía una Poisson
  2 arriba | lo que se agrega porque las personas son distintas
  lee | la varianza es la media, más la media al cuadrado entre $r$.
figura: binomial-negativa
confunde:
  - [poisson, "**\"Son conteos, así que uso Poisson.\"** Es falso si la varianza supera a la media. La estimación queda igual y el error estándar sale demasiado chico."]
  - [deff, "Las dos cosas hacen que los datos varíen más de lo que supone la fórmula simple. El efecto de diseño corrige la muestra por grupos. Aquí la causa está en los propios conteos."]
---
## La idea
Dos personas van a la posta 2 veces por año, en promedio, pero una está sana y va 0.5 veces y la otra tiene una enfermedad crónica y va 3.5. Cada una puede seguir una [[poisson|Poisson]]. El conjunto no: hay demasiados ceros y demasiados conteos altos.

Si la tasa cambia de una persona a otra, la variación tiene dos fuentes:
:::anota
$$V(X)=\n{1}{E(\text{tasa})}+\n{2}{V(\text{tasa})}$$
1 abajo | el azar de cada persona, dada su tasa
2 arriba | cuánto cambian las tasas entre personas
:::

Es la misma separación que [[entre-dentro|variación entre grupos y dentro de ellos]]. Si las tasas siguen una distribución gamma, con forma $r$ y media $\mu$, el conteo es binomial negativo y la segunda parte vale $\mu^2/r$.

El número $r$ dice cuánto se parecen las personas. Con $r$ grande casi no hay diferencia con la Poisson. Con $r=1$ o menos, unos pocos concentran la mayoría de los hechos.

**Origen del nombre.** También cuenta los noes que aparecen antes de juntar $r$ síes. En encuestas ese uso es raro: el nombre viene de ahí y el uso, de los conteos dispersos.

## Un ejemplo resuelto
En 500 personas, las visitas a la posta tienen media 2 y varianza 6. Se despeja $r$:
:::anota
$$r=\frac{\n{1}{\mu^2}}{\n{2}{V-\mu}}=\frac4{6-2}=1$$
1 arriba | la media, al cuadrado
2 abajo | lo que varía de más
:::

| Personas con | Poisson | Binomial negativa |
|:--|--:|--:|
| 0 visitas | 68 | 167 |
| 8 visitas o más | 1 | 20 |

Quien planifique con la Poisson espera 68 personas que no van nunca, y son 167. También se queda sin prever a los 20 que van todo el tiempo.

El error estándar de la media pasa de $\sqrt{2/500}=0.063$ a $\sqrt{6/500}=0.110$, casi el doble.

## Problemas
### Varianza del conteo
Un conteo binomial negativo tiene media 5 y $r=10$. ¿Cuál es su varianza?
:::respuesta 7.5
Correcto.
:::
:::si 5
Esa es la de una Poisson. Falta la parte que se agrega.
:::
:::si 5.5
La media va al cuadrado: $\mu^2/r$.
:::
:::pista
$\mu+\mu^2/r$.
:::
:::solución
$5+25/10=7.5$.
:::
### Error estándar corregido
Un modelo de Poisson da un error estándar de 0.10. Los datos varían 4 veces lo que supone la Poisson. ¿Cuál es el error estándar corregido?
:::respuesta 0.2
Correcto.
:::
:::si 0.4
Multiplicaste por 4. Eso va con la varianza. El error estándar se multiplica por la raíz.
:::
:::pista
El error estándar es la raíz de una varianza.
:::
:::solución
$0.10\cdot\sqrt4=0.20$. Es la corrección más simple, llamada cuasi-Poisson: deja la estimación igual y ensancha el margen.
:::
### Conteos con muchos ceros
En una encuesta se pregunta cuántas veces fue víctima de un robo en el año. El 80 % responde cero y algunos responden diez o más. ¿Qué se revisa primero?
:::opciones
- Si la varianza supera a la media :: Correcto. Con esos datos la supera mucho, y la Poisson dejaría márgenes demasiado angostos.
- Si los ceros se pueden borrar :: Son personas que no sufrieron robos. Sin ellas, la tasa queda inflada.
- Si la respuesta es normal :: Un conteo con 80 % de ceros no lo es, y ningún modelo de conteos lo pide.
:::
:::pista
¿Qué relación entre media y varianza supone la Poisson?
:::
:::solución
Se comparan media y varianza. Como el riesgo cambia mucho entre personas, conviene la binomial negativa. Si además hay personas que no podrían tener el hecho nunca, se evalúa un modelo con exceso de ceros.
:::

## Cuándo no vale
- **Si la varianza es menor que la media,** esta distribución no puede imitarla. Pasa con conteos que tienen tope o se repiten con regularidad.
- **Con pocos casos, $r$ se estima muy mal.** Un solo conteo alto lo cambia todo.
- **Si el exceso viene de la muestra por conglomerados,** el problema es del diseño y se corrige con los errores del diseño.
- **La dispersión extra puede ser una variable que falta.** Si falta incluir la edad, las tasas parecen variar sin razón. Primero se completa el modelo.
- **Que ajuste mejor que la Poisson no prueba que ajuste bien.** Se compara con [[comprobar-modelo|datos simulados por el modelo]].

## En R
```r
mu <- 2; r <- mu^2 / (6 - mu)                    # 1
500 * c(dpois(0, 2), dnbinom(0, size = r, mu = 2))        # 68 y 167
500 * c(1 - ppois(7, 2), 1 - pnbinom(7, size = r, mu = 2))   # 0.5 y 20
set.seed(1); y <- rnbinom(500, size = 1, mu = 2)
c(mean(y), var(y))
MASS::glm.nb(y ~ 1)$theta                        # cerca de 1
```

## Para el informe
"El número de visitas tuvo media 2.0 y varianza 6.0. Como la varianza supera a la media, se usó un modelo binomial negativo en lugar de uno de Poisson."

## Dónde leerlo
<a href="https://bookdown.org/roback/bookdown-BeyondMLR/ch-poissonreg.html" target="_blank" rel="noreferrer">Beyond Multiple Linear Regression</a>, capítulo 4, en inglés: cómo se nota la dispersión extra y tres maneras de tratarla.
