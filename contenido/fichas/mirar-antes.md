---
en: sequential testing, interim analysis, peeking
simbolos: ["α_k", "Z_k", "K"]
alias: [mirar los datos antes de tiempo, análisis intermedio, parar antes, pruebas secuenciales, peeking, optional stopping, interim analysis, group sequential design, alpha spending, Pocock, O'Brien-Fleming]
preguntas: ["¿Puedo parar el experimento cuando salga significativo?", "¿Por qué no debo mirar los resultados cada día?", "¿Cómo planeo una revisión a mitad del estudio?"]
respuesta: "Revisar varias veces y parar cuando sale significativo multiplica las falsas alarmas. Se puede mirar antes si las revisiones y sus límites se fijan al inicio."
formula: |
  $$P(\text{falsa alarma})\le\n{1}{K}\cdot\n{2}{\alpha_k}$$
  1 arriba | cuántas veces se revisa
  2 abajo | el riesgo de cada revisión
  lee | la probabilidad de una falsa alarma no pasa del número de revisiones por el riesgo de cada una, si es igual en todas.
figura: mirar-antes
apuesta:
  p: "Dos versiones son iguales. Revisas los datos 10 veces y paras si alguna vez el valor p es menor que 0.05. ¿Qué tan probable es anunciar una diferencia que no existe?"
  o: ["Cerca de 19 %", "5 %", "0.5 %"]
  x: "Cada revisión es otra oportunidad de equivocarse. No es 50 % porque las revisiones comparten datos y se parecen."
confunde:
  - [muchas, "Allí se prueban varios resultados distintos. Aquí, el mismo resultado varias veces, con datos que se van sumando."]
  - [valor-p, "**\"Si ya salió p menor que 0.05, juntar más datos no hace falta.\"** Es falso. Ese 5 % vale para una sola mirada, fijada antes. Si se podía parar en cualquier momento, el riesgo verdadero es mayor."]
---
## Notación
Una prueba compara dos mensajes durante diez semanas. Cada semana alguien abre el tablero.
:::anota
$$\n{1}{Z_k}=\frac{\n{2}{\text{diferencia}}}{\n{3}{\text{error estándar}}}$$
1 arriba | en la revisión número $k$
2 arriba | con los datos que hay hasta ese día
3 abajo | baja en cada revisión
:::

- $K$ | **Cuántas revisiones** habrá en total. |
- $\alpha_k$ | **El riesgo que se gasta** en la revisión $k$: la probabilidad de que $Z_k$ pase su límite si no hay diferencia. | alfa
- $n_k$ | **Personas acumuladas** en la revisión $k$. |

## Definición y supuestos
Hay **falsa alarma** si no existe diferencia y alguna revisión pasa su límite:
:::anota
$$P\Bigl(\n{1}{|Z_1|>c_1}\;\text{ o }\;\cdots\;\text{ o }\;|Z_K|>\n{2}{c_K}\Bigr)$$
1 arriba | basta con una
2 abajo | cada revisión tiene su límite
:::

1. Los datos nuevos no dependen de los anteriores.
1. Hay bastante gente en cada revisión para que $Z_k$ siga una curva normal.
1. Las revisiones y los límites se escriben antes de empezar.

## Teorema
### a. Las revisiones se parecen
:::anota
$$\operatorname{Corr}(Z_j,Z_k)=\n{1}{\sqrt{n_j/n_k}}$$
1 arriba | cuanto más datos comparten, más cerca de 1
:::
### b. El riesgo se puede repartir
La probabilidad de falsa alarma no pasa de $\alpha_1+\cdots+\alpha_K$. Si la suma es 5 %, el riesgo total es, como máximo, 5 %.
### c. Mirando sin límite, la alarma llega siempre
Con el mismo límite de 1.96 y revisiones sin fin, la probabilidad de falsa alarma tiende a 1.

## Demostración
**El plan.** Se separan los datos viejos de los nuevos. Lo viejo da el parecido entre revisiones. Lo nuevo da, en cada vuelta, otra oportunidad de equivocarse que nunca baja de cierto valor.

### 1. El parecido
Sea $S_k$ la suma de los datos hasta la revisión $k$, en unidades de su desviación estándar. Entonces $Z_k=S_k/\sqrt{n_k}$. Lo que comparten $S_j$ y $S_k$ son los primeros $n_j$ datos:
:::anota
$$\operatorname{Corr}(Z_j,Z_k)=\frac{\n{1}{n_j}}{\sqrt{n_j}\sqrt{n_k}}=\sqrt{\frac{n_j}{n_k}}$$
1 arriba | la covarianza: solo los datos en común
:::
**Queda probado (a).**
:::cuenta A la mitad y al final
$\sqrt{1/2}=0.71$. Se parecen mucho, pero no son la misma prueba.
:::
### 2. La suma de los riesgos
La probabilidad de que ocurra alguna de varias cosas no pasa de la suma de sus probabilidades. **Queda probado (b).**
:::cuenta Diez revisiones
Con 5 % en cada una, el tope es 50 %. El valor real es 19 %, porque se parecen. Con 0.5 % en cada una, el tope es 5 %.
:::
### 3. Otra oportunidad en cada vuelta
Se revisa cada vez que la gente se multiplica por cuatro. La cuarta parte de los datos es vieja y el resto, nuevo:
:::anota
$$Z'=\n{1}{\frac12}Z+\n{2}{\frac{\sqrt3}{2}}U$$
1 abajo | raíz de un cuarto
2 abajo | raíz de tres cuartos
:::
$U$ es una normal estándar que solo depende de los datos nuevos. Si hasta ahora no hubo alarma, la probabilidad de pasar 1.96 esta vez es mínima cuando $Z=0$, porque la curva está centrada:
:::anota
$$P(|Z'|>1.96)\ge P\Bigl(|U|>\n{1}{\frac{1.96\cdot2}{\sqrt3}}\Bigr)=\n{2}{0.0236}$$
1 abajo | 2.26
2 arriba | en cada vuelta, pase lo que haya pasado antes
:::
### 4. Muchas vueltas
La probabilidad de no tener ninguna alarma en $m$ vueltas es, como máximo,
:::anota
$$(1-0.0236)^{\n{1}{m}}\to\n{2}{0}$$
1 arriba | el número de vueltas
2 arriba | tarde o temprano, hay alarma
:::
**Queda probado (c).**
:::cuenta Cien vueltas
$0.9764^{100}=0.09$. Es un tope prudente: con revisiones más seguidas se llega mucho antes.
:::

## Un ejemplo resuelto
Dos versiones **iguales**, revisiones igual de espaciadas y siempre el mismo límite de 1.96:

| Revisiones | Falsas alarmas |
|--:|--:|
| 1 | 5 % |
| 2 | 8.3 % |
| 5 | 14.2 % |
| 10 | 19.3 % |
| 20 | 24.8 % |

**Cómo mirar cinco veces y conservar el 5 %.** Hay dos repartos clásicos. Estos son los límites de $|Z|$:

| Revisión | Igual en todas | Exigente al inicio |
|--:|--:|--:|
| 1 | 2.41 | 4.56 |
| 2 | 2.41 | 3.22 |
| 3 | 2.41 | 2.63 |
| 4 | 2.41 | 2.28 |
| 5 | 2.41 | 2.04 |

El primero, de Pocock, permite parar pronto y exige más al final. El segundo, de O'Brien y Fleming, solo para al inicio si la diferencia es enorme, y termina casi con el 1.96 de siempre. Con gente para un poder de 80 % en una sola mirada, el segundo conserva 79 % y el primero, 71 %.

**Qué hacer en la práctica.** Una revisión a la mitad y otra al final alcanza para casi todo estudio. Con el reparto exigente, los límites son 2.80 y 1.98.

## Problemas
### Cinco revisiones, un solo riesgo
Quieres mirar 5 veces y que el riesgo total de falsa alarma no pase de 0.05. Lo repartes en partes iguales. ¿Qué valor p exiges en cada revisión?
:::respuesta 0.01
Correcto. Es un reparto seguro. Los límites de Pocock son algo menos exigentes porque aprovechan que las revisiones se parecen.
:::
:::si 0.05
Ese es el riesgo de cada mirada, y se suma en cada una.
:::
:::si 0.25
Es la suma si exiges 0.05 en las cinco.
:::
:::pista
La suma de los cinco riesgos tiene que dar 0.05.
:::
:::solución
$0.05/5=0.01$.
:::
### Qué tan parecidas son dos revisiones
La primera revisión se hace con 100 personas y la última con 400, que incluyen a las primeras. ¿Cuál es la correlación entre los dos valores de $Z$, si no hay diferencia?
:::respuesta 0.5
Correcto.
:::
:::si 0.25
Falta la raíz.
:::
:::si 2
Dividiste al revés. Una correlación no pasa de 1.
:::
:::pista
$\sqrt{n_j/n_k}$.
:::
:::solución
$\sqrt{100/400}=0.5$.
:::
### Significativo en la semana 3
Una prueba planeada para 10 semanas muestra un valor p de 0.04 en la semana 3. Nadie había previsto revisiones. El director quiere parar y anunciar al ganador. ¿Qué respondes?
:::opciones
- Seguir hasta la semana 10 y decidir con ese resultado :: Correcto. Es lo que se había fijado. Si alguien pregunta, se cuenta que se miró antes.
- Parar, porque 0.04 es menor que 0.05 :: Se podía haber parado en cualquier semana, así que el riesgo verdadero es bastante mayor que 5 %.
- Seguir una semana más y ver si se mantiene :: Es otra mirada sin límite fijado. Si no se mantiene, vendrá la pregunta de seguir otra más.
:::
:::pista
¿Qué habrían hecho si salía 0.30?
:::
:::solución
La primera.
:::
### El efecto al parar temprano
Una prueba bien planeada pasa su límite exigente en la primera de cinco revisiones y se detiene. La diferencia medida es de 15 puntos. ¿Qué se espera si se repite?
:::opciones
- Una diferencia menor de 15 puntos :: Correcto. Para pasar un límite tan alto con pocos datos hizo falta, además del efecto, algo de suerte.
- Más o menos 15 puntos :: Sería así si no se hubiera parado justo por salir alto.
- Ninguna diferencia, porque se paró antes :: El límite estaba fijado y el riesgo, controlado. Hay diferencia; lo que está inflado es el tamaño.
:::
:::pista
Es lo mismo que pasa con el [[efecto-inflado|efecto inflado]].
:::
:::solución
La primera. Se informa junto con el plan de revisiones.
:::

## Cuándo no vale
- **Mirar para cuidar la calidad siempre se puede:** cuántos respondieron, si el sorteo se cumplió, si el mensaje llegó. El problema es comparar el resultado entre los grupos y decidir con eso.
- **Parar por falta de efecto** también se planea. Que se pare así no prueba que el programa no sirva.
- **Un estudio corto puede perderse lo importante.** El efecto de la novedad se va, y los daños poco frecuentes tardan en verse.
- **Las cuentas bayesianas no lo arreglan todo.** La probabilidad final se interpreta igual aunque se pare antes, si la [[elegir-previa|información previa]] era razonable. Las falsas alarmas repetidas igual aumentan.

## En R
```r
set.seed(1)
z <- replicate(20000, { x <- cumsum(rnorm(10)); max(abs(x / sqrt(1:10))) })
mean(z > 1.96)    # cerca de 0.19: diez miradas con el límite de siempre
mean(z > 2.555)   # cerca de 0.05: el límite igual para diez miradas
```

## Para el informe
:::anota
"Se previeron {1:dos revisiones, a la mitad y al final}, con límites de 2.80 y 1.98 {2:para un riesgo total de 5 %}. La primera no pasó el límite {3:y el estudio siguió hasta completar la muestra}."
1 arriba | cuántas y cuándo
2 abajo | el riesgo de todo el estudio
3 abajo | qué se decidió en cada una
:::

## Dónde leerlo
- Evan Miller, <a href="https://www.evanmiller.org/how-not-to-run-an-ab-test.html" target="_blank" rel="noreferrer">How Not To Run an A/B Test</a>, corto y en inglés. Sus cifras no son las mismas de aquí porque revisa después de cada observación.
- <a href="https://arxiv.org/html/2410.01478v3" target="_blank" rel="noreferrer">Clinical trials with interim analyses</a>, en inglés. Ordena los términos y sigue un ejemplo con cada decisión posible.

## Explícalo sin mirar
1. Por qué diez miradas no dan 50 % de falsas alarmas.
1. Qué pasa si se mira sin límite.
1. Qué cambia entre un reparto igual y uno exigente al inicio.
1. Qué se puede mirar todos los días sin problema.
