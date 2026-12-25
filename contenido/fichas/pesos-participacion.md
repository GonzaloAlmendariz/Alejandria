---
en: propensity weighting for nonprobability samples
simbolos: ["π_i"]
alias: [pesos por probabilidad de participar, propensity weighting, muestra voluntaria con pesos, muestra de referencia, corregir una encuesta abierta, inverse participation weighting, cuasi aleatorización, ponderar un panel voluntario]
preguntas: ["¿Puedo corregir con pesos una encuesta de voluntarios?", "¿De dónde saco la probabilidad si no hubo sorteo?"]
respuesta: "A cada voluntario se le da un peso mayor si la gente como él participó poco. Quita el sesgo de los grupos que se comparan y deja el resto."
formula: |
  $$w_i=\frac1{\n{1}{\hat\pi_i}}\qquad\hat\pi_i=\frac{\n{2}{n_g}}{\n{3}{\hat N_g}}$$
  1 arriba | probabilidad estimada de participar
  2 arriba | voluntarios de su grupo
  3 abajo | habitantes de su grupo
  lee | el peso es uno dividido entre la probabilidad de participar, y esa probabilidad es la parte de su grupo que participó.
figura: pesos-participacion
apuesta:
  p: "Contestan muchos jóvenes. Se ponderan para que haya tantos como en la población. ¿Queda sin sesgo el resultado?"
  o: ["Solo si los jóvenes que contestaron se parecen a los demás jóvenes", "Sí, siempre", "No, los pesos no cambian nada"]
  x: "Los pesos arreglan cuántos hay de cada grupo. No cambian quiénes contestaron dentro del grupo."
confunde:
  - [mal-elegidos, "**\"Con pesos, una encuesta de voluntarios ya es como una sorteada.\"** Es falso. En un sorteo la probabilidad se conoce. Aquí se supone. En la otra ficha se ve cuánto error deja una muestra sin sorteo. Aquí, qué parte se puede quitar."]
---
## Notación
En las cuatro casas, A y B son de jóvenes y C y D, de mayores. Los jóvenes contestan la mitad de las veces y los mayores, siempre.

- $R_i$ | **Vale 1 si $i$ participa.** | $C$ y $D$: $1$
- $\pi_i$ | **Probabilidad de que participe.** No la fijó nadie: se estima. | $\frac12,\frac12,1,1$
- $g$ | **Grupo:** gente con las mismas características. | jóvenes, mayores
- $n_g$ | **Voluntarios del grupo.** |
- $\hat N_g$ | **Habitantes del grupo,** según un censo o una encuesta con sorteo. | $2$ y $2$
- $W_g$ | **Parte de la población que es del grupo.** | $\frac12$ y $\frac12$

### Símbolos de fichas anteriores
- $y_i$ | **Lo que se mide.** | $2,4,6,8$
- $w_i$ | **Peso:** a cuántos representa. | $2,2,1,1$
- $E$ | **Promedio sobre todo lo que pudo pasar.** |
- $\operatorname{Cov}$ | **Covarianza:** si dos cosas suben juntas. |

## Definición y supuestos
1. Se conocen las características $x$ de los voluntarios, y las mismas en una **muestra de referencia** con sorteo, o en el censo.
1. **Dentro de cada grupo, participar no tiene que ver con la respuesta.** Es el supuesto fuerte.
1. **En todos los grupos participa alguien:** $\pi_i>0$.
1. Cada uno decide por su cuenta.

## Teorema
### a. Si se conociera la probabilidad
:::anota
$$E\Bigl(\sum_i\frac{R_iy_i}{\n{1}{\pi_i}}\Bigr)=\n{2}{\sum_iy_i}$$
1 abajo | de participar
2 arriba | el total de todos
:::
### b. Con grupos
Si en el grupo todos tienen la misma, $\hat\pi_g=n_g/\hat N_g$, y el promedio es
$$\bar y_w=\sum_gW_g\,\bar y_g$$
### c. Lo que los pesos no quitan
:::anota
$$\text{sesgo}\approx\sum_gW_g\,\frac{\n{1}{\operatorname{Cov}_g(\pi,y)}}{\n{2}{\bar\pi_g}}$$
1 arriba | dentro del grupo
2 abajo | participación media del grupo
:::

## Demostración
**El plan.** Se trata la participación como si fuera un sorteo con probabilidad desconocida. Primero se ve qué pasaría si se conociera. Después se estima por grupos. Al final se ve qué queda si los grupos no bastan.

### 1. Una persona
$R_i$ vale 1 con probabilidad $\pi_i$, así que su promedio es $\pi_i$. Al dividir entre $\pi_i$ queda $y_i$. Se suma sobre todas las personas. **Queda probado (a).**
:::usa horvitz ficha
Es la misma cuenta que con un sorteo, y ahí $\pi_i$ se conoce.
:::
:::cuenta Los cuatro resultados posibles
Nadie joven: $6+8=14$. Solo A: $4+14=18$. Solo B: $8+14=22$. Los dos: $26$. El promedio es $20$, el total real.
:::
### 2. La probabilidad del grupo
Si en el grupo todos participan con la misma probabilidad, se estima con la parte que participó: $n_g/\hat N_g$. El peso es $\hat N_g/n_g$. Los $n_g$ voluntarios suman $\hat N_g$ y su promedio pesa $W_g$. **Queda probado (b).**
:::usa calibracion ficha
Los pesos hacen que cada grupo sume lo que suma en la población.
:::
:::cuenta Con 1 joven de 2
$\hat\pi=\frac12$ y el peso es $2$. El joven representa a los dos.
:::
### 3. Lo que queda dentro
Si en el grupo la probabilidad cambia de una persona a otra, quienes participan más pesan más en $\bar y_g$. Con muchos voluntarios, ese promedio se acerca a
$$\frac{\sum\pi_iy_i}{\sum\pi_i}=\bar Y_g+\frac{\operatorname{Cov}_g(\pi,y)}{\bar\pi_g}.$$
Se resta $\bar Y_g$ y se suma con los pesos $W_g$. **Queda probado (c).**
:::usa mal-elegidos ficha
La diferencia entre quienes participan y todos es una covarianza.
:::
:::cuenta A participa con 0.25 y B con 0.75
$\frac{0.25\cdot2+0.75\cdot4}{1}=3.5$, y el promedio de los dos es $3$. Sobran $0.5$. En el total de jóvenes y mayores, $\frac12\cdot0.5=0.25$.
:::

## Un ejemplo resuelto
Son datos inventados. Se comparte un formulario y contestan 2000. Una encuesta con sorteo dice que el 40 % de la gente es menor de 35:

| | Contestan | Usan la app | Población |
|:--|--:|--:|--:|
| Menores de 35 | 1400 | 60 % | 40 % |
| De 35 o más | 600 | 20 % | 60 % |

**Sin pesos:** $\frac{840+120}{2000}=48$ %. **Con pesos:**
:::anota
$$\n{1}{0.4}\cdot60+\n{2}{0.6}\cdot20=36\,\%$$
1 arriba | parte de la población
2 abajo | y no el 30 % que contestó
:::
**Bajó 12 puntos. ¿Es el valor real?** No se sabe. Una persona de 60 años que llena un formulario en línea usa más aplicaciones que otra de 60 que no lo llenó. Si entre los mayores el valor real fuera 10 % y no 20 %, el total sería 30 %, y los pesos no lo pueden ver.

**Con encuestas reales.** El centro Pew comparó paneles voluntarios con 24 datos oficiales. Sin pesos se alejaban 8.4 puntos en promedio. Ningún método bajó de 6.

## Problemas
### Peso de un voluntario
Contestaron 150 personas de un grupo. Una encuesta con sorteo dice que en la población son 3000. ¿Cuánto pesa cada una?
:::respuesta 20
Correcto.
:::
:::si 0.05
Esa es la probabilidad de participar. El peso es su inverso.
:::
:::pista
La probabilidad es $150/3000$.
:::
:::solución
$$\frac{3000}{150}=20$$
:::
### Resultado con pesos
El grupo A es el 30 % de la población y el B, el 70 %. Entre los voluntarios son 80 % y 20 %. Dice que sí el 50 % de A y el 10 % de B. ¿Qué porcentaje se estima para la población?
:::respuesta 22 %
Correcto.
:::
:::si 42
Usaste la parte de cada grupo entre los voluntarios.
:::
:::si 30
Promediaste los dos grupos como si fueran iguales de grandes.
:::
:::pista
A pesa 0.30 y B pesa 0.70.
:::
:::solución
$$0.30\cdot50+0.70\cdot10=22$$
:::
### Sesgo que queda
Un grupo es el 40 % de la población. Entre sus voluntarios dice que sí el 35 %, y en verdad sería el 20 %. En los demás grupos, los voluntarios se parecen a su grupo. ¿De cuántos puntos es el error que queda después de ponderar?
:::respuesta 6
Correcto.
:::
:::si 15
Ese es el error dentro del grupo. En el total pesa 0.40.
:::
:::pista
Sobran 15 puntos en el 40 % de la gente.
:::
:::solución
$$0.40\cdot(35-20)=6$$
:::
### Variables para los pesos
Se quiere estimar la participación electoral con un panel voluntario. ¿Qué conviene usar para ponderar, además del sexo y la edad?
:::opciones
- El interés en la política, si una encuesta con sorteo también lo preguntó :: Correcto. Los interesados contestan más encuestas y votan más. Una variable quita sesgo si se relaciona con las dos cosas.
- El distrito donde vive cada persona, solo :: Ayuda poco si no se relaciona con votar.
- La respuesta a la pregunta sobre el voto :: Es lo que se quiere estimar. No se conoce en la población.
:::
:::pista
¿Qué distingue a quien contesta encuestas y también a quien vota?
:::
:::solución
La primera. En el estudio de Pew, para los temas de participación política, sexo, edad y similares quitaron 2.9 puntos de sesgo. Las variables políticas quitaron 11.7 más.
:::
### Grupo sin voluntarios
No contestó nadie de 75 años o más. ¿Qué se hace?
:::opciones
- Decir que el resultado vale para los menores de 75 :: Correcto. Ningún peso crea a quien no está. También se pueden buscar entrevistas de esa edad por otro medio.
- Dar un peso mayor a los de 65 a 74 y no decir nada :: Es suponer que los mayores contestarían igual. Si se hace, se escribe.
- Darles un peso muy grande :: No hay a quién dárselo.
:::
:::pista
¿Cuánto vale $n_g$?
:::
:::solución
La primera. $1/\hat\pi$ no existe cuando nadie participa.
:::

## Cuándo no vale
- **La razón para participar es el tema.** Un formulario sobre maltrato lo llenan quienes lo sufrieron. Ningún grupo de edad lo corrige.
- **Las dos fuentes no preguntan igual.** Si "educación superior" se mide distinto en cada una, el peso lleva ese error.
- **La muestra de referencia es chica.** Su error pasa a los pesos.
- **Se publica un margen de error como si hubiera sorteo.** El que se calcula supone que no queda sesgo. Se dice así.

## En R
```r
y <- c(2, 4, 6, 8); p <- c(.5, .5, 1, 1)
R <- expand.grid(A = 0:1, B = 0:1, C = 1, D = 1)
mean(as.matrix(R) %*% (y / p))                             # 20
v <- data.frame(g = c("joven", "mayor"), n = c(1400, 600), si = c(60, 20), W = c(.4, .6))
with(v, c(sin = sum(n * si) / sum(n), con = sum(W * si)))  # 48 36
c(3000 / 150, .3 * 50 + .7 * 10, .4 * (35 - 20))           # 20 22 6
```

## Para el informe
:::anota
"Las respuestas son de {1:voluntarios}. Se ponderaron por {2:edad, sexo, educación y uso de internet, según la encuesta nacional de hogares}. {3:El resultado puede tener sesgo si, a igual edad y educación, quienes contestan usan más la aplicación}."
1 arriba | se dice de frente
2 abajo | con qué y según quién
3 abajo | hacia dónde puede fallar
:::

## Dónde leerlo
- <a href="https://arxiv.org/pdf/1805.06432" target="_blank" rel="noreferrer">Chen, Li y Wu (2020)</a>, abierto y en inglés. Los supuestos y la manera general, con muchas variables a la vez.
- <a href="https://www.pewresearch.org/2018/01/26/for-weighting-online-opt-in-samples-what-matters-most/" target="_blank" rel="noreferrer">Un estudio de Pew (2018)</a>, abierto y en inglés. Qué variables quitan más sesgo.

## Explícalo sin mirar
1. Por qué dividir entre la probabilidad de participar da el total.
1. De dónde sale esa probabilidad.
1. Qué sesgo queda después de ponderar.
1. Qué variables conviene usar.
:::modelo Qué sesgo queda después de ponderar.
Los pesos hacen que cada grupo tenga el tamaño correcto. Dentro del grupo siguen estando solo los que quisieron contestar.
- Si dentro del grupo participar no se relaciona con la respuesta, no queda sesgo.
- Si se relaciona, queda la diferencia entre los que contestan y su grupo.
- Con más voluntarios no baja.
falta | Decir que el sesgo desaparece si la muestra es grande. Con más respuestas, la cifra se acerca mejor a un valor que no es el real.
:::
