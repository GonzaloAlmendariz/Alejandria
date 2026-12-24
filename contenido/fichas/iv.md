---
en: instrumental variables, two-stage least squares, exclusion restriction
simbolos: [Z, IV, 2SLS]
alias: [variables instrumentales, instrumento, instrumental variables, mc2e, mínimos cuadrados en dos etapas, two stage least squares, 2sls, exclusión, restricción de exclusión, relevancia, estimador de wald, endogeneidad, primera etapa, forma reducida]
preguntas: ["¿Qué es una variable instrumental?", "¿Cómo sé si un instrumento es válido?"]
respuesta: "Un instrumento cambia la participación y solo influye en el resultado por esa vía. El efecto es el cambio en el resultado dividido entre el cambio en la participación."
formula: |
  $$\hat\beta_{IV}=\frac{\n{1}{\operatorname{Cov}(Z,Y)}}{\n{2}{\operatorname{Cov}(Z,D)}}$$
  1 arriba | cuánto cambió el resultado
  2 abajo | cuánto subió la participación
  lee | lo que el instrumento cambió el resultado, entre lo que cambió la participación.
figura: iv
calculadora: iv
apuesta:
  p: "Se sortean vales para una capacitación. El sorteo es perfecto. ¿Basta eso para usar el vale como instrumento?"
  o: ["No, el vale tampoco debe actuar por otra vía", "Sí, el sorteo garantiza todo", "Sí, si la muestra es grande"]
  x: "Si el vale también trae un bono de pasaje, el ingreso cambia por otra vía. El sorteo no evita eso."
confunde:
  - [omitida, "**\"El mejor instrumento es el que más se relaciona con el resultado.\"** Es falso. Debe cambiar la participación, y llegar al resultado solo por esa vía. Un control corrige por una variable que mediste. Un instrumento sirve aunque no sepas qué falta."]
  - [ofrecido, "El mismo cálculo con dos grupos. Aquí el instrumento puede ser cualquier variable, y casi nunca la sorteaste tú."]
---
## Notación
:::anota
$$\n{1}{\operatorname{Cov}}(\n{2}{Z},\n{3}{Y})$$
1 arriba | cuánto varían juntas dos cosas
2 abajo | el instrumento
3 arriba | el resultado
:::

- $D$ | **La participación,** o la causa que te interesa. |
- $Z$ | **El instrumento.** | ganar un vale
- $u$ | **Todo lo demás que cambia $Y$,** medido o no. |
- $\pi$ | **Primera etapa.** Cuánto cambia $D$ con $Z$. | $0.6-0.2=0.4$
- $\rho$ | **Forma reducida.** Cuánto cambia $Y$ con $Z$. | $60$ soles
- $\beta$ | **El efecto de $D$.** | $60/0.4=150$
- $\gamma$ | **Lo que $Z$ cambia en $Y$ por otra vía.** Se lee "gamma". | $10$ soles
- $q$ | **La proporción con $Z=1$.** |
- $\alpha$ | **El promedio de $Y$** cuando $D$ y $u$ valen cero. |

### Símbolos de fichas anteriores
- $Y$ | **El resultado** que quieres explicar. |

En muestreo estas letras tienen otro uso: $Z$ es salir en la muestra, $\pi$ la probabilidad de inclusión y $\rho$ la correlación intraclase.

## Definición y supuestos
:::anota
$$Y=\n{1}{\alpha}+\n{2}{\beta}\,\n{3}{D}+\n{4}{u}$$
1 arriba | el punto de partida
2 abajo | lo que buscas
3 arriba | si participó
4 abajo | todo lo demás, medido o no
:::
Si $D$ y $u$ están relacionadas, la regresión común se equivoca. $Z$ sirve de instrumento si:
1. **Relevancia:** $\operatorname{Cov}(Z,D)\ne0$, es decir, $Z$ cambia la participación. Se ve en los datos.
1. **Ninguna otra vía:** $\operatorname{Cov}(Z,u)=0$. Reúne dos cosas: que $Z$ se repartió como al azar, y que solo actúa a través de $D$ (la **exclusión**). **No se puede probar con los datos.**

Si el efecto cambia de persona a persona hace falta, además, que $Z$ no cambie la participación de nadie en sentido contrario.

## Teorema
### a. Cociente de covarianzas
$$\beta=\frac{\operatorname{Cov}(Z,Y)}{\operatorname{Cov}(Z,D)}$$
### b. Instrumento de sí o no
:::anota
$$\beta=\frac{\n{1}{E[Y\mid 1]-E[Y\mid 0]}}{\n{2}{E[D\mid 1]-E[D\mid 0]}}=\frac\rho\pi$$
1 arriba | el resultado, con instrumento y sin él
2 abajo | la participación, con instrumento y sin él
:::
El 1 y el 0 son los valores de $Z$. Si los efectos varían, ese número es el promedio en los **cumplidores**.
### c. Sesgo con otra vía
Si $Z$ cambia $Y$ directamente en $\gamma$, el cociente da:
:::anota
$$\n{1}{\beta}+\frac{\n{2}{\gamma}}{\n{3}{\pi}}$$
1 abajo | el efecto
2 arriba | lo que llega por la otra vía
3 abajo | si la primera etapa es chica, el error crece
:::

## Demostración
**El plan.** La participación se relaciona con cosas que no mediste, y por eso la regresión común tiene sesgo. El instrumento no se relaciona con ellas. Si las covarianzas se toman con $Z$, esa parte vale cero y se despeja $\beta$. (b) es el caso de dos grupos, y (c) repite la cuenta cuando $Z$ también actúa por otra vía.

### 1. Covarianzas con $Z$
:::anota
$$\operatorname{Cov}(Z,Y)=\n{1}{\beta}\operatorname{Cov}(Z,D)+\n{2}{\operatorname{Cov}(Z,u)}$$
1 arriba | es un número fijo: sale
2 abajo | cero por (2): no hay otra vía
:::
Divide, que por (1) se puede. **Queda probado (a).**
:::usa covarianza ficha
La covarianza reparte sumas, y con una constante es cero.
:::
:::cuenta Los vales
Si la mitad ganó el vale, $\operatorname{Cov}(Z,Y)=\tfrac14\cdot60=15$ y $\operatorname{Cov}(Z,D)=\tfrac14\cdot0.4=0.1$. El cociente es $150$.
:::
:::nota Comparación con la regresión común
Con $D$ en lugar de $Z$ sale $\beta+\tfrac{\operatorname{Cov}(D,u)}{V(D)}$. El último término es el sesgo que el instrumento evita.
:::
### 2. Caso de dos grupos
Si $Z$ vale 0 o 1 y $q=P(Z=1)$,
:::anota
$$\operatorname{Cov}(Z,Y)=\n{1}{q(1-q)}\bigl(\n{2}{E[Y\mid1]-E[Y\mid0]}\bigr)$$
1 arriba | con $D$ sale igual: al dividir se cancela
2 abajo | la diferencia entre los dos grupos
:::
**Queda probado (b).** La lectura por cumplidores está demostrada en la ficha [[ofrecido|efecto de ofrecer y de recibir]].
:::usa ofrecido c
Quienes participan siempre o nunca no aportan a ninguna de las dos diferencias.
:::
:::cuenta Los vales
$\dfrac{1060-1000}{0.60-0.20}=\dfrac{60}{0.4}=150$.
:::
### 3. Efecto de otra vía
Ahora $Y=\alpha+\beta D+\gamma Z+u$. Repite el paso 1:
:::anota
$$\operatorname{Cov}(Z,Y)=\beta\operatorname{Cov}(Z,D)+\n{1}{\gamma\,V(Z)}$$
1 arriba | lo que llega por la otra vía
:::
Al dividir, $\gamma\,\tfrac{V(Z)}{\operatorname{Cov}(Z,D)}=\tfrac\gamma\pi$, porque $\pi$ es la pendiente de $D$ sobre $Z$. **Queda probado (c).**
:::cuenta Con un bono de pasaje
El vale trae 10 soles por otra vía: el error no es 10, es $10/0.4=25$.
:::
:::nota Efecto de un instrumento débil
Con $\pi=0.02$, esos 10 soles serían 500.
:::

## Un ejemplo resuelto
Se sortean 500 vales entre 1000 jóvenes.

| | Ganó vale | No ganó |
|---|---|---|
| Se capacitó | 60 % | 20 % |
| Ingreso | 1060 | 1000 |

:::anota
$$\frac{\n{1}{1060-1000}}{\n{2}{0.60-0.20}}=\n{3}{150}$$
1 arriba | forma reducida: ganar un vale trae 60 soles
2 abajo | primera etapa: 0.40 fueron gracias al vale
3 arriba | el efecto de capacitarse, en ellos
:::

**La comparación simple,** capacitados contra no capacitados, daba 220. Se anotan más los que ya buscaban trabajo con ganas.

**Validez del instrumento.** Que hubo sorteo se puede verificar. Que el vale no influyó por otra vía solo se puede argumentar. Conviene listar lo que traía, como pasaje, certificado o contactos.

**En dos etapas.** Es lo mismo: predice $D$ con $Z$, y usa esa predicción en la regresión de $Y$. Con controles se hace así, con un programa que calcula bien el error.

## Problemas
### Cociente con la distancia
Quienes viven cerca de un centro se capacitan 30 puntos más que quienes viven lejos, y ganan 45 soles más. ¿Cuál es el cociente?
:::respuesta 150
Correcto. Otra cosa es si la distancia es un buen instrumento.
:::
:::si 13.5
Multiplicaste. Se divide.
:::
:::pista
Los 45 soles los produjo solo la parte que se capacitó por vivir cerca.
:::
:::pista
$45/0.30$.
:::
:::solución
$150$. Pero cerca del centro también hay más empleo: la distancia influye por otra vía.
:::
### Sesgo por otra vía
$\pi=0.25$ y el instrumento, por otra vía, sube $Y$ en 5. ¿Cuánto se aleja el cociente del efecto real?
:::respuesta 20
Correcto.
:::
:::si 5
El desvío también se divide entre la primera etapa.
:::
:::si 1.25
Se divide, no se multiplica.
:::
:::pista
$\gamma/\pi$.
:::
:::solución
:::anota
$$\frac{\n{1}{5}}{\n{2}{0.25}}=20$$
1 arriba | lo que llega por la otra vía
2 abajo | la primera etapa
:::
:::
### Error estándar del cociente
La forma reducida es 60 con error de 20, y $\pi=0.4$ se conoce muy bien. ¿Cuál es, más o menos, el error estándar del cociente?
:::respuesta 50
Correcto. El efecto es 150 con error de 50: el mismo cociente de 3 que tenía la forma reducida.
:::
:::si 8
Se divide entre 0.4.
:::
:::pista
Dividir un estimador entre una constante divide su error.
:::
:::solución
$20/0.4=50$.
:::
### Instrumento para el servicio militar
Quieres el efecto de hacer servicio militar sobre el delito. ¿Qué instrumento es mejor?
:::opciones
- Un sorteo que decide a quién llaman :: Correcto. Es el que se usó en Argentina. Queda por discutir si ser llamado cambia algo más.
- Tener un padre militar :: Cambia la crianza, el barrio y el ingreso. Influye por muchas vías.
- Haber querido hacer el servicio :: Es justo lo que no se puede comparar.
:::
:::pista
¿Cuál no eligió nadie?
:::
:::solución
La primera.
:::
### Revisión de la exclusión
La exclusión no se prueba. ¿Qué podrías mirar en los datos que la ponga en duda?
:::pista
Busca un grupo cuya participación el instrumento no pudo cambiar.
:::
:::solución
Tres cosas. Si $Z$ se relaciona con características previas, no se repartió al azar. Si $Z$ cambia $Y$ en un grupo donde $D$ era imposible, hay otra vía. Y si con dos instrumentos distintos salen efectos muy distintos, o alguno falla o hablan de cumplidores distintos.
:::

## Cuándo no vale
- **Habla de los cumplidores,** no de todos. Otro instrumento puede dar otro número, y los dos estar bien.
- **Con una primera etapa chica** el cociente es muy impreciso. Mira [[debil|instrumento débil]].
- **"No significativo en la primera etapa"** quiere decir que no hay instrumento.

## En R
```r
library(estimatr)
# las mismas personas en todas las regresiones
base <- na.omit(base[c("ingreso", "capacitado", "vale")])
iv_robust(ingreso ~ capacitado | vale, data = base)

m1 <- lm(capacitado ~ vale, base)          # primera etapa
m2 <- lm(ingreso ~ vale, base)             # forma reducida
coef(m2)["vale"] / coef(m1)["vale"]        # el mismo número

(1060 - 1000) / (0.60 - 0.20)              # 150
```

## Para el informe
:::anota
"El vale, {1:asignado por sorteo}, elevó la capacitación en 40 puntos y el ingreso en 60 soles. Entre quienes se capacitaron gracias al vale, el efecto es de 150 soles. Se supone que {2:el vale no influyó por otra vía}."
1 arriba | esto se verifica
2 abajo | esto solo se puede argumentar
:::

## Dónde leerlo
- J-PAL resume el <a href="https://www.povertyactionlab.org/print/pdf/node/1593?lang=en" target="_blank" rel="noreferrer">servicio militar y el delito en Argentina</a>, en inglés.
- Cunningham, en <a href="https://mixtape.scunning.com/" target="_blank" rel="noreferrer">The Mixtape</a>, dedica un capítulo a los instrumentos.

## Explícalo sin mirar
1. Las dos condiciones, y cuál no se puede probar.
1. Por qué se divide.
1. Qué le hace una segunda vía al resultado.
1. Un instrumento posible para algo que hayas estudiado, y las vías por las que influye.
