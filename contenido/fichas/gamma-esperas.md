---
en: gamma distribution
simbolos: ["k", "λ"]
alias: [distribución gamma, gamma distribution, distribución de Erlang, suma de esperas, tiempo hasta el k-ésimo evento, montos inclinados a la derecha]
preguntas: ["Hay cuatro personas delante de mí. ¿Cuánto voy a esperar?", "¿Qué distribución uso para gastos, que nunca son negativos?"]
respuesta: "Describe la suma de varias esperas. Con pocas es muy inclinada y con muchas se vuelve campana. También sirve para montos positivos con unos pocos muy altos."
formula: |
  $$\n{1}{4\cdot5}=20\qquad\n{2}{\sqrt4\cdot5}=10$$
  1 arriba | minutos de espera en promedio
  2 abajo | su desviación
  lee | cuatro por cinco, veinte. Raíz de cuatro por cinco, diez.
figura: gamma-esperas
confunde:
  - [exponencial, "Es la espera de un solo cliente. La gamma junta varias."]
  - [lognormal, "Las dos describen montos inclinados. La lognormal sale de multiplicar efectos y tiene valores altos más extremos."]
---
## La idea
Cada atención en ventanilla toma 5 minutos en promedio, y puede ser muy corta o muy larga: una [[exponencial]]. Hay cuatro personas antes. **Se espera la suma de cuatro atenciones.**

**El promedio crece con el número de personas,** $k$. **La desviación, con su raíz.** Por eso, en proporción, una fila larga es más predecible que una corta:

| Personas | Promedio | Desviación | En proporción |
|--:|--:|--:|--:|
| 1 | 5 | 5 | 100 % |
| 4 | 20 | 10 | 50 % |
| 16 | 80 | 20 | 25 % |

**La forma también cambia.** Con una persona, la curva solo baja. Con cuatro es una loma inclinada. Con dieciséis es casi una campana, como dice el [[limite-central|teorema del límite central]].

**Su otro uso** no tiene que ver con esperas. Los gastos, la lluvia de un mes o el costo de un tratamiento son positivos e inclinados. La gamma los describe con $k$ que ni siquiera tiene que ser entero, y permite una regresión donde un programa multiplica el gasto en lugar de sumarle.

## Un ejemplo resuelto
Cuatro personas delante, 5 minutos cada una. ¿Qué probabilidad hay de esperar más de 30 minutos?

**El truco:** esperar más de 30 es que en 30 minutos se hayan atendido 3 o menos. Y las atenciones en 30 minutos son una [[poisson]] con promedio $30/5=6$:
:::anota
$$e^{-6}\Bigl(\n{1}{1}+\n{2}{6}+\frac{6^2}{2}+\frac{6^3}{6}\Bigr)=15\,\%$$
1 arriba | ninguna atención
2 abajo | una
:::

**Con la campana saldría 16 %,** muy cerca aquí. Pero la campana también da 2 % a esperar menos de cero minutos.

**Para poner un cartel que cumpla,** no se escribe el promedio. "Tiempo de espera: hasta 35 minutos" se cumple 9 de cada 10 veces.

## Problemas
### Nueve en la fila
Hay 9 personas delante y cada una toma 4 minutos en promedio, con la forma exponencial. ¿Cuál es la desviación de la espera?
:::respuesta 12 0.05 minutos
Correcto.
:::
:::si 36
Ese es el promedio.
:::
:::si 4
Esa es la desviación de una sola persona.
:::
:::pista
$\sqrt9\cdot4$.
:::
:::solución
$3\cdot4=12$.
:::
### Variación en proporción
¿Qué porcentaje del promedio es la desviación cuando se suman 25 esperas iguales de este tipo?
:::respuesta 20 0.1 %
Correcto.
:::
:::si 4
Eso es 1 entre 25. Falta la raíz.
:::
:::si 5
Esa es la raíz de 25. La proporción es 1 entre ella.
:::
:::pista
$\sqrt{25}/25$.
:::
:::solución
$5/25=20\,\%$.
:::
### Gasto en salud
El gasto en salud de un año es cero en muchos hogares, y muy inclinado en los demás. ¿Sirve la gamma?
:::opciones
- Para los que gastaron sí, y los ceros van aparte :: Correcto. La gamma no admite ceros.
- Sí, para todos juntos :: Un montón de ceros no cabe en una curva que empieza después de cero.
- No, hay que usar una campana :: Pondría hogares con gasto negativo.
:::
:::pista
¿Puede una espera valer exactamente cero?
:::
:::solución
Un modelo en dos partes: primero si gastó, después cuánto.
:::

## Cuándo no vale
- **Si las atenciones no tienen la forma exponencial,** la desviación es otra. Con un trámite siempre igual es mucho menor.
- **Con varias ventanillas** la fila avanza más rápido y la cuenta cambia: [[colas]].
- **Con colas muy largas,** como los daños de un desastre, la gamma se queda corta: [[cola-larga]].

## En R
```r
round(1 - pgamma(30, shape = 4, rate = 1 / 5), 3)   # 0.151
round(ppois(3, 6), 3)                               # lo mismo, contando atenciones
round(qgamma(0.9, shape = 4, rate = 1 / 5))         # 33 minutos
# glm(gasto ~ programa, family = Gamma(link = "log"), data = subset(base, gasto > 0))
```

## Para el informe
"Con cuatro personas en espera, nueve de cada diez usuarios son atendidos antes de 35 minutos."

## Dónde leerlo
El manual de NIST describe <a href="https://www.itl.nist.gov/div898/handbook/eda/section3/eda366b.htm" target="_blank" rel="noreferrer">la forma de la gamma y sus fórmulas</a>. En inglés.
