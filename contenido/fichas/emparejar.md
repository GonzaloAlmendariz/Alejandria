---
en: matching, inverse probability weighting, propensity score
simbolos: ["e(x)", IPW, PSM]
alias: [emparejamiento, matching, pareamiento, puntaje de propensión, propensity score, psm, ipw, ponderación por probabilidad inversa, inverse probability weighting, traslape, overlap, soporte común, balance, selección en observables, doblemente robusto, cbps, entropy balancing]
preguntas: ["¿Cómo comparo participantes con personas parecidas?", "¿Emparejar es como un experimento?"]
respuesta: "Compara a quienes se parecen en lo que mediste. Si algo que no mediste también decidió quién entró, el sesgo sigue ahí."
formula: |
  $$E[Y(1)]=E\!\left[\frac{\n{1}{D\,Y}}{\n{2}{e(X)}}\right]$$
  1 arriba | solo cuentan quienes participaron
  2 abajo | la probabilidad que tenían de participar
  lee | quien era poco probable que entrara, y entró, representa a muchos.
figura: emparejar
calculadora: emparejar
apuesta:
  p: "Emparejas a cada participante con alguien de su misma edad, sexo, estudios y distrito. Quedan idénticos en eso. ¿Es como un sorteo?"
  o: ["No, pueden ser distintos en lo que no mediste", "Sí, si coinciden en todo lo medido", "Sí, si hay muchas variables"]
  x: "Uno se inscribió y el otro no, teniendo la misma edad y los mismos estudios. Alguna diferencia hubo."
confunde:
  - [residuos, "**\"Emparejar corrige más sesgo que una regresión con los mismos controles.\"** Es falso en general. Las dos suponen que no falta ninguna variable importante. La regresión supone además la forma de la relación, y emparejar no."]
  - [no-responde, "Es el mismo cálculo que se usa para corregir a quienes no contestan."]
---
## Notación
:::anota
$$\n{1}{e}(x)=P(\n{2}{D=1}\mid\n{3}{X=x})$$
1 arriba | una probabilidad, no el número 2.718
2 abajo | de participar
3 arriba | entre quienes son así
:::

- $X_i$ | **Lo que mediste antes del programa.** | zona
- $e(x)=P(D=1\mid X=x)$ | **El puntaje de propensión:** la probabilidad de participar. | $0.8$ y $0.2$
- $\bar Y_1(x),\;\bar Y_0(x)$ | **Los promedios** de participantes y no participantes con ese $x$. |
- $\text{ATE},\;\text{ATT}$ | **El efecto promedio en todos,** y en los que participaron. | $3$ y $2.4$
- $\dfrac{D_i}{e(X_i)}$ | **El peso** de un participante. | $1.25$ o $5$
- $g(X)$ | **Cualquier cuenta con lo que mediste.** | la edad

### Símbolos de fichas anteriores
- $Y(1),\;Y(0)$ | **Los dos resultados posibles** de cada persona. |
- $D_i$ | **Vale 1 si $i$ participó.** |

## Definición y supuestos
1. **Lo que importa está medido.** A igual $X$, participar no guarda relación con $Y(1)$ ni con $Y(0)$. Se llama **independencia condicional**, o selección en observables.
1. **Traslape.** $0<e(x)<1$: con cualquier $x$ hay quienes participan y quienes no.

El segundo se ve en los datos. El primero, no.

## Teorema
### a. Comparación dentro de cada $x$
:::anota
$$\text{ATE}=\sum_x\n{1}{P(x)}\,\bigl[\n{2}{\bar Y_1(x)-\bar Y_0(x)}\bigr]$$
1 arriba | qué parte de la gente es así
2 abajo | la diferencia entre parecidos
:::
Con $P(x\mid D=1)$ en vez de $P(x)$ se obtiene el $\text{ATT}$.
### b. Ponderación equivalente
$$E[Y(1)]=E\!\left[\frac{DY}{e(X)}\right]$$
:::anota
$$E[Y(0)]=E\!\left[\frac{\n{1}{(1-D)}\,Y}{\n{2}{1-e(X)}}\right]$$
1 arriba | vale 1 si no participó
2 abajo | su probabilidad de no participar
:::
### c. Equilibrio de los pesos
Para cualquier función $g$ de lo que mediste, como la edad:
:::anota
$$\n{1}{E\!\left[\frac{D\,g(X)}{e(X)}\right]}=\n{2}{E[g(X)]}$$
1 arriba | los participantes, con sus pesos
2 abajo | toda la muestra
:::

## Demostración
**El plan.** Quienes participaron son distintos de los demás, pero se supone que, a igual $x$, participar no se relaciona con lo que habría pasado. Entonces se compara dentro de cada $x$ y se promedia. (b) llega a lo mismo con pesos, porque dividir entre la probabilidad de participar la cancela. (c) usa esa cancelación con la edad o cualquier dato previo.

### 1. Efecto con un mismo $x$
Por (1), $E[Y\mid D=1,x]=E[Y(1)\mid x]$, y lo mismo con 0. La diferencia es el efecto promedio con ese $x$. Promédialo con los pesos de la población, o con los de quienes participaron. **Queda probado (a).**
:::usa metodos b
Dentro de cada $x$ el sesgo de selección es cero.
:::
:::cuenta En las dos zonas
Los efectos son 2 y 4. En todos, $\tfrac12\cdot2+\tfrac12\cdot4=3$. En quienes participaron, $0.8\cdot2+0.2\cdot4=2.4$.
:::
### 2. Efecto del peso
Fija $x$. $DY$ vale $Y(1)$ si participó y 0 si no. Como a igual $x$ participar no se relaciona con $Y(1)$,
:::anota
$$\frac{\n{1}{e(x)}\,E[Y(1)\mid x]}{\n{2}{e(x)}}=E[Y(1)\mid x]$$
1 arriba | la parte que participó
2 abajo | el peso la compensa: se cancelan
:::
Promedia sobre $x$. El otro caso es igual. **Queda probado (b).**
:::usa promedio-grupo a
El promedio de los promedios condicionales es el promedio total.
:::
:::cuenta Con 100 personas y e(x) = 0.2
Participan 20, y cada una pesa $1/0.2=5$. Juntas representan a las 100.
:::
:::nota Relación con Horvitz-Thompson
Cada participante representa a $1/e(x)$ personas parecidas, como cada entrevistado representa a $1/\pi_i$. La diferencia es que $\pi_i$ lo pusiste tú, y $e(x)$ hay que estimarla.
:::
### 3. Equilibrio
Repite el paso 2 con $g(X)$ en lugar de $Y$: $E[D\mid x]=e(x)$ y se cancela. **Queda probado (c).** No usa el supuesto (1), y por eso se puede revisar: con los pesos, los dos grupos deben tener la misma edad promedio.
:::cuenta La edad de las dos zonas
Hay 100 personas en cada una, de 30 y de 50 años en promedio. Sin pesos, los participantes promedian $\tfrac{80\cdot30+20\cdot50}{100}=34$. Con pesos, 40, como la población.
:::

## Un ejemplo resuelto
Un programa voluntario, con 200 personas.

| Zona | Participan | Su $Y$ | No participan | Su $Y$ | $e(x)$ |
|---|---|---|---|---|---|
| Rural | 80 | 10 | 20 | 8 | 0.8 |
| Urbana | 20 | 20 | 80 | 16 | 0.2 |

**Sin ajustar:** $12.0-14.4=-2.4$. El programa parece perjudicial.

**Dentro de cada zona:** 2 en la rural y 4 en la urbana.
- En todos: $0.5\cdot2+0.5\cdot4=3$.
- En los que participaron: $0.8\cdot2+0.2\cdot4=2.4$.

**Ponderando.** Cada participante rural pesa $1/0.8=1.25$ y cada urbano, 5:
:::anota
$$\frac{\n{1}{80\cdot1.25}\cdot10+\n{2}{20\cdot5}\cdot20}{\n{3}{200}}=15$$
1 arriba | 80 rurales que cuentan por 100
2 arriba | 20 urbanos que cuentan por 100
3 abajo | toda la muestra
:::
Los no participantes dan 12. La diferencia es 3, igual que antes.

**Emparejar** es hacer lo mismo buscando para cada participante uno o varios parecidos.

## Problemas
### Peso de un no participante
Un joven tenía probabilidad 0.4 de participar y **no** participó. ¿Cuánto pesa al estimar $E[Y(0)]$?
:::respuesta 1.667
Correcto.
:::
:::si 2.5
Ese sería su peso si hubiera participado.
:::
:::pista
$1/(1-e)$.
:::
:::solución
:::anota
$$\frac{1}{\n{1}{1-0.4}}=1.67$$
1 abajo | su probabilidad de no participar
:::
:::
### ATT con dos grupos de edad
En el grupo joven participaron 30 y el efecto es 5. En el mayor, 70 y el efecto es 1. ¿Cuánto vale el ATT?
:::respuesta 2.2
Correcto.
:::
:::si 3 sin-pesos
Ese es el promedio simple de los dos.
:::
:::pista
Pesan según cuántos participaron.
:::
:::solución
:::anota
$$\n{1}{0.3}\cdot5+\n{2}{0.7}\cdot1=2.2$$
1 arriba | 30 jóvenes de 100 participantes
2 abajo | 70 mayores
:::
:::
### Falta de traslape
Ningún hombre mayor de 60 participó, y tu fórmula les asigna $e=0.001$. ¿Qué haces?
:::opciones
- Los saco y aviso que quedan fuera :: Correcto. No hay traslape.
- Los dejo, el peso los corrige :: No hay ningún participante que pesar por ellos.
- Uso una regresión, que sí los cubre :: La regresión extrapolaría esa parte de la recta.
:::
:::pista
¿Qué supuesto falla?
:::
:::solución
La primera. Con $e$ muy cerca de 0 o de 1, unas pocas personas pesan demasiado.
:::
### Revisión del puntaje de propensión
Ya ponderaste. ¿Cómo sabes si el puntaje estuvo bien estimado?
:::opciones
- Comparo los promedios de $X$ entre los dos grupos, con pesos :: Correcto. Es lo que promete (c).
- Miro qué tan bien predice el modelo quién participa :: Un modelo que predice perfecto quiere decir que no hay traslape.
- Miro si el efecto salió significativo :: Eso no dice nada del puntaje.
:::
:::pista
¿Cuál parte del teorema se puede comprobar?
:::
:::solución
La primera.
:::
### Sesgo por lo que no mediste
Los participantes tenían más ganas de trabajar, y eso sube el ingreso. ¿En qué sentido se equivoca el emparejamiento? ¿Ayudaría agregar veinte variables de demografía?
:::pista
Usa los dos signos de la variable omitida.
:::
:::solución
Las ganas están relacionadas con participar y suben el ingreso: el efecto sale de más. Veinte variables ayudan solo si recogen las ganas. El ingreso de los meses previos suele servir más que toda la demografía, porque ya las refleja.
:::

## Cuándo no vale
- **No reemplaza un sorteo.** Dos métodos modernos que coinciden pueden estar igual de sesgados.
- **Emparejar por el puntaje y descartar a muchos** puede dejar a los grupos menos parecidos. King y Nielsen lo muestran. El puntaje sigue sirviendo para ponderar.
- **No uses variables que el programa pudo cambiar.** Son [[malos|malos controles]].
- **Si falla el modelo de los pesos, falla el resultado.** Se puede combinar con un modelo del resultado para tener otra oportunidad: ve [[doble-robustez|doble robustez]].
- **No está claro qué variables poner.** Se decide con un diagrama, no con lo que mejor predice la participación: [[puerta-trasera]].

## En R
```r
library(WeightIt); library(cobalt)
w <- weightit(participa ~ edad + estudios + zona, data = base, estimand = "ATT")
bal.tab(w)                                # primero, el equilibrio

library(survey)
d <- svydesign(ids = ~1, weights = w$weights, data = base)
svyglm(ingreso ~ participa, design = d)

(80 * 1.25 * 10 + 20 * 5 * 20) / 200      # 15
```

## Para el informe
:::anota
"Se ponderó a los no participantes {1:para que se parecieran} a los participantes en edad, estudios, zona e ingreso previo. El resultado supone que {2:no queda otra diferencia relevante} entre ellos."
1 arriba | esto se revisa comparando promedios
2 abajo | esto no se puede probar
:::

## Dónde leerlo
- Un caso peruano: <a href="https://www.mef.gob.pe/contenidos/presu_publ/ppr/eval_indep/informe_construyendo_peru.pdf" target="_blank" rel="noreferrer">Construyendo Perú</a>, que emparejó con la ENAHO y sin línea de base.
- King y Nielsen, <a href="https://www.mit.edu/~rnielsen/psnot.pdf" target="_blank" rel="noreferrer">por qué no emparejar por el puntaje</a>, en inglés.
- @lohr(8.4) usa la misma idea con la propensión a responder.

## Explícalo sin mirar
1. Las dos condiciones, y cuál se puede ver.
1. Por qué el peso es uno entre la probabilidad.
1. Qué comprueba y qué no comprueba el equilibrio.
1. En un programa que conozcas, qué decidió la participación y no está en la base.
