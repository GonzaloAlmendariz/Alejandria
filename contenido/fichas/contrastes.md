---
en: contrasts between means
simbolos: ["L", "c_i", "SC_L"]
alias: [contraste, contrastes, comparación planificada, contrastes ortogonales, comparaciones planeadas, tendencia lineal, un grupo contra el promedio de los demás, contrast, planned comparison]
preguntas: ["¿Cómo comparo un grupo contra el promedio de los otros?", "¿Cómo pruebo si el resultado sube con la dosis?"]
respuesta: "Es una comparación entre promedios escrita con pesos que suman cero. Permite probar justo la pregunta que interesa, con todos los grupos y un solo margen."
formula: |
  $$L=\n{1}{c_1}\bar y_1+c_2\bar y_2+\dots+c_k\bar y_k\qquad\n{2}{\textstyle\sum c_i=0}$$
  1 arriba | el peso de cada grupo
  2 abajo | lo que se suma en unos se resta en otros
  lee | L es la suma de los promedios, cada uno por su peso, y los pesos suman cero.
figura: contrastes
apuesta:
  p: "Hay un grupo sin aviso y tres con avisos distintos. ¿Cuántas pruebas hacen falta para saber si avisar sirve, en promedio?"
  o: ["Una", "Tres", "Seis"]
  x: "Se compara el grupo sin aviso contra el promedio de los otros tres."
confunde:
  - [anova, "El análisis de varianza pregunta si hay alguna diferencia, sin decir cuál. Un contraste hace una pregunta concreta, y por eso la detecta mejor."]
  - [comparar-grupos, "Allí se revisan todas las parejas. Aquí se eligen antes unas pocas comparaciones, que pueden juntar varios grupos."]
  - [var-combinacion, "Es la misma cuenta. Lo nuevo es que los pesos suman cero, y por eso el nivel general desaparece."]
---
## Notación
Una clínica prueba cómo recordar las citas. Cuatro grupos de 25 personas, sorteados. El resultado es un puntaje de cumplimiento, con datos inventados.

| Grupo | Sin aviso | Carta | Mensaje | Llamada |
|:--|--:|--:|--:|--:|
| Promedio | 50 | 55 | 57 | 60 |

- $c_i$ | **El peso del grupo $i$** en la comparación. |
- $L$ | **El contraste:** la suma de los promedios por sus pesos. |
- $\text{SC}_L$ | **La suma de cuadrados del contraste,** la parte de la variación entre grupos que explica. |

### Símbolos de fichas anteriores
- $\mu_i$ | **El promedio real del grupo $i$.** |
- $\sigma$ | **La desviación real dentro de los grupos.** |
- $s$ | **La misma desviación, calculada en los datos.** | $10$
- $n$ | **Las personas de cada grupo.** | $25$
- $k$ | **El número de grupos.** | $4$

## Definición y supuestos
Un contraste estima $\sum c_i\mu_i$, con $\sum c_i=0$. Tres preguntas de la clínica:

| Pregunta | Sin aviso | Carta | Mensaje | Llamada | $L$ |
|:--|--:|--:|--:|--:|--:|
| 1. ¿Avisar sirve? | $-1$ | $\frac13$ | $\frac13$ | $\frac13$ | 7.33 |
| 2. ¿Llamar es mejor que escribir? | 0 | $-\frac12$ | $-\frac12$ | 1 | 4 |
| 3. ¿Mensaje o carta? | 0 | $-1$ | 1 | 0 | 2 |

1. Los grupos son independientes, con la misma desviación.
1. Los contrastes se eligen **antes** de ver los datos.
1. Dos contrastes son **ortogonales** si $\sum c_id_i=0$, con grupos del mismo tamaño. Los tres de arriba lo son.

## Teorema
### a. Estima sin sesgo, con un solo error
:::anota
$$E(L)=\sum c_i\mu_i\qquad\operatorname{Var}(L)=\sigma^2\n{1}{\sum\frac{c_i^2}{n}}$$
1 abajo | pesos grandes, más error
:::
### b. Los ortogonales no se repiten
Si $\sum c_id_i=0$, los dos contrastes tienen covarianza cero: uno no dice nada del error del otro.
### c. Su parte de la variación
:::anota
$$\text{SC}_L=\frac{L^2}{\sum c_i^2/n}\qquad\text{y}\qquad\frac{\text{SC}_L}{s^2}=\n{1}{t^2}$$
1 abajo | la t del contraste, al cuadrado
:::

## Demostración
**El plan.** Todo sale de la varianza de una suma de promedios independientes. La covarianza se calcula igual, y solo quedan los términos de un mismo grupo.

### 1. Esperanza y varianza
La esperanza de una suma con pesos es la suma con los mismos pesos: $\sum c_i\mu_i$. Los promedios son independientes, y cada uno varía $\sigma^2/n$. Al multiplicarlo por $c_i$, su varianza se multiplica por $c_i^2$. Se suman. **Queda probado (a).**
:::usa var-combinacion
La varianza de una suma con pesos es la suma de las varianzas por los pesos al cuadrado, si no hay covarianzas.
:::
:::cuenta El primer contraste
$\sum c_i^2=1+3\cdot\frac19=\frac43$. El error estándar es $10\sqrt{(4/3)/25}=2.31$.
:::
### 2. Dos contrastes
Sean $L$ con pesos $c_i$ y $M$ con pesos $d_i$. Al multiplicarlos aparecen parejas de promedios. Las de grupos distintos son independientes y tienen covarianza cero. Quedan las del mismo grupo:
:::anota
$$\operatorname{Cov}(L,M)=\frac{\sigma^2}{n}\n{1}{\sum c_id_i}$$
1 abajo | cero si son ortogonales
:::
**Queda probado (b).**
:::usa covarianza
La covarianza de una cantidad consigo misma es su varianza, aquí $\sigma^2/n$.
:::
:::cuenta El primero y el segundo
$-1\cdot0+\frac13\cdot(-\frac12)+\frac13\cdot(-\frac12)+\frac13\cdot1=0$.
:::
### 3. La t al cuadrado
La t del contraste es $L$ entre su error estándar, $s\sqrt{\sum c_i^2/n}$. Al cuadrado:
:::anota
$$t^2=\frac{L^2}{s^2\sum c_i^2/n}=\frac{\n{1}{\text{SC}_L}}{s^2}$$
1 arriba | $L^2$ entre $\sum c_i^2/n$
:::
**Queda probado (c).**
:::usa t-no-z ficha
Una estimación entre su error estándar, con la desviación calculada en los datos, es una t.
:::

## Un ejemplo resuelto
La desviación dentro de los grupos es 10, con 96 grados de libertad.

| Pregunta | $L$ | Error estándar | t | $\text{SC}_L$ |
|:--|--:|--:|--:|--:|
| Avisar o no | 7.33 | 2.31 | 3.18 | 1008 |
| Llamar o escribir | 4 | 2.45 | 1.63 | 267 |
| Mensaje o carta | 2 | 2.83 | 0.71 | 50 |

Avisar ayuda: 7.3 puntos, con intervalo de 2.7 a 11.9. Entre las formas de avisar no se ve una diferencia clara.

**Las tres partes suman la variación entre grupos:**
:::anota
$$\n{1}{1008+267+50}=1325=\n{2}{25\,(5.5^2+0.5^2+1.5^2+4.5^2)}$$
1 arriba | tres contrastes ortogonales
2 abajo | la del análisis de varianza
:::

Con $k$ grupos hay $k-1$ contrastes ortogonales, y se reparten toda la diferencia.

**Para una dosis** se usan pesos que suben parejo. Con cuatro dosis a la misma distancia: $-3,-1,1,3$.

## Problemas
### Tendencia con la dosis
Cuatro grupos recibieron 0, 1, 2 y 3 visitas. Sus promedios son 10, 12, 15 y 17. ¿Cuánto vale el contraste con pesos −3, −1, 1 y 3?
:::respuesta 24 0
Correcto. Es positivo: el resultado sube con las visitas.
:::
:::si 7
Eso es el último menos el primero. Los del medio también cuentan.
:::
:::si 108
Sumaste todo sin los signos negativos en su lugar. Los pesos de los dos primeros restan.
:::
:::pista
$-3\cdot10-12+15+3\cdot17$.
:::
:::solución
$-30-12+15+51=24$. Para pasarlo a pendiente se divide entre $\sum c_i^2/2=10$: 2.4 puntos por visita.
:::
### Error de un contraste
Un grupo de control se compara con el promedio de dos programas. Hay 50 personas por grupo y la desviación es 12. ¿Cuál es el error estándar?
:::respuesta 2.08 0.02 puntos
Correcto.
:::
:::si 2.4
Ese es el error al comparar un grupo con otro solo. Aquí un lado junta dos.
:::
:::si 1.7
Ese es el error del promedio de un grupo.
:::
:::pista
Los pesos son $-1$, $\frac12$ y $\frac12$.
:::
:::solución
$\sum c_i^2=1.5$ y $12\sqrt{1.5/50}=2.08$.
:::
### Una comparación vista después
Al mirar los datos, la región Sur parece distinta del promedio de las otras cinco. Nadie lo había previsto. ¿Cómo se prueba?
:::opciones
- Con la corrección de Scheffé, que cubre cualquier contraste :: Correcto. Pide más, porque los datos sugirieron la pregunta.
- Con la t del contraste y el corte de siempre :: Ese corte vale para preguntas decididas antes. Entre seis regiones, alguna siempre parece distinta.
- No se puede probar de ninguna manera :: Se puede, con un corte más exigente, y conviene confirmarlo con datos nuevos.
:::
:::pista
¿Quién eligió la comparación, la persona o los datos?
:::
:::solución
Scheffé compara $\text{SC}_L/(k-1)$ con el corte del análisis de varianza. Encuentra poco. Lo más honesto es presentarlo como una pista.
:::
### Pesos por diez
Demuestra que al multiplicar todos los pesos por 10 no cambian ni la t ni $\text{SC}_L$.
:::pista
¿Qué le pasa a $L$ y qué a su error estándar?
:::
:::solución
Con pesos $10c_i$, el contraste es $10L$ y su error estándar es $s\sqrt{\sum100c_i^2/n}$, también 10 veces mayor. Al dividir, el 10 se cancela y la t queda igual. En $\text{SC}_L$, arriba hay $100L^2$ y abajo $100\sum c_i^2/n$: queda igual. Por eso se puede usar $-3,1,1,1$ en lugar de tercios para la prueba. Para informar el tamaño se vuelve a los pesos que dan un promedio.
:::

## Cuándo no vale
- **Si se elige mirando los datos,** el margen de siempre es muy angosto. Se usa Scheffé.
- **Con varianzas distintas** entre grupos, cada uno lleva la suya: $\sum c_i^2s_i^2/n_i$.
- **Con grupos de distinto tamaño,** la condición para ser ortogonales es $\sum c_id_i/n_i=0$, y los de la tabla dejan de serlo.
- **No hace falta que sean ortogonales.** Manda la pregunta. Si son varios, se corrige: [[comparar-grupos]].
- **Un promedio de programas puede esconder** que uno ayuda y otro perjudica.

## En R
```r
m <- c(50, 55, 57, 60); n <- 25; s <- 10
C <- rbind(aviso = c(-1, 1/3, 1/3, 1/3), llamar = c(0, -1/2, -1/2, 1), mensaje = c(0, -1, 1, 0))
L <- C %*% m; ee <- s * sqrt(rowSums(C^2) / n)
cbind(L, ee, t = L / ee, SC = L^2 / (rowSums(C^2) / n))
L[1] + c(-1, 1) * qt(0.975, 96) * ee[1]        # 2.7 a 11.9
```

## Para el informe
"Los grupos con algún aviso cumplieron 7.3 puntos más que el grupo sin aviso (IC 95 %: 2.7 a 11.9). La comparación se definió antes de recoger los datos."

## Dónde leerlo
El libro de <a href="https://people.math.ethz.ch/~meier/teaching/anova/contrasts-and-multiple-testing.html" target="_blank" rel="noreferrer">Lukas Meier</a> explica los contrastes, Scheffé y Dunnett, con R. En inglés.

## Explícalo sin mirar
1. Por qué los pesos suman cero.
1. Por qué un contraste puede ver algo que el análisis de varianza no ve.
1. Qué cambia si la comparación se decide después de mirar.
:::modelo Por qué los pesos suman cero.
Un contraste compara unos grupos con otros. Si todos los promedios reales fueran iguales, la comparación debería dar cero. Eso ocurre solo si lo que se suma en unos grupos se resta en los demás. Con pesos que no suman cero, el resultado dependería del nivel general y no de las diferencias.
- Si todos son iguales, debe dar cero.
- El nivel general se cancela.
falta | Decir que es una regla sin decir qué pasaría si no se cumple.
:::
