---
en: customer retention, churn, customer lifetime
simbolos: ["r", "S(t)", "θ"]
alias: [retención de clientes, tasa de retención, abandono de clientes, churn, fuga de clientes, duración de un cliente, clientes por año de entrada, customer lifetime]
preguntas: ["¿Por qué los clientes antiguos se van menos?", "¿Cuántos clientes quedarán en un año?", "¿Cuánto dura un cliente en promedio?"]
respuesta: "Es la parte de los clientes de un mes que sigue al mes siguiente. Casi siempre sube con el tiempo, aunque nadie cambie, porque los menos fieles se van primero."
formula: |
  $$\n{1}{r_t}=\frac{\n{2}{S(t)}}{\n{3}{S(t-1)}}$$
  1 abajo | retención del mes
  2 arriba | parte de los que empezaron y siguen
  3 abajo | lo mismo, un mes antes
  lee | de los que quedaban el mes pasado, qué parte queda ahora.
figura: retencion-clientes
apuesta:
  p: "De 1000 clientes, el primer mes queda el 60 %. ¿Cuántos esperas al tercer mes?"
  o: ["Más de 216", "216", "Menos de 216"]
  x: "Con 60 % cada mes quedarían 216. Pero los que se van primero son los menos fieles, y los que quedan se van menos."
confunde:
  - [supervivencia, "**\"El segundo año se van menos, así que el servicio mejoró.\"** Es falso como prueba. Pasa igual si nadie cambia. En la otra ficha se dibuja la misma curva con clientes que se siguen durante tiempos distintos."]
---
## Notación
Cuatro casas están suscritas a una caja de verduras. Cada mes, la primera sigue con probabilidad 0.2, y las otras, con 0.4, 0.6 y 0.8.

- $\theta_i$ | **Probabilidad de que el cliente $i$ siga un mes más.** Se lee "teta". | $0.2,\;0.4,\;0.6,\;0.8$
- $S(t)$ | **Parte que sigue después de $t$ meses.** Al empezar es 1. | $S(1)=0.5$ y $S(2)=0.3$
- $r_t$ | **Retención del mes $t$.** | $r_1=0.5$ y $r_2=0.6$
- $V_t$ | **Varianza de $\theta$ entre los que llegaron hasta el mes $t$,** dividida entre cuántos son. | $V_1=0.05$
- $D$ | **Meses que dura un cliente en promedio,** contando el primero. | $2.6$

### Símbolos de fichas anteriores
- $n$ | **Clientes que empezaron.** | $4$
- $\sum$ | **Suma sobre los clientes.** |

## Definición y supuestos
La parte que sigue es el promedio de las probabilidades de cada cliente:
:::anota
$$S(t)=\frac1n\sum_i\n{1}{\theta_i^t}$$
1 abajo | tiene que quedarse $t$ veces seguidas
:::
Se supone que:
1. Todos empezaron a la vez.
1. Cada cliente tiene su propia probabilidad, y **no cambia nunca**.
1. Que siga este mes no depende de los anteriores.
1. Ninguna probabilidad llega a 1.

## Teorema
### a. La retención sube sola
:::anota
$$r_{t+1}-r_t=\frac{\n{1}{V_t}}{\n{2}{r_t}}\ge0$$
1 arriba | cuánto difieren entre sí los que quedan
2 abajo | la retención del mes
:::
Solo se queda igual si todos los que quedan son iguales.
### b. La duración promedio
:::anota
$$D=\frac1n\sum_i\frac1{1-\theta_i}\;\ge\;\n{1}{\frac1{1-r_1}}$$
1 abajo | lo que se calcula con la retención del primer mes
:::

## Demostración
**El plan.** Los clientes que llegan al mes $t$ no son una muestra pareja: los fieles pesan más. Se calcula el promedio y la varianza de $\theta$ con esos pesos, y la resta de (a) aparece sola. Para (b) se compara cada cliente con el cliente promedio.

### 1. Quiénes llegan al mes $t$
El cliente $i$ llega con probabilidad $\theta_i^{t-1}$. Ese es su peso. El promedio de $\theta$ entre los que llegan es la retención:
:::anota
$$\frac{\sum_i\n{1}{\theta_i^{t-1}}\,\theta_i}{\sum_i\theta_i^{t-1}}=\frac{\n{2}{S(t)}}{S(t-1)}=r_t$$
1 arriba | el peso: qué tan probable es que llegue
2 arriba | se divide arriba y abajo entre $n$
:::
:::usa promedio-grupo ficha
Un promedio con pesos se inclina hacia quienes pesan más, que aquí son los fieles.
:::
:::cuenta En el segundo mes
Los pesos son 0.2, 0.4, 0.6 y 0.8, y suman 2. El promedio es $(0.04+0.16+0.36+0.64)/2=1.2/2=0.6$. Es $r_2$.
:::
### 2. La varianza entre los que llegan
Con los mismos pesos, el promedio de $\theta^2$ es $S(t+1)/S(t-1)$. Eso es $r_{t+1}\,r_t$. La varianza es el promedio de los cuadrados menos el cuadrado del promedio:
:::anota
$$V_t=\n{1}{r_{t+1}\,r_t}-\n{2}{r_t^2}=r_t\,(r_{t+1}-r_t)$$
1 arriba | el promedio de $\theta^2$
2 abajo | el promedio de $\theta$, al cuadrado
:::
Se divide entre $r_t$. Una varianza no es negativa. **Queda probado (a).**
:::usa varianzas ficha
La varianza es el promedio de los cuadrados menos el cuadrado del promedio, y nunca es negativa.
:::
:::cuenta En las cuatro casas
El primer mes, el promedio de $\theta^2$ es $1.2/4=0.3$ y $V_1=0.3-0.25=0.05$. Entonces $r_2-r_1=0.05/0.5=0.1$: de 0.5 a 0.6.
:::
### 3. Cuánto dura cada cliente
Un cliente con probabilidad $\theta$ dura $1+\theta+\theta^2+\dots$ meses. Esa suma vale $\dfrac1{1-\theta}$. Al promediar los clientes sale la primera parte de (b).
:::usa sumatorias
Si $A=1+\theta+\theta^2+\dots$, entonces $A-\theta A=1$.
:::
:::cuenta En las cuatro casas
Duran 1.25, 1.67, 2.5 y 5 meses. El promedio es $10.42/4=2.6$.
:::
### 4. Comparación con el cliente promedio
Sea $m=r_1$, el promedio de las $\theta_i$. Para cada cliente:
:::anota
$$\frac1{1-\theta}-\frac1{1-m}-\n{1}{\frac{\theta-m}{(1-m)^2}}=\n{2}{\frac{(\theta-m)^2}{(1-\theta)(1-m)^2}}\ge0$$
1 abajo | al promediar a todos, se hace cero
2 abajo | nunca es negativo
:::
Al promediar queda que $D$ es al menos $\dfrac1{1-m}$. **Queda probado (b).**
:::usa esperanza ficha
El promedio de las diferencias a su propio promedio es cero.
:::
:::cuenta En las cuatro casas
Con la retención del primer mes se calcularían $1/(1-0.5)=2$ meses. En verdad son 2.6: un 30 % más.
:::

## Un ejemplo resuelto
Son datos inventados. De 1000 personas que se inscribieron en enero a un gimnasio, quedan 600, 420 y 320 en los tres meses siguientes.
:::anota
$$\frac{600}{1000}=0.60\qquad\frac{420}{\n{1}{600}}=0.70\qquad\frac{320}{420}=0.76$$
1 abajo | se divide entre los del mes anterior, no entre 1000
:::
**La retención subió de 60 % a 76 %, y nadie tuvo que mejorar nada.** Con 60 % fijo se esperarían $1000\cdot0.6^3=216$ en el tercer mes, y hay 320.

**Con datos reales.** Fader y Hardie siguieron 12 años a los clientes de una empresa. El primer año quedó el 86.9 %, y al año 12, el 39.4 %. Con 86.9 % fijo se habría esperado 18.5 %. Un modelo donde cada cliente tiene su probabilidad fija erró por 4 % en ese último año.

**Para saber si algo mejoró** se comparan grupos que entraron en fechas distintas, a la misma edad: el tercer mes de los de enero con el tercer mes de los de junio.

## Problemas
### Retención del segundo mes
Empezaron 800 clientes. Al mes quedan 480 y a los dos meses, 360. ¿Cuál es la retención del segundo mes, en porcentaje?
:::respuesta 75
Correcto.
:::
:::si 45
Dividiste entre los que empezaron. Eso es lo que queda en total, $S(2)$.
:::
:::si 60
Esa es la del primer mes.
:::
:::pista
Se divide entre los que quedaban al mes.
:::
:::solución
$$\frac{360}{480}=0.75$$
Subió desde 60 %.
:::
### Dos clases de clientes
La mitad de los clientes sigue cada mes con probabilidad 0.9, y la otra mitad, con 0.5. ¿Qué porcentaje queda después de dos meses?
:::respuesta 53
Correcto.
:::
:::si 49
Usaste el promedio, 0.7, dos veces. Los fieles se quedan más y suben la cuenta.
:::
:::si 70
Eso es lo que queda al primer mes.
:::
:::pista
$0.9^2=0.81$ y $0.5^2=0.25$.
:::
:::solución
$$\frac{0.81+0.25}2=0.53$$
:::
### Meses que dura un cliente
La mitad de los clientes sigue cada mes con probabilidad 0.9, y la otra mitad, con 0.5. ¿Cuántos meses dura uno en promedio, contando el primero?
:::respuesta 6
Correcto.
:::
:::si 3.33
Eso sale con el cliente promedio, $1/(1-0.7)$. Deja fuera lo mucho que duran los fieles.
:::
:::si 10
Esos son los fieles. Falta promediar con la otra mitad.
:::
:::pista
Unos duran $1/0.1$ y los otros, $1/0.5$.
:::
:::solución
$$\frac{10+2}{2}=6$$
Casi el doble de lo que diría la retención del primer mes.
:::
### Clientes antiguos más fieles
Los clientes con más de un año se van la mitad que los nuevos. La gerencia concluye que el programa de puntos crea fidelidad con el tiempo. ¿Qué falta?
:::opciones
- Comparar con clientes que no tuvieron el programa, o de antes de que existiera :: Correcto. Los antiguos se irían menos aunque no hubiera puntos.
- Nada, el dato lo muestra :: La retención sube sola cuando los clientes son distintos.
- Más clientes :: Con más clientes se ve lo mismo, con menos margen.
:::
:::pista
¿Qué dice la parte (a) si nadie cambia?
:::
:::solución
La primera. Es el mismo problema de cualquier programa: hace falta un grupo que muestre lo que habría pasado.
:::

## Cuándo no vale
- **Hay contrato por un año.** Nadie se va en el mes 5 y muchos en el 12. La curva baja por escalones, y se mira por año.
- **El cliente no avisa que se va.** En una tienda no hay baja: deja de venir. Hay que decidir cuántos meses sin compra cuentan como salida.
- **Los clientes sí cambian.** Una subida de precio o un competidor nuevo mueven a todos a la vez. Entonces la retención puede bajar.
- **Se mezclan fechas de entrada.** Si entran muchos nuevos cada mes, la retención total baja aunque a la misma antigüedad nada cambie.
- **Se calcula el valor de un cliente con (b).** Un sol dentro de dos años vale menos que uno hoy: ve [[valor-presente|valor presente]].

## En R
```r
th <- c(.2, .4, .6, .8)
S <- sapply(0:4, function(t) mean(th^t))
round(S[-1] / S[-5], 2)                                  # 0.50 0.60 0.67 0.71
round(c(real = mean(1 / (1 - th)), con_r1 = 1 / (1 - mean(th))), 1)      # 2.6 2.0
n <- c(1000, 600, 420, 320); round(n[-1] / n[-4], 2)     # 0.60 0.70 0.76
```

## Para el informe
:::anota
"De los clientes que {1:entraron en enero}, sigue el 32 % a los tres meses. La retención mensual {2:pasó de 60 % a 76 %}, un alza que {3:se espera aunque el servicio no cambie}."
1 arriba | un solo grupo de entrada
2 abajo | entre los que quedaban
3 abajo | la lectura correcta
:::

## Dónde leerlo
- <a href="https://faculty.wharton.upenn.edu/wp-content/uploads/2012/04/Fader_hardie_jim_07.pdf" target="_blank" rel="noreferrer">Fader y Hardie (2007)</a>, abierto y en inglés. El modelo con una probabilidad fija por cliente, los datos de 12 años y cómo armarlo en una hoja de cálculo.

## Explícalo sin mirar
1. Por qué la retención sube aunque ningún cliente cambie.
1. Entre quiénes se divide para calcular la retención de un mes.
1. Por qué el cliente promedio dura menos que el promedio de los clientes.
1. Cómo se sabría si el servicio mejoró.
:::modelo Por qué la retención sube aunque ningún cliente cambie.
Unos clientes son más fieles que otros desde el inicio. Los menos fieles se van primero, así que entre los que quedan hay cada vez más fieles.
- Cada cliente tiene su probabilidad y no la cambia.
- La mezcla de los que quedan sí cambia.
- El promedio de esa mezcla sube.
falta | Decir que los clientes se acostumbran o se encariñan. Puede pasar, pero este efecto aparece sin eso.
:::
