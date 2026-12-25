---
en: optimal allocation between treatment and control
simbolos: []
alias: [asignación desigual, unequal allocation, optimal allocation ratio, más controles que tratados, proporción entre tratados y controles, controles por caso]
preguntas: ["El programa es caro. ¿Conviene tener más gente en el grupo de comparación?", "¿Cuántos controles por cada participante?"]
respuesta: "Si una persona del programa cuesta más, conviene tener más controles: tantas veces más como la raíz de la razón de costos."
formula: |
  $$\frac{n_0}{n_1}=\sqrt{\frac{\n{1}{400}}{\n{2}{100}}}=\n{3}{2}$$
  1 arriba | costo por participante
  2 abajo | costo por control
  3 abajo | controles por participante
  lee | la razón entre controles y participantes es la raíz de cuatrocientos entre cien, que es dos.
figura: reparto-grupos
calculadora: reparto-grupos
apuesta:
  p: "Incluir a alguien en el programa cuesta nueve veces más que en el grupo de comparación. ¿Cuántos controles por participante dan el menor error, con el mismo presupuesto?"
  o: ["3", "9", "1"]
  x: "Con 9 se ahorra más, y el grupo del programa queda tan chico que él solo fija el error."
confunde:
  - [reparto, "Allí se reparte la muestra entre estratos para un promedio de todos. Aquí se comparan dos grupos."]
  - [lagrange, "Es el mismo problema resuelto con derivadas y para cualquier número de grupos."]
---
## Notación
Un programa cuesta 300 soles por persona, y la entrevista, 100. Son datos inventados.
- $c_1,\,c_0$ | **El costo de una persona** en el programa y en el grupo de comparación. | $400$ y $100$
- $n_1,\,n_0$ | **Cuántas personas** hay en cada grupo. |
- $B$ | **El presupuesto.** | $100\,000$
- $k$ | **Controles por participante:** $n_0/n_1$. |

### Símbolos de fichas anteriores
- $\sigma_1,\,\sigma_0$ | **La desviación del resultado** en cada grupo. |
- $V$ | **La varianza de la diferencia** entre los dos promedios. |

## Definición y supuestos
$$V=\frac{\sigma_1^2}{n_1}+\frac{\sigma_0^2}{n_0}\qquad c_1n_1+c_0n_0=B$$
1. Las personas se asignan por sorteo.
1. Cada persona cuesta lo mismo dentro de su grupo. Los costos fijos ya se restaron de $B$.

## Teorema
### a. Mejor reparto
:::anota
$$\frac{n_0}{n_1}=\n{1}{\frac{\sigma_0}{\sigma_1}}\cdot\n{2}{\sqrt{\frac{c_1}{c_0}}}$$
1 abajo | más gente donde varía más
2 abajo | más gente donde cuesta menos
:::
### b. Menor varianza posible
$V_{\min}=\dfrac{(\sigma_1\sqrt{c_1}+\sigma_0\sqrt{c_0})^2}{B}$.
### c. Lo que cuesta un reparto desigual
Si todos cuestan y varían igual, un reparto de $k$ a 1 multiplica la varianza por
:::anota
$$\frac{(1+k)^2}{\n{1}{4k}}$$
1 abajo | vale 1 solo si $k=1$
:::

## Demostración
**El plan.** Se multiplican la varianza y el presupuesto. Queda una suma de dos términos que se mueven en sentido contrario, y se busca dónde es menor.

### 1. Multiplicar
$$V\cdot B=\Bigl(\frac{\sigma_1^2}{n_1}+\frac{\sigma_0^2}{n_0}\Bigr)(c_1n_1+c_0n_0)$$
Con $k=n_0/n_1$:
:::anota
$$V\cdot B=\n{1}{\sigma_1^2c_1+\sigma_0^2c_0}+\n{2}{\sigma_1^2c_0k+\frac{\sigma_0^2c_1}k}$$
1 abajo | no cambia con el reparto
2 abajo | uno sube con $k$ y el otro baja
:::
### 2. El punto más bajo
Dos números positivos $u$ y $v$ cumplen $u+v\ge2\sqrt{uv}$, porque $(\sqrt u-\sqrt v)^2\ge0$. Son iguales solo si $u=v$. Aquí $uv=\sigma_1^2\sigma_0^2c_1c_0$, que no depende de $k$. El mínimo está donde los dos términos son iguales:
$$\sigma_1^2c_0k=\frac{\sigma_0^2c_1}k\;\Rightarrow\;k^2=\frac{\sigma_0^2c_1}{\sigma_1^2c_0}$$
**Queda probado (a).** Ahí la suma vale $2\sigma_1\sigma_0\sqrt{c_1c_0}$, y todo junto es un cuadrado:
$$V_{\min}B=(\sigma_1\sqrt{c_1}+\sigma_0\sqrt{c_0})^2$$
**Queda probado (b).**
:::usa minimo
Es el mismo mínimo que se encuentra al igualar la derivada a cero.
:::
:::cuenta El programa
$k=\sqrt{400/100}=2$. Con $\sigma=1$: $(20+10)^2/100\,000=0.009$.
:::
### 3. Con costos iguales
Con todo igual, $V=\sigma^2\bigl(\frac1{n_1}+\frac1{n_0}\bigr)$. Si $n_1=\frac n{1+k}$ y $n_0=\frac{kn}{1+k}$:
$$V=\frac{\sigma^2}n\cdot\frac{(1+k)^2}k$$
Con $k=1$ vale $4\sigma^2/n$. Se divide. **Queda probado (c).**
:::cuenta Dos a uno
$9/8=1.125$: 12.5 % más de varianza.
:::

## Un ejemplo resuelto
Con 100 000 soles:

| Reparto | En el programa | Controles | Varianza |
|:--|--:|--:|--:|
| Mitad y mitad | 200 | 200 | 0.0100 |
| Dos controles por uno | 167 | 333 | 0.0090 |
| Cuatro controles por uno | 125 | 500 | 0.0100 |

:::anota
$$\frac1{\n{1}{167}}+\frac1{\n{2}{333}}=0.0090$$
1 abajo | menos gente donde cuesta 400
2 abajo | más donde cuesta 100
:::

**Se gana 10 % sin gastar más.** Y la zona de abajo es plana: entre uno y cuatro controles se pierde poco. Si repartir por mitades simplifica el campo, no es un error.

**Si el programa tiene 100 cupos y no puede crecer,** agregar controles es la única manera de ganar precisión. Después de cuatro por participante ya casi no ayuda.

## Problemas
### Costos de 225 y 25
Un participante cuesta 225 soles y un control, 25. Varían igual. ¿Cuántos controles por participante?
:::respuesta 3 0
Correcto.
:::
:::si 9
Esa es la razón de costos. Falta la raíz.
:::
:::pista
$\sqrt{225/25}$.
:::
:::solución
$\sqrt9=3$.
:::
### Cuatro a uno sin motivo
Todos cuestan igual y se repartió 4 a 1. ¿Cuántas veces más gente hace falta para la misma precisión que con mitades?
:::respuesta 1.5625 0.01
Correcto.
:::
:::si 1.25
Esa es la razón entre los errores estándar.
:::
:::pista
$(1+4)^2/16$.
:::
:::solución
$25/16=1.5625$: 56 % más de personas.
:::
### Un programa que separa a la gente
Un crédito hace crecer algunos negocios y quebrar a otros. Las ganancias varían el doble en el grupo del programa. Los costos son iguales. ¿Cómo se reparte?
:::opciones
- Dos en el programa por cada control :: Correcto. Hace falta más gente donde el resultado varía más.
- Dos controles por cada participante :: Pone más gente donde hay menos duda.
- Mitad y mitad, siempre :: Es lo mejor si varían igual, y una buena opción si no se sabe.
:::
:::pista
Mira $\sigma_0/\sigma_1$.
:::
:::solución
$n_0/n_1=1/2$. Si no hay evidencia previa de que varíen distinto, se usan mitades: equivocarse de lado cuesta más.
:::
### Tope con cupos fijos
Hay $n_1$ participantes y no puede haber más. Todos varían igual. Demuestra que, con infinitos controles, la varianza baja como mucho a la mitad de la que hay con $n_1$ controles.
:::pista
¿Qué le pasa a $\sigma^2/n_0$?
:::
:::solución
Con $n_0=n_1$ la varianza es $2\sigma^2/n_1$. Al crecer $n_0$, $\sigma^2/n_0$ se acerca a cero y queda $\sigma^2/n_1$, que es la mitad. Con cuatro controles por participante ya es $1.25\,\sigma^2/n_1$.
:::

## Cuándo no vale
- **En estudios por conglomerados** se reparten pueblos, no personas. El costo es el de abrir un pueblo.
- **Si dejar fuera a más gente trae problemas** con la comunidad, la precisión no es lo único.
- **Sin sorteo,** más controles no arreglan que sean distintos.
- **Con un resultado de sí o no** poco común, varía más el grupo donde ocurre más seguido.

## En R
```r
costo <- c(400, 100); B <- 100000
n1 <- B / (costo[1] + costo[2] * 1:4)
round(cbind(controles = 1:4, n1, n0 = n1 * 1:4, V = 1 / n1 + 1 / (n1 * 1:4)), 4)
sum(sqrt(costo))^2 / B                  # 0.009, el minimo
round((1 + 1:4)^2 / (4 * 1:4), 3)       # 1.000 1.125 1.333 1.562
```

## Para el informe
"Se asignaron dos hogares de comparación por cada hogar del programa, porque incluir a un participante cuesta cuatro veces más. Con el mismo presupuesto, la varianza baja 10 %."

## Dónde leerlo
El blog de evaluación del Banco Mundial discute <a href="https://blogs.worldbank.org/en/impactevaluations/when-should-you-assign-more-units-study-arm" target="_blank" rel="noreferrer">cuándo asignar más personas a un grupo</a>, sobre todo si el programa cambia la variación. En inglés.

## Explícalo sin mirar
1. Por qué no conviene llevar al extremo el grupo barato.
1. Cuánto se pierde con un reparto de dos a uno.
1. Qué hacer si los cupos del programa son fijos.
:::modelo Por qué no conviene llevar al extremo el grupo barato.
El error de la diferencia suma el de los dos grupos. Si casi todos son controles, su promedio queda muy preciso y el del programa, con poca gente, muy impreciso. Ese manda. La raíz de los costos equilibra el ahorro con esa pérdida.
- El error suma los dos grupos.
- El grupo chico domina.
- La razón óptima es la raíz, no la razón de costos.
falta | Decir que el mejor reparto siempre es mitad y mitad.
:::
