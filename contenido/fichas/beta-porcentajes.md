---
en: beta distribution
simbolos: ["a", "b"]
alias: [distribución beta, beta distribution, porcentajes que varían entre lugares, sobredispersión de porcentajes, beta binomial]
preguntas: ["El porcentaje cambia de un distrito a otro. ¿Cómo describo esa variación?", "¿Cuánto de la diferencia entre distritos es real?"]
respuesta: "La beta describe porcentajes que cambian de un lugar a otro. Con ella se separa cuánto varían de verdad y cuánto agrega entrevistar a poca gente."
formula: |
  $$a+b=\frac{\n{1}{m(1-m)}}{\n{2}{v}}-1$$
  1 arriba | la mayor variación posible con ese promedio
  2 abajo | la variación que hay
  lee | a más b es eme por uno menos eme, entre la varianza, menos uno.
figura: beta-porcentajes
confunde:
  - [conjugados, "Allí la beta expresa lo que se cree de un solo porcentaje. Aquí, cómo se reparten muchos porcentajes reales."]
  - [normal, "**\"Uso una campana para los porcentajes.\"** Con un promedio de 5 %, la campana pone lugares por debajo de cero. La beta no puede salirse."]
---
## La idea
En una región, 30 % de los hogares tiene desagüe. Pero hay distritos con 12 % y otros con 50 %. **Un porcentaje por distrito es también una variable,** con su promedio y su desviación.

La **distribución beta** sirve para eso porque vive entre 0 y 1. Tiene dos números, $a$ y $b$:
- **El promedio** es $\frac{a}{a+b}$.
- **La suma $a+b$** dice qué tan parecidos son los distritos. Grande, casi iguales. Chica, muy distintos.

**Las formas que toma:**

| $a$ y $b$ | Forma | Qué describe |
|:--|:--|:--|
| Los dos grandes | campana angosta | distritos parecidos |
| 6 y 14 | loma inclinada | lo usual |
| 1 y 1 | plana | cualquier porcentaje es igual de común |
| Menos de 1 los dos | en forma de U | casi todos o casi nadie: servicios que llegan por distrito |

**Lo que se ve en una encuesta es más disperso que lo real.** A la variación entre distritos se le suma el azar de entrevistar a poca gente en cada uno.

## Un ejemplo resuelto
Los porcentajes reales tienen un promedio de 30 % y una desviación de 10 puntos entre distritos. Son datos inventados.
:::anota
$$a+b=\frac{\n{1}{0.21}}{\n{2}{0.01}}-1=20$$
1 arriba | 0.30 por 0.70
2 abajo | diez puntos, al cuadrado
:::
Entonces $a=0.30\cdot20=6$ y $b=14$. Con una computadora, 8 % de los distritos pasa de 45 % de cobertura.

**Con 30 entrevistas por distrito,** la varianza que se ve es
$$0.01+\frac{0.21-0.01}{30}=0.0167$$
o sea una desviación de 12.9 puntos. **De 12.9 puntos observados, 10 son reales.** Un ranking con esos datos premia y castiga en parte a la suerte.

## Problemas
### Encontrar a
Los porcentajes de asistencia escolar por distrito tienen un promedio de 0.40 y una varianza de 0.04. ¿Cuánto vale $a$?
:::respuesta 2 0.02
Correcto. Con $b=3$, los distritos son muy distintos entre sí.
:::
:::si 5
Esa es la suma de $a$ y $b$.
:::
:::si 3
Ese es $b$.
:::
:::pista
$a+b=0.24/0.04-1$, y $a$ es el 40 % de eso.
:::
:::solución
$a+b=5$ y $a=0.4\cdot5=2$.
:::
### Variación real
Entre distritos se observa una varianza de 0.030. El azar de la encuesta explica 0.014. ¿Cuál es la desviación real entre distritos, en puntos porcentuales?
:::respuesta 12.6 0.1 puntos
Correcto.
:::
:::si 17.3
Esa es la observada, con el azar incluido.
:::
:::si 1.6
Esa es la varianza real escrita como porcentaje. Falta la raíz.
:::
:::pista
$\sqrt{0.030-0.014}$.
:::
:::solución
$\sqrt{0.016}=0.126$, 12.6 puntos.
:::
### Una U
El acceso a agua por red en centros poblados se describe con $a=0.4$ y $b=0.6$. ¿Qué quiere decir?
:::opciones
- Que en casi todos tiene agua casi toda la gente, o casi nadie :: Correcto. El promedio de 40 % no describe a ningún lugar.
- Que en casi todos tiene agua el 40 % :: Eso pediría $a$ y $b$ grandes.
- Que hay un error, porque son menores que 1 :: Son valores válidos y dan una curva en forma de U.
:::
:::pista
¿Qué forma tiene cuando los dos son menores que 1?
:::
:::solución
La red llega o no llega. Conviene informar cuántos centros tienen red, y no el promedio.
:::

## Cuándo no vale
- **Si hay ceros o cien por ciento exactos,** la beta no los admite. Se modela aparte si el servicio existe.
- **Con dos grupos claros de distritos,** costa y sierra por ejemplo, una sola beta los mezcla mal.
- **Con distritos de tamaño distinto** la cuenta del azar cambia en cada uno. Se usa un modelo: [[multinivel]] o [[distritos-chicos]].

## En R
```r
m <- 0.30; v <- 0.10^2; s <- m * (1 - m) / v - 1
c(m * s, (1 - m) * s)                         # 6 y 14
round(1 - pbeta(0.45, 6, 14), 2)              # 0.08
sqrt(v + (m * (1 - m) - v) / 30)              # 0.129
```

## Para el informe
"La cobertura varía entre distritos con una desviación de 10 puntos, una vez descontado el error de la encuesta."

## Dónde leerlo
Bayes Rules! presenta <a href="https://www.bayesrulesbook.com/chapter-3" target="_blank" rel="noreferrer">la familia beta y cómo cambian sus formas</a>. Libre en la web, en inglés.
