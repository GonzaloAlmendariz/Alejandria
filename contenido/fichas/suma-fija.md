---
en: closure, spurious correlation of ratios, constant-sum constraint
simbolos: []
alias: [correlación falsa entre porcentajes, suma constante, closure, clausura, datos composicionales, compositional data, partes que suman 100, correlación negativa forzada]
preguntas: ["¿Por qué salen negativas todas las correlaciones entre porcentajes?", "¿Quien gasta más en comida gasta menos en salud?"]
respuesta: "Si las partes suman 100 %, una sube solo cuando otra baja. Las correlaciones entre partes salen negativas aunque nadie esté cambiando una por otra."
formula: |
  $$\bar r=-\frac{1}{\n{1}{k-1}}$$
  1 abajo | cuántas partes son, menos una
  lee | si todas las partes varían igual, la correlación promedio entre dos de ellas es menos uno entre el número de partes menos uno.
figura: suma-fija
apuesta:
  p: "Tres gastos sin ninguna relación entre sí se pasan a porcentaje del total. ¿Qué correlación aparece entre los porcentajes?"
  o: ["Cerca de -0.5", "Cerca de 0", "Cerca de 0.5"]
  x: "Los tres porcentajes suman 100. Si uno sube, los otros dos bajan por cuenta, no por decisión de nadie."
confunde:
  - [correlacion, "La correlación describe bien lo que pasa con los porcentajes. El error está en leerla como una relación entre las cosas."]
  - [relacion-inventada, "Allí la relación la crean respuestas falsas. Aquí la crea la división entre el total."]
---
## Notación
Cuatro hogares inventados reparten su gasto en tres partes.

| Hogar | Comida | Vivienda | Otros |
|:--|--:|--:|--:|
| Ana | 50 | 30 | 20 |
| Beto | 60 | 20 | 20 |
| Carla | 40 | 30 | 30 |
| Dina | 50 | 40 | 10 |

- $k$ | **Número de partes.** | $3$
- $p_1,\dots,p_k$ | **Las partes de un hogar,** en porcentaje. | $50,\,30,\,20$
- $\bar r$ | **Promedio de las correlaciones** entre pares de partes. | $-0.5$
- $y$ | **Otra variable cualquiera** del hogar, como el ingreso. |

### Símbolos de fichas anteriores
- $\sigma^2$ | **Varianza de cada parte,** cuando todas varían igual. |
- $V,\;\operatorname{Cov}$ | **Varianza y covarianza** entre hogares. |

## Definición y supuestos
Las partes tienen **suma fija:**
:::anota
$$p_1+p_2+\dots+p_k=\n{1}{100}$$
1 abajo | igual en todos los hogares
:::
Lo cumplen el gasto por rubro, las 24 horas del día, los votos de un distrito y repartir 100 puntos entre atributos.

Para (a) y (c) no hace falta ningún otro supuesto. Para (b), todas las partes varían lo mismo y cada par se relaciona igual.

## Teorema
### a. Cada parte se paga con las otras
:::anota
$$\sum_{j\ne1}\operatorname{Cov}(p_1,p_j)=\n{1}{-V(p_1)}$$
1 abajo | siempre negativo
:::
### b. Correlación promedio
Con varianzas iguales y pares parecidos, $\bar r=-1/(k-1)$.
### c. Relación con otra variable
Las covarianzas de las partes con cualquier variable $y$ suman cero.

## Demostración
**El plan.** Una suma que no cambia no varía. Se calcula la covarianza de una parte con esa suma y tiene que dar cero.

### 1. Una parte con el total
El total es 100 en todos los hogares, y la covarianza con algo fijo es cero:
:::anota
$$0=\operatorname{Cov}(p_1,\n{1}{100})=\n{2}{V(p_1)}+\sum_{j\ne1}\operatorname{Cov}(p_1,p_j)$$
1 arriba | la suma de todas
2 abajo | la parte consigo misma
:::
:::usa covarianza
La covarianza con una suma es la suma de las covarianzas.
:::
Al despejar, **queda probado (a).**
:::cuenta Los cuatro hogares
La comida se aparta de su promedio en 0, 10, −10 y 0. Su varianza es $200/4=50$. Con vivienda, la covarianza es $-100/4=-25$. Con otros, también. Suman $-50$.
:::
### 2. Todas parecidas
Si todas las varianzas son $\sigma^2$ y todas las covarianzas son $\sigma^2\bar r$, (a) dice que $(k-1)\sigma^2\bar r=-\sigma^2$. Se divide entre $(k-1)\sigma^2$. **Queda probado (b).**
:::cuenta Tres partes
$-25/50=-0.5$, que es $-1/2$.
:::
### 3. Con otra variable
Por lo mismo, $0=\operatorname{Cov}(y,100)=\sum_j\operatorname{Cov}(y,p_j)$. **Queda probado (c).** Si el ingreso se relaciona a favor de una parte, con alguna otra tiene que relacionarse en contra.
:::cuenta Ingreso y gasto
Si el ingreso tiene covarianza $-6$ con la comida y $2$ con la vivienda, con otros es $4$.
:::

## Un ejemplo resuelto
Un informe con cinco rubros de gasto encuentra correlaciones entre $-0.30$ y $-0.20$ y concluye: "los hogares sacrifican salud para pagar vivienda".

**Con cinco partes que no tienen nada que ver, se espera** $-1/4=-0.25$. Lo que encontró es lo que da la cuenta sola.

Dos formas de contestar la pregunta:
- Mirar los **soles** de cada rubro, no los porcentajes.
- Mirar **cuántas veces** es uno del otro, con [[razon-partes]].

## Problemas
### Seis rubros
Un presupuesto se divide en seis partes que varían igual y sin relación propia. ¿Qué correlación promedio se espera entre dos de ellas?
:::respuesta -0.2 0.001
Correcto.
:::
:::si -0.167
Se divide entre el número de partes menos una.
:::
:::pista
$-1/(6-1)$.
:::
:::solución
$-1/5=-0.2$.
:::
### Covarianza entre dos partes
Tres partes suman 100. Sus varianzas son 9, 4 y 5. ¿Cuánto es la covarianza entre las dos primeras?
:::respuesta -4 0.001
Correcto.
:::
:::si -8
Falta dividir entre 2: la covarianza entra dos veces.
:::
:::pista
La tercera es 100 menos las otras dos. Su varianza es $9+4+2\operatorname{Cov}$.
:::
:::solución
$5=13+2\operatorname{Cov}$, y $\operatorname{Cov}=-8/2=-4$.
:::
### Partes y edad
La edad tiene covarianza $-3$ con las horas de trabajo y $1$ con las de sueño. El resto del día es una sola parte. ¿Cuánto es la covarianza de la edad con el resto?
:::respuesta 2 0.001
Correcto.
:::
:::si -2
Las tres suman cero, no $-4$.
:::
:::pista
$-3+1+x=0$.
:::
:::solución
$x=2$.
:::
### Relación entre dos rubros
En un gasto dividido en ocho rubros, transporte y educación tienen correlación de $-0.14$. ¿Qué se concluye?
:::opciones
- Nada especial, es lo que da la suma fija :: Correcto. $-1/7$ es $-0.14$.
- Que los hogares cambian educación por transporte :: Dos gastos sin relación darían lo mismo.
- Que hubo un error de cálculo, porque debería ser cero :: Cero no es el punto de comparación en partes de un total.
:::
:::pista
¿Cuánto es $-1/(8-1)$?
:::
:::solución
El punto de comparación es $-0.14$. Una correlación cercana a cero, en cambio, sí diría que esos rubros tienden a subir juntos.
:::
### Solo dos partes
Demuestra que si hay dos partes, su correlación es siempre $-1$.
:::pista
Escribe la segunda como 100 menos la primera.
:::
:::solución
$p_2=100-p_1$. Entonces $V(p_2)=V(p_1)$ y $\operatorname{Cov}(p_1,p_2)=-V(p_1)$. La correlación es $-V(p_1)/V(p_1)=-1$. No hay ningún hallazgo en decir que a más trabajo menos descanso si el día se dividió en esas dos partes.
:::

## Cuándo no vale
- **Las partes varían muy distinto.** El promedio de $-1/(k-1)$ ya no se cumple. Una parte muy variable arrastra a las demás en contra, y dos chicas pueden salir con correlación positiva.
- **La suma no es fija.** Respuestas donde se pueden marcar varias opciones no suman 100.
- **Solo se describe el promedio de cada parte.** La suma fija no estorba: los promedios también suman 100.

## En R
```r
g <- cbind(comida = c(50, 60, 40, 50), vivienda = c(30, 20, 30, 40), otros = c(20, 20, 30, 10))
round(cor(g), 2)                                       # -0.5 en todos los pares
set.seed(3); soles <- matrix(rlnorm(5e4, 5, 0.5), ncol = 5)   # cinco gastos sin relación
round(cor(soles)[1, 2], 2); r <- cor(soles / rowSums(soles)); round(mean(r[upper.tri(r)]), 2)   # 0 y -0.25
```

## Para el informe
"Las correlaciones entre rubros se calcularon con soles y no con porcentajes. En porcentajes que suman 100, cinco rubros sin relación ya darían $-0.25$."

## Dónde leerlo
Los <a href="https://compositionaldata.com/material/others/Lecture_notes_11.pdf" target="_blank" rel="noreferrer">apuntes de Vera Pawlowsky-Glahn y otros</a> cuentan la historia del problema, que Karl Pearson señaló en 1897. En inglés.

## Explícalo sin mirar
1. Por qué las partes de un total se relacionan en contra.
1. Qué correlación se espera con cinco partes sin relación.
1. Qué mirar en lugar de los porcentajes.
:::modelo Por qué las partes de un total se relacionan en contra.
Las partes suman 100 en todos los hogares. Si en un hogar la comida pesa más, lo que queda para los demás rubros es menos, aunque gaste en ellos los mismos soles. Por eso la covarianza de una parte con todas las otras juntas es exactamente el negativo de su propia varianza. No hace falta que nadie haya cambiado un gasto por otro.
- La suma es la misma para todos.
- Lo que una parte gana, el resto lo pierde.
- Pasa aunque los soles no tengan relación.
falta | Que con $k$ partes parecidas el valor esperado es $-1/(k-1)$.
:::
