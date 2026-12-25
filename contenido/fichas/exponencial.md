---
en: exponential distribution, waiting time
simbolos: ["e^{−λt}", "S(t)"]
alias: [distribución exponencial, tiempo de espera, tiempos entre eventos, falta de memoria, sin memoria, riesgo constante]
preguntas: ["¿Cuánto falta para la próxima llamada?", "Si ya esperé mucho, ¿falta menos?"]
respuesta: "La exponencial describe el tiempo hasta el próximo hecho cuando el riesgo es siempre el mismo. Haber esperado mucho no acerca el final."
formula: |
  $$\n{1}{S(t)}=P(T>\n{2}{t})=e^{-\n{3}{\lambda}t}$$
  1 abajo | la parte que sigue esperando
  2 arriba | un tiempo cualquiera
  3 arriba | cuántos hechos por unidad de tiempo
  lee | la probabilidad de esperar más de $t$ es e elevado a menos lambda por $t$.
figura: exponencial
confunde:
  - [poisson, "**\"Hace mucho que no pasa, así que ya toca.\"** Es falso si el riesgo es constante. Lo ya esperado no cambia lo que falta. La Poisson cuenta cuántos hechos hay en un tiempo. La exponencial mide el tiempo entre uno y otro."]
---
## La idea
Si los hechos llegan sueltos y a ritmo constante, el número de hechos en un tiempo $t$ es [[poisson|Poisson]] con media $\lambda t$. Esperar más de $t$ quiere decir que en ese tiempo no hubo ninguno:
:::anota
$$P(T>t)=\n{1}{P(\text{cero hechos hasta }t)}=e^{-\lambda t}$$
1 abajo | la Poisson, con $k=0$
:::

De ahí sale todo lo demás. La espera media es $1/\lambda$. La mitad de las esperas termina antes de $0.69/\lambda$: la mediana es menor que la media, porque hay pocas esperas muy largas.

Su propiedad más conocida es que **no tiene memoria**. Si ya pasaron $s$ minutos:
:::anota
$$P(T>s+t\mid T>s)=\frac{\n{1}{e^{-\lambda(s+t)}}}{\n{2}{e^{-\lambda s}}}=\n{3}{e^{-\lambda t}}$$
1 arriba | esperar más de $s+t$
2 abajo | haber esperado ya $s$
3 abajo | igual que al empezar
:::

Es también una prueba para saber cuándo no usarla. Una persona de 80 años no tiene la misma probabilidad de vivir 20 años más que una de 20. La vida humana sí tiene memoria.

## Un ejemplo resuelto
A una central llegan llamadas cada 5 minutos, en promedio: $\lambda=1/5$ por minuto.

| Pregunta | Cuenta | Resultado |
|:--|:--|--:|
| ¿Pasar más de 10 minutos sin llamadas? | $e^{-10/5}$ | 0.135 |
| ¿Que la próxima llegue antes de 1 minuto? | $1-e^{-1/5}$ | 0.181 |
| ¿Hasta cuándo llega la mitad de las veces? | $5\ln2$ | 3.5 minutos |

Si ya van 10 minutos en silencio, la espera que falta sigue siendo de 5 minutos, en promedio.

## Problemas
### Mediana de la espera
Entre un corte de agua y otro pasan 10 días, en promedio, con riesgo constante. ¿En cuántos días ocurre el próximo corte la mitad de las veces?
:::respuesta 6.93
Correcto.
:::
:::si 10
Esa es la media. Unas pocas esperas muy largas la levantan.
:::
:::si 5
La mitad de la media no es la mediana. La mediana es la media por $\ln2$.
:::
:::pista
Busca $t$ con $e^{-t/10}=0.5$.
:::
:::solución
$t=10\cdot\ln2=6.93$ días.
:::
### Espera ya empezada
Un bus pasa cada 5 minutos en promedio, sin horario y con riesgo constante. Ya esperaste 10. ¿Cuál es la probabilidad de esperar más de 5 minutos adicionales?
:::respuesta 0.368
Correcto.
:::
:::si 0.05
Esa es la probabilidad de esperar más de 15 desde el inicio. Los 10 ya pasaron.
:::
:::pista
Lo ya esperado no cuenta.
:::
:::solución
$e^{-5/5}=0.368$, lo mismo que si acabaras de llegar.
:::
### Riesgo constante
¿Cuál de estos tiempos se parece más a una exponencial?
:::opciones
- El tiempo entre un reclamo y el siguiente en una oficina grande :: Correcto. Llegan de personas distintas, sin relación entre sí, y el riesgo no cambia mientras se espera.
- La duración de una entrevista de 60 preguntas :: Nadie termina en el primer minuto, y cuanto más se avanza, más cerca está el final.
- La edad al terminar la secundaria :: Casi todos terminan a una edad parecida. La exponencial pondría a la mayoría cerca de cero.
:::
:::pista
¿En cuál da igual cuánto tiempo pasó ya?
:::
:::solución
Hace falta que el riesgo sea el mismo en todo momento. En las otras dos, el tiempo ya transcurrido dice mucho de lo que falta.
:::

## Cuándo no vale
- **Si el riesgo cambia con el tiempo.** Dejar un programa es más probable en las primeras semanas. Se usan [[supervivencia|curvas de supervivencia]], que no suponen una forma.
- **Si algunos casos todavía no terminan** al cerrar el estudio, promediar solo los que terminaron da una espera demasiado corta.
- **Si la tasa sube y baja en el día,** como en una central con hora punta, se analiza cada tramo aparte.
- **Si el riesgo sube o baja con la edad** se usa la [[weibull]]. Para varias esperas seguidas, [[gamma-esperas]].

## En R
```r
pexp(10, rate = 1/5, lower.tail = FALSE)   # 0.135
qexp(0.5, rate = 1/5)                      # 3.47
exp(-5/5)                                  # 0.368
set.seed(4); t <- rexp(1e5, 1/5)
mean(t[t > 10] > 15)                       # cerca de 0.368
```

## Para el informe
"Entre reclamos pasan 5 días en promedio. La mitad de las veces, el siguiente llega antes de 3.5 días."

## Dónde leerlo
<a href="https://www.itl.nist.gov/div898/handbook/eda/section3/eda3667.htm" target="_blank" rel="noreferrer">Manual de estadística del NIST</a>, sección 1.3.6.6.7, en inglés: fórmulas y riesgo constante.
