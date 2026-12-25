---
en: model calibration, recalibration, calibration plot
simbolos: []
alias: [recalibrar, curva de calibración, calibration plot, calibración de un modelo, probabilidades infladas, escalamiento de platt, isotónica, observado contra esperado]
preguntas: ["El modelo dice 30 %. ¿Ocurre 3 de cada 10 veces?", "¿Cómo corrijo un modelo que exagera?"]
respuesta: "Un modelo está calibrado si lo que llama 30 % ocurre 3 de cada 10 veces. Si exagera siempre, se corrigen todos sus momios con un mismo número."
formula: |
  $$\n{1}{0.43}\cdot\n{2}{0.5}=0.21\;\longrightarrow\;\n{3}{18\,\%}$$
  1 arriba | momios de lo que el modelo llama 30 %
  2 abajo | la corrección, igual para todos
  3 arriba | la probabilidad corregida
  lee | cero punto cuarenta y tres por cero punto cinco da cero punto veintiuno, que es dieciocho por ciento.
figura: calibrar-modelo
confunde:
  - [clasificacion, "El área bajo la curva dice si ordena bien. Un modelo puede ordenar perfecto y decir 60 % donde ocurre 20 %."]
  - [acierto-pronosticos, "Ahí se juzga a quien pronostica. Aquí se revisa y se corrige un modelo."]
  - [calibracion, "Esa calibración ajusta los pesos de una encuesta a totales conocidos. Solo comparten el nombre."]
---
## La idea
Un puntaje sirve para dos cosas. **Ordenar:** a quién se atiende primero. Y **decir cuánto:** cuántos de cada cien, cuánto presupuesto hace falta. Para lo primero basta el orden. Para lo segundo, las probabilidades tienen que ser ciertas.

**Cómo se revisa.** Con datos que el modelo no vio:
1. Se ordenan los casos por la probabilidad que les dio.
1. Se hacen grupos, por ejemplo diez.
1. En cada uno se compara la probabilidad promedio con la parte en que ocurrió.

En un gráfico, con lo predicho abajo y lo ocurrido al costado, un modelo calibrado queda sobre la diagonal.

**Cómo se corrige.**
- **Si se equivoca siempre para el mismo lado,** se multiplican todos los momios por un número. Es lo más simple y suele bastar.
- **Si además exagera en los extremos,** se ajusta una logística con el puntaje como única variable.
- **Con miles de casos,** se puede trazar una curva libre que solo suba.

El orden de los casos no cambia. El modelo discrimina igual que antes.

## Un ejemplo resuelto
Un modelo de abandono se hizo en Lima y se usa en Cusco. Se revisan 3000 estudiantes de Cusco, con datos inventados.

| Lo que dice el modelo | Ocurrió | Momios por 0.5 | Corregido |
|--:|--:|--:|--:|
| 10 % | 5 % | 0.056 | 5 % |
| 30 % | 18 % | 0.214 | 18 % |
| 60 % | 43 % | 0.750 | 43 % |

El modelo exagera en los tres grupos. Con un solo número, 0.5, se corrigen todos:
:::anota
$$\n{1}{\frac{0.6}{0.4}}\cdot0.5=0.75\;\longrightarrow\;\frac{0.75}{\n{2}{1.75}}=43\,\%$$
1 arriba | momios de 60 %
2 abajo | uno más los momios
:::

**Con 1000 estudiantes en cada grupo,** el modelo pedía cupos para $100+300+600=1000$. Harán falta cerca de 660.

## Problemas
### Corregir una probabilidad
Un modelo se corrige multiplicando los momios por 0.25. Dice 80 % para un hogar. ¿Cuánto queda, en porcentaje?
:::respuesta 50 %
Correcto.
:::
:::si 20
Multiplicaste la probabilidad. Se multiplican los momios.
:::
:::si 100
Un momio de 1 es una probabilidad de 50 %, no de 100 %.
:::
:::pista
Los momios de 80 % son 4.
:::
:::solución
$4\cdot0.25=1$, y $1/(1+1)=50\,\%$.
:::
### Esperados y observados
Un modelo da en promedio 12 % a 2500 personas, y ocurre en 200. ¿Cuántos casos predijo de más?
:::respuesta 100 1
Correcto.
:::
:::si 300
Esos son los que predijo. Falta restar los que ocurrieron.
:::
:::si 4
Son los puntos de diferencia: 12 % contra 8 %. Se piden casos.
:::
:::pista
$0.12\cdot2500-200$.
:::
:::solución
$300-200=100$ casos. Es la primera revisión, y basta con dos números.
:::
### Qué falla
Dos modelos tienen la misma área bajo la curva, 0.80. El primero está calibrado y el segundo dice siempre el doble de lo que ocurre. ¿Para qué no sirve el segundo?
:::opciones
- Para calcular el presupuesto del próximo año :: Correcto. Pediría el doble. Para elegir a los 100 primeros sirve igual.
- Para elegir a quién atender primero :: Para eso sí: ordena igual que el otro.
- Para nada :: Sirve para ordenar, y se puede corregir.
:::
:::pista
¿En qué uso importa el número y no el orden?
:::
:::solución
El área solo mira el orden. Por eso se informa junto con la comparación de esperados y observados.
:::

## Cuándo no vale
- **Con pocos casos por grupo,** lo ocurrido baila mucho. Un grupo de 20 puede dar 10 % o 45 % por azar.
- **Calibrado en total no es calibrado en cada grupo.** Puede exagerar en mujeres y quedarse corto en hombres. Se revisa por separado: [[equidad-modelo]].
- **Un modelo inútil puede estar calibrado:** el que da a todos el porcentaje general.
- **La corrección se vuelve a revisar** cuando pasa el tiempo: [[modelo-envejece]].

## En R
```r
p <- c(0.10, 0.30, 0.60); o <- p / (1 - p) * 0.5
round(100 * o / (1 + o))                             # 5, 18 y 43
# el número que corrige, con datos nuevos (y observado, p predicho):
# exp(coef(glm(y ~ offset(qlogis(p)), family = binomial)))
set.seed(2); q <- runif(4000, 0.05, 0.9); y <- rbinom(4000, 1, plogis(qlogis(q) + log(0.5)))
exp(coef(glm(y ~ offset(qlogis(q)), family = binomial)))   # cerca de 0.5
```

## Para el informe
"En Cusco, el modelo predijo más abandonos de los que ocurrieron. Se corrigió con los datos de 3000 estudiantes. Después de la corrección, lo predicho y lo observado difieren en menos de 1 punto en cada grupo."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6857513" target="_blank" rel="noreferrer">artículo abierto</a> explica las formas de corregir un modelo, de la más simple a rehacerlo, y cómo elegir la menor que baste. En inglés.
