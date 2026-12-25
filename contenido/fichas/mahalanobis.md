---
en: Mahalanobis distance
simbolos: ["D²"]
alias: [distancia de Mahalanobis, Mahalanobis distance, casos raros con varias variables, valores atípicos multivariados, multivariate outliers, combinación rara de respuestas]
preguntas: ["Ningún valor es raro por separado, pero la combinación sí. ¿Cómo la detecto?", "¿Cómo encuentro entrevistas extrañas?"]
respuesta: "Mide qué tan raro es un caso mirando todas las variables a la vez. Descuenta que algunas van juntas, así que encuentra combinaciones que nadie más tiene."
formula: |
  $$D^2=\frac{\n{1}{z_1^2-2\rho z_1z_2+z_2^2}}{\n{2}{1-\rho^2}}$$
  1 arriba | las dos distancias, corregidas por su relación
  2 abajo | más chico si las variables van muy juntas
  lee | zeta uno al cuadrado menos dos ro zeta uno zeta dos más zeta dos al cuadrado, entre uno menos ro al cuadrado.
figura: mahalanobis
calculadora: mahalanobis
apuesta:
  p: "Peso y talla van muy juntos. ¿Quién es más raro: alguien alto y pesado, o alguien bajo y pesado, los dos con las mismas distancias al promedio?"
  o: ["El bajo y pesado", "El alto y pesado", "Los dos igual"]
  x: "Ser alto y pesado es lo que se espera. Lo otro rompe el patrón."
confunde:
  - [atipicos, "Allí se revisa una variable cada vez. Un hogar puede tener valores normales en todas y una combinación imposible."]
  - [malos, "**\"Un caso con distancia grande es un error y se borra.\"** Es un caso para revisar. Puede ser la única persona de ese tipo en la muestra."]
---
## Notación
Edad y años de estudio de los hijos en una base, ya estandarizados, con correlación de 0.8. Son datos inventados.
- $z_1,\;z_2$ | **Las dos variables de una persona,** en desviaciones desde el promedio. | $1.5$ y $-1.5$
- $D^2$ | **La distancia de Mahalanobis, al cuadrado.** | $22.5$
- $s$ | **La suma estandarizada:** $(z_1+z_2)$ entre su desviación. | $0$
- $t$ | **La resta estandarizada:** $(z_1-z_2)$ entre la suya. | $4.74$

### Símbolos de fichas anteriores
- $\rho$ | **La correlación entre las dos.** | $0.8$
- $V(\,),\;E(\,)$ | **La varianza y el promedio esperado.** |
- $\chi^2$ | **La suma de normales al cuadrado,** para poner un corte. |
- $\Sigma^{-1}$ | **La inversa de la matriz de covarianzas.** Hace el mismo papel que dividir entre la varianza. |

## Definición y supuestos
La distancia común trata igual a todas las direcciones: $z_1^2+z_2^2$. La de **Mahalanobis** pregunta primero hacia dónde se extiende la nube. Alejarse a lo largo cuesta poco. Alejarse a lo ancho, mucho.

Con más de dos variables la fórmula es $D^2=(x-\bar x)'\Sigma^{-1}(x-\bar x)$.

Se supone que:
1. La nube tiene una sola forma alargada, sin curvas ni varios grupos.
1. El promedio y las covarianzas no están deformados por los mismos casos que se buscan.
1. Para usar un corte de la $\chi^2$, los datos siguen de cerca una normal.

## Teorema
### a. Son dos distancias comunes
:::anota
$$D^2=\n{1}{s^2}+\n{2}{t^2}$$
1 abajo | a lo largo de la nube
2 arriba | a lo ancho
:::
con $s=\dfrac{z_1+z_2}{\sqrt{2(1+\rho)}}$ y $t=\dfrac{z_1-z_2}{\sqrt{2(1-\rho)}}$, que no tienen relación entre sí.
### b. Lo que se espera
El promedio de $D^2$ en toda la población es 2, el número de variables.

## Demostración
**El plan.** La suma y la resta de dos variables estandarizadas no van juntas. Medidas en su propia escala, la distancia común ya es justa.

### 1. La suma y la resta no van juntas
$\operatorname{Cov}(z_1+z_2,\,z_1-z_2)=V(z_1)-V(z_2)=1-1=0$. Sus varianzas son $2+2\rho$ y $2-2\rho$. Al dividir entre sus desviaciones, $s$ y $t$ tienen varianza 1.
:::usa var-combinacion
La varianza de una suma es la de cada una más dos veces la covarianza.
:::
:::cuenta Con correlación 0.8
$2\cdot1.8=3.6$ y $2\cdot0.2=0.4$. La nube es tres veces más larga que ancha: $\sqrt{3.6/0.4}=3$.
:::
### 2. Sumar las dos
$$s^2+t^2=\frac{(z_1+z_2)^2(1-\rho)+(z_1-z_2)^2(1+\rho)}{2(1-\rho^2)}$$
Arriba, los cuadrados juntan $2z_1^2+2z_2^2$ y los dobles productos, $-4\rho z_1z_2$. Al simplificar el 2 queda la fórmula. **Queda probado (a).**
:::cuenta La persona rara
$s=0$ y $t=3/\sqrt{0.4}=4.74$. $D^2=22.5$. Con la fórmula: $(2.25+3.6+2.25)/0.36=22.5$.
:::
### 3. El promedio
$E(s^2)=V(s)=1$ y $E(t^2)=1$. La suma es 2. **Queda probado (b).** Si además son normales, $D^2$ es una $\chi^2$ con 2 grados de libertad.
:::usa ji-t-f ficha
La suma de normales estandarizadas al cuadrado, sin relación entre sí, es una chi cuadrado.
:::

## Un ejemplo resuelto
Dos personas, ninguna con un valor extraño por separado:

| | $z_1$ | $z_2$ | Distancia común | $D^2$ |
|:--|--:|--:|--:|--:|
| Rosa | 2 | 2 | 8 | 4.4 |
| Saúl | 1.5 | −1.5 | 4.5 | 22.5 |

:::anota
$$\n{1}{\frac{4-6.4+4}{0.36}}=4.4\qquad\n{2}{\frac{2.25+3.6+2.25}{0.36}}=22.5$$
1 arriba | Rosa sigue el patrón
2 abajo | Saúl lo rompe
:::

**La distancia común elige a Rosa como la más rara. Se equivoca.** Rosa tiene mucho de las dos cosas, que es lo normal cuando van juntas. Saúl tiene mucho de una y poco de la otra.

Con dos variables, 1 de cada 100 personas pasa de 9.21. Saúl pasa. **Se revisa su entrevista:** quizá se cambió un dato, quizá respondió otra persona, o quizá es un caso real y poco común.

## Problemas
### Distancia de un caso
Dos variables estandarizadas tienen correlación de 0.6. Una persona tiene 1 en la primera y −1 en la segunda. ¿Cuánto vale $D^2$?
:::respuesta 5 0.03
Correcto.
:::
:::si 2
Esa es la distancia común, que ignora la correlación.
:::
:::si 1.25
Ese es el resultado con 1 y 1. El producto aquí es negativo, y suma.
:::
:::pista
$(1+1.2+1)/(1-0.36)$.
:::
:::solución
$3.2/0.64=5$.
:::
### Sin correlación
Una persona tiene 3 en la primera variable y 4 en la segunda. Si las variables no tienen relación, ¿cuánto vale $D^2$?
:::respuesta 25 0.05
Correcto. Sin correlación es la distancia común.
:::
:::si 5
Esa es la distancia sin elevar al cuadrado.
:::
:::si 7
Se suman los cuadrados, no los valores.
:::
:::pista
Pon $\rho=0$.
:::
:::solución
$9+16=25$.
:::
### Demasiados casos raros
Se revisan 5000 entrevistas con diez variables, y se marcan las que pasan del corte de 1 %. ¿Cuántas se marcarían aunque todas estén bien?
:::respuesta 50 0.5
Correcto. Marcar no es acusar.
:::
:::si 500
Eso es el 10 %.
:::
:::si 0
El corte deja fuera al 1 % por definición, incluso en datos perfectos.
:::
:::pista
El 1 % de 5000.
:::
:::solución
El 1 % de 5000 es 50. Si salen 60, no pasa nada especial. Si salen 400, o los datos no son normales, o hay un problema de campo.
:::
### Mismo valor en las dos
Demuestra que si $z_1=z_2=z$, entonces $D^2=2z^2/(1+\rho)$.
:::pista
¿Cuánto vale $t$?
:::
:::solución
$t=0$, porque la resta es cero. $s=2z/\sqrt{2(1+\rho)}$, y $s^2=4z^2/(2(1+\rho))=2z^2/(1+\rho)$. Con correlación cercana a 1 vale casi $z^2$: las dos variables dicen lo mismo, y el caso cuenta como raro una sola vez.
:::

## Cuándo no vale
- **Varios casos raros se esconden entre sí:** agrandan la nube y ya no se ven lejos. Se usa una versión resistente, como `MASS::cov.rob`.
- **Con variables de sí o no o de pocas opciones** el corte de la $\chi^2$ no vale. Sirve para ordenar, no para decidir.
- **Con casi tantas variables como casos** la matriz no se puede invertir.
- **Para detectar entrevistas descuidadas** es una pista entre varias. Se junta con la duración y con las respuestas repetidas.

## En R
```r
rho <- 0.8; S <- matrix(c(1, rho, rho, 1), 2)
casos <- rbind(Rosa = c(2, 2), Saul = c(1.5, -1.5))
mahalanobis(casos, c(0, 0), S)          # 4.44 y 22.50
qchisq(0.99, 2)                         # corte: 9.21
# mahalanobis(base, colMeans(base), cov(base)) para una base de números
```

## Para el informe
"Se revisaron las 52 entrevistas con combinaciones poco usuales de respuestas (distancia de Mahalanobis, corte de 1 %). Se corrigieron 9 errores de digitación y el resto se mantuvo."

## Dónde leerlo
La guía del paquete careless muestra <a href="https://www.ryentes.com/careless/intro.html" target="_blank" rel="noreferrer">esta distancia junto con otras señales de respuestas descuidadas</a>, y advierte que no hay un corte universal. En inglés.

## Explícalo sin mirar
1. Por qué Saúl es más raro que Rosa.
1. Qué hace la correlación en la fórmula.
1. Por qué un caso marcado no se borra sin revisarlo.
:::modelo Por qué Saúl es más raro que Rosa.
Las dos variables suben juntas. Rosa tiene mucho en las dos, que es lo que se espera de alguien por encima del promedio: está lejos, pero dentro de la nube. Saúl tiene mucho en una y poco en la otra. Cada valor por separado es común, y la combinación casi nadie la tiene. La distancia de Mahalanobis mide eso, y la distancia común no.
- Las variables suben juntas.
- Rosa sigue el patrón y Saúl lo rompe.
- La combinación es lo raro, no cada valor.
falta | Decir que Saúl tiene un valor extremo en alguna variable.
:::
