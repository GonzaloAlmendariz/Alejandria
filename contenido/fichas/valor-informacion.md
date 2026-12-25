---
en: value of information
simbolos: ["p", "G", "L", "α", "β", VPI]
alias: [valor de la información, valor de evaluar, valor esperado de la información perfecta, conviene evaluar, value of information, EVPI, EVSI, expected value of perfect information]
preguntas: ["¿Vale la pena gastar en esta evaluación?", "¿Cuánto se debería pagar como máximo por un estudio?", "El cliente ya decidió, ¿para qué evaluar?"]
respuesta: "Es lo que se gana, en promedio, por decidir después de conocer el resultado y no ahora. Si ningún resultado cambiaría la decisión, vale cero."
formula: |
  $$\text{VPI}=\min\{\n{1}{p\,G},\;\n{2}{(1-p)\,L}\}$$
  1 arriba | lo que se pierde por no ampliar
  2 abajo | lo que se pierde por ampliar
  lee | el valor de saber la verdad es el menor de dos números: la probabilidad de que sirva por la ganancia, y la probabilidad de que no sirva por la pérdida.
figura: valor-informacion
apuesta:
  p: "Un ministerio decidirá si amplía un programa. ¿Cuándo vale más evaluarlo?"
  o: [Cuando está casi seguro de que funciona, Cuando las dos decisiones le parecen igual de buenas, Cuando el programa es barato]
  x: "Con casi certeza, el estudio rara vez cambia lo que se hará. En la duda completa, cualquier dato inclina la decisión."
confunde:
  - [poder, "**\"Un estudio con poder de 80 % siempre vale lo que cuesta.\"** Es falso. El poder dice cuántas veces detecta el efecto. Puede tener mucho poder y no cambiar ninguna decisión."]
  - [costo-beneficio, "El costo-beneficio pregunta si conviene el programa. Aquí se pregunta si conviene averiguarlo antes."]
---
## Notación
Un programa piloto puede ampliarse a toda una región. Si sirve, ampliarlo gana. Si no sirve, se pierde lo gastado.
:::anota
$$\n{1}{p}\,\n{2}{G}-(1-p)\,\n{3}{L}$$
1 arriba | probabilidad de que el programa sirva
2 abajo | ganancia neta si se amplía y sirve
3 arriba | pérdida si se amplía y no sirve
:::

- $p$ | **La probabilidad de que el programa sirva,** según lo que se sabe hoy. |
- $G$ | **Lo que se gana al ampliar un programa que sirve,** ya descontado su costo. |
- $L$ | **Lo que se pierde al ampliar uno que no sirve.** |
- $\text{VPI}$ | **El valor de la información perfecta:** lo que valdría saber la verdad antes de decidir. |
- $\alpha$ | **La probabilidad de que el estudio diga que sirve cuando no sirve.** |
- $\beta$ | **La probabilidad de que no lo detecte cuando sí sirve.** El poder es $1-\beta$. |
- $\text{VE}$ | **El valor de un estudio** que puede equivocarse. |

## Definición y supuestos
El valor de una información es una resta:
:::anota
$$\n{1}{\text{ganancia media si decides después}}-\n{2}{\text{ganancia media si decides hoy}}$$
1 arriba | con el resultado a la vista
2 abajo | con lo que ya se sabe
:::

1. Solo hay dos decisiones: ampliar o no ampliar. No ampliar vale 0.
1. El programa sirve o no sirve. No hay puntos medios.
1. Se elige lo que da más ganancia en promedio.
1. Después del estudio se amplía si el resultado es positivo, salvo que convenga ignorarlo.
1. El costo del estudio se resta aparte.

## Teorema
### a. Lo que vale decidir hoy
:::anota
$$H=\max\{\n{1}{p\,G-(1-p)L},\;\n{2}{0}\}$$
1 arriba | ampliar
2 abajo | no ampliar
:::
### b. Valor de la información perfecta
:::anota
$$\text{VPI}=\min\{\n{1}{pG},\,\n{2}{(1-p)L}\}$$
1 arriba | manda si hoy no se ampliaría
2 abajo | manda si hoy se ampliaría
:::
### c. Dónde es mayor
En el punto de duda completa, $p^*=L/(G+L)$. Ahí vale $GL/(G+L)$.
### d. Valor de un estudio con errores
:::anota
$$\text{VE}=\max\{\n{1}{p(1-\beta)G-(1-p)\alpha L},\;\n{2}{H}\}-H$$
1 arriba | ampliar solo si el estudio sale positivo
2 abajo | hacer lo mismo que hoy, diga lo que diga
:::
Nunca es negativo ni pasa de $\text{VPI}$.

## Demostración
**El plan.** Se calcula la ganancia media de cada manera de decidir y se restan. Quien sabe la verdad amplía solo cuando sirve. Quien tiene un estudio amplía cuando sale positivo, y a veces se equivoca.

### 1. Decidir hoy
Al ampliar se gana $G$ con probabilidad $p$ y se pierde $L$ con probabilidad $1-p$. Se compara con 0 y se elige lo mayor. **Queda probado (a).**
:::cuenta Un piloto dudoso
Con $p=0.5$, $G=10$ y $L=6$ millones de soles: $0.5\cdot10-0.5\cdot6=2$. Hoy se ampliaría.
:::
### 2. Decidir sabiendo la verdad
Se amplía solo si sirve. La ganancia media es $pG$, porque en el otro caso no se pierde nada:
:::anota
$$\text{VPI}=\n{1}{pG}-\max\{\n{2}{pG-(1-p)L},\,0\}$$
1 arriba | nunca se amplía por error
2 abajo | lo que se haría hoy
:::
Restar el mayor de dos números es quedarse con la menor de las dos restas:
$$\text{VPI}=\min\{pG-pG+(1-p)L,\;pG-0\}=\min\{(1-p)L,\;pG\}$$
**Queda probado (b).**
:::cuenta El mismo piloto
$\min\{0.5\cdot6,\;0.5\cdot10\}=\min\{3,5\}=3$ millones. Ninguna evaluación vale más que eso.
:::
### 3. El punto de mayor duda
$pG$ sube con $p$ y $(1-p)L$ baja. El menor de los dos llega a su punto más alto donde se cruzan:
:::anota
$$\n{1}{p^*G=(1-p^*)L}\;\Rightarrow\;p^*=\n{2}{\frac{L}{G+L}}$$
1 arriba | ampliar y no ampliar dan lo mismo
2 abajo | más bajo cuanto mayor es la ganancia
:::
Al reemplazar, $p^*G=GL/(G+L)$. **Queda probado (c).**
:::cuenta El mismo piloto
$p^*=6/16=0.375$. Ahí el valor es $60/16=3.75$ millones.
:::
### 4. Un estudio con errores
Si se amplía solo con resultado positivo, se gana $G$ cuando el programa sirve y el estudio lo detecta. Se pierde $L$ cuando no sirve y el estudio dice que sí:
:::anota
$$E=p\,\n{1}{(1-\beta)}\,G-(1-p)\,\n{2}{\alpha}\,L$$
1 arriba | el poder del estudio
2 abajo | la falsa alarma
:::
También se puede ignorar el estudio y quedarse con $H$. Se elige lo mayor, y por eso la resta con $H$ nunca es negativa. Como $E$ no pasa de $pG$, que es lo que gana quien sabe la verdad, $\text{VE}$ no pasa de $\text{VPI}$. **Queda probado (d).**
:::cuenta Poder de 80 % y falsa alarma de 5 %
$E=0.5\cdot0.8\cdot10-0.5\cdot0.05\cdot6=4-0.15=3.85$. Decidir hoy valía 2, así que $\text{VE}=3.85-2=1.85$ millones.
:::

## Un ejemplo resuelto
Montos en millones de soles, inventados. $G=10$, $L=6$, poder de 80 % y falsa alarma de 5 %. El estudio cuesta 0.4.

| Probabilidad de que sirva | Hoy conviene | Saber la verdad vale | El estudio vale |
|:--|:--|--:|--:|
| 0.1 | No ampliar | 1 | 0.53 |
| 0.5 | Ampliar | 3 | 1.85 |
| 0.9 | Ampliar | 0.6 | 0 |

Con $p=0.5$ el estudio vale más de cuatro veces lo que cuesta. Con $p=0.9$ no vale nada, aunque sea el mismo estudio: si saliera negativo, sería más probable que el estudio se hubiera equivocado y no que el programa fallara.

## Problemas
### Valor máximo de un estudio
Un programa sirve con probabilidad de 0.7. Si se amplía y sirve, gana 20 millones; si no sirve, pierde 10. ¿Cuántos millones vale, como máximo, evaluarlo?
:::respuesta 3
Correcto. Hoy se ampliaría, y lo único que se evita es la pérdida.
:::
:::si 14
Esa es la ganancia media de quien sabe la verdad. Falta restar lo que ya se gana al decidir hoy.
:::
:::si 11
Eso vale ampliar hoy. Se pide cuánto se agrega al saber la verdad.
:::
:::si 7
Multiplicaste la pérdida por la probabilidad de que sirva. La pérdida ocurre cuando no sirve.
:::
:::pista
El menor entre $0.7\cdot20$ y $0.3\cdot10$.
:::
:::solución
$\min\{14,3\}=3$ millones.
:::
### El punto de mayor duda
Ampliar un programa que sirve gana 9 millones. Ampliar uno que no sirve pierde 3. ¿Con qué probabilidad de que sirva da lo mismo ampliar o no?
:::respuesta 0.25
Correcto. Basta una posibilidad de cuatro para que convenga ampliar.
:::
:::si 0.75
Intercambiaste la ganancia y la pérdida.
:::
:::si 0.3333
Dividiste la pérdida entre la ganancia. Se divide entre la suma de las dos.
:::
:::pista
$p\cdot9=(1-p)\cdot3$.
:::
:::solución
$3/(9+3)=0.25$.
:::
### Un estudio con poco poder
$p=0.5$, $G=8$ y $L=8$ millones. Un estudio tiene poder de 60 % y falsa alarma de 10 %. ¿Cuántos millones vale?
:::respuesta 2
Correcto. Hoy las dos decisiones valen cero, y el estudio inclina la balanza.
:::
:::si 4
Eso vale saber la verdad. Este estudio se equivoca.
:::
:::si 2.4
Falta restar lo que se pierde por las falsas alarmas.
:::
:::pista
$0.5\cdot0.6\cdot8-0.5\cdot0.1\cdot8$, menos lo que vale decidir hoy.
:::
:::solución
$2.4-0.4=2$. Decidir hoy vale $0.5\cdot8-0.5\cdot8=0$. Entonces el estudio vale 2 millones.
:::
### Una decisión ya tomada
Un cliente pide evaluar un programa que por ley se mantendrá, con el mismo presupuesto y el mismo diseño, sea cual sea el resultado. ¿Qué le propones?
:::opciones
- Cambiar la pregunta hacia algo que sí pueda decidir, como a quién atender primero :: Correcto. La información vale cuando puede cambiar algo.
- La misma evaluación con una muestra más grande :: Más precisión no cambia una decisión que ya está tomada.
- Rechazar cualquier estudio :: Puede haber otras decisiones abiertas, o una obligación de rendir cuentas.
:::
:::pista
¿Qué haría distinto el cliente con cada resultado?
:::
:::solución
La primera. Si no aparece ninguna decisión abierta, el estudio puede servir para rendir cuentas o para que otros aprendan, y conviene decirlo así.
:::
### La pregunta antes de cotizar
Explica cómo averiguarías, en una reunión de treinta minutos, si una evaluación vale lo que cuesta.
:::pista
Hacen falta tres datos: qué se decidirá, qué se hará con cada resultado y cuánto hay en juego.
:::
:::solución
Primero, qué decisión se tomará y en qué fecha. Después, qué harían si el resultado fuera bueno y qué harían si fuera malo. Si responden lo mismo, el estudio no cambia nada. Al final, cuánto dinero depende de esa decisión y qué tan seguros están hoy. Con eso se arma una tabla como la del ejemplo, con números aproximados.
:::

## Cuándo no vale
- **La probabilidad inicial es un juicio.** Se prueba con varios valores y se informa si la conclusión cambia. Una fuente posible son los resultados de programas parecidos.
- **El resultado tiene que llegar a tiempo.** Un estudio que termina después de la decisión vale cero para ella.
- **No mide todo.** Rendir cuentas y aprender para otros programas también tienen valor, y no están en esta cuenta.
- **No es un sí o un no.** Los efectos tienen tamaños. La versión completa suma sobre todos los tamaños posibles, y se hace con simulación.

## En R
```r
valor <- function(p, G, L, poder = 0.8, alfa = 0.05) {
  hoy <- max(p * G - (1 - p) * L, 0)
  c(hoy = hoy, verdad = min(p * G, (1 - p) * L),
    estudio = max(p * poder * G - (1 - p) * alfa * L, hoy) - hoy)
}
round(sapply(c(0.1, 0.5, 0.9), valor, G = 10, L = 6), 2)
```

## Para el informe
:::anota
"De esta decisión dependen {1:entre 6 y 10 millones de soles}. Con una probabilidad de éxito de 50 %, el estudio evitaría pérdidas por {2:1.85 millones en promedio} y cuesta 0.4. Si la probabilidad fuera de 90 %, {3:no convendría hacerlo}."
1 arriba | lo que está en juego
2 abajo | más que su costo
3 arriba | se dice cuándo cambia
:::

## Dónde leerlo
- DFID, 2016, <a href="https://assets.publishing.service.gov.uk/media/57a312d8e5274a31e0001b5a/Value_of_Evaluation_Discussion_Paper_-__Final_Version_for_Publication_03082016_clean.pdf" target="_blank" rel="noreferrer">Value of evaluation</a>, documento de discusión del gobierno británico, en inglés. Propone ocho criterios para decidir qué evaluar y advierte que la cuenta completa es demasiado compleja para usarla siempre.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7612319/" target="_blank" rel="noreferrer">Guía de métodos de valor de la información</a>, en inglés. Define el valor de la información perfecta, el de un solo dato y el de un estudio.

## Explícalo sin mirar
1. Por qué un estudio que no cambia ninguna decisión vale cero.
1. Por qué el valor es mayor en la duda completa.
1. Por qué un buen estudio puede valer cero cuando casi se sabe la respuesta.
1. Qué tres cosas se le preguntan al cliente antes de cotizar.
