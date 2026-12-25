---
en: survival analysis, Kaplan-Meier estimator, censoring
simbolos: ["S(t)", "d_i/n_i"]
alias: [análisis de supervivencia, Kaplan-Meier, Kaplan Meier, curva de supervivencia, censura, datos censurados, tiempo hasta un evento, Greenwood]
preguntas: ["¿Cuánto duran las personas en el programa si algunas todavía siguen?", "¿Qué hago con quienes no terminaron de observarse?"]
respuesta: "La curva de Kaplan-Meier dice qué parte sigue sin el hecho en cada momento. Quienes se dejó de observar cuentan hasta el último día en que se supo de ellos."
formula: |
  $$\hat S(t)=\prod_{t_i\le t}\Bigl(1-\frac{\n{1}{d_i}}{\n{2}{n_i}}\Bigr)$$
  1 arriba | a cuántos les ocurrió en ese momento
  2 abajo | cuántos seguían en observación
  lee | la supervivencia hasta t es el producto, en cada momento con hechos, de uno menos los hechos entre los que seguían en observación.
figura: supervivencia
apuesta:
  p: "Se sigue a 100 beneficiarios. A los 6 meses, 30 dejaron el programa, y otros 40 entraron hace poco y aún no cumplen 6 meses. ¿Qué parte sigue a los 6 meses?"
  o: ["Falta saber cuándo se fue cada uno", "70 de 100", "30 de 60"]
  x: "Las dos cuentas simples están mal: una da por seguro que los 40 seguirán, la otra los borra. Kaplan-Meier usa el tiempo que se observó a cada uno."
confunde:
  - [exponencial, "La exponencial supone un riesgo constante. Kaplan-Meier no supone ninguna forma: baja cuando los datos bajan."]
  - [no-responde, "Una persona censurada no es una que no respondió. De ella se sabe algo: que hasta cierto día no le había pasado."]
---
## Notación
Se observa cuánto tarda cada casa en dejar un programa. A sale a los 2 meses. B seguía a los 3 meses, y ahí se perdió el contacto. C sale a los 5 y D, a los 8.
- $t_i$ | **Un momento con al menos un hecho.** | $2,5,8$
- $d_i$ | **Los hechos** en ese momento. | $1$ en cada uno
- $n_i$ | **Los que estaban en observación** justo antes. | $4,2,1$
- $q_i$ | **La parte que pasa ese momento** sin el hecho: $1-d_i/n_i$. | $0.75,0.5,0$
- $S(t)$ | **La parte que sigue sin el hecho** después de $t$. Es la supervivencia. |
- $\hat S(t)$ | **Su estimación.** | $0.75$ a los 2 meses
- **Censura** | Se dejó de observar a alguien antes de que le ocurriera. Se marca con un signo más. | $3+$, la casa B
- $\prod$ | **El producto** de varios números, como $\sum$ es la suma. |

### Símbolos de fichas anteriores
- $n$ | **Los casos al comenzar.** | $4$
- $V(\,\cdot\,)$ | **Cuánto cambia** una estimación de una muestra a otra. |
- $\ln$ | **El logaritmo natural.** Convierte productos en sumas. |

## Definición y supuestos
El hecho puede ser cualquiera que ocurra una vez: dejar el programa, conseguir empleo, un embarazo, la muerte. "Supervivencia" es solo el nombre.

En cada momento se calcula la parte que pasó sin el hecho, entre quienes estaban. La curva multiplica esas partes:
:::anota
$$\hat S=\n{1}{\Bigl(1-\frac14\Bigr)}\cdot\n{2}{\Bigl(1-\frac12\Bigr)}=0.375$$
1 abajo | a los 2 meses: 1 de 4
2 arriba | a los 5: 1 de 2, porque B ya no está
:::

Se supone que:
1. **La censura no da información.** A quien se dejó de observar le habría ido como a los que siguen. Es el supuesto que más se incumple.
1. Se sabe cuándo empezó cada uno y cuándo le ocurrió.
1. Los que entraron antes y los que entraron después son parecidos.

## Teorema
### a. Producto de partes
:::anota
$$S(t)=P(\text{pasa }t_1)\cdot\n{1}{P(\text{pasa }t_2\mid\text{pasó }t_1)}\cdots$$
1 abajo | cada parte, entre los que llegaron
:::
### b. Sin censura es una proporción
:::anota
$$\hat S(t)=\frac{\n{1}{\text{siguen después de }t}}{n}$$
1 arriba | contar y dividir, nada más
:::
### c. Error estándar
:::anota
$$V(\hat S)\approx\hat S^2\sum\frac{d_i}{\n{1}{n_i(n_i-d_i)}}$$
1 abajo | al final quedan pocos y el error crece
:::

## Demostración
**El plan.** Llegar a los 5 meses exige haber llegado a los 2: es una probabilidad condicional repetida. Si nadie se pierde, los que quedan de un paso son los que empiezan el siguiente, y todo se cancela. Para el error se pasa a logaritmos, donde el producto es una suma.

### 1. Pasos condicionados
Pasar $t_2$ incluye haber pasado $t_1$. Entonces:
:::anota
$$P(\text{pasa }t_2)=P(\text{pasa }t_1)\cdot\n{1}{P(\text{pasa }t_2\mid\text{pasó }t_1)}$$
1 abajo | se estima con $1-d_2/n_2$
:::

Se repite con cada momento. Una persona censurada entra en $n_i$ mientras se la observó, y después no. **Queda probado (a).**
:::usa condicional
La probabilidad de dos cosas es la de la primera por la de la segunda, si ocurrió la primera.
:::
:::casas
A los 2 meses, 3 de 4. A los 5, 1 de 2. El producto es 0.375.
:::
### 2. Todo se cancela
Sin censura, los que siguen después de $t_1$ son los que están justo antes de $t_2$: $n_1-d_1=n_2$. Así:
:::anota
$$\frac{\n{1}{n_1-d_1}}{n_1}\cdot\frac{n_2-d_2}{\n{1}{n_2}}=\frac{n_2-d_2}{n_1}$$
1 abajo | son el mismo número
:::

Queda el último de arriba y el primero de abajo. **Queda probado (b).**
:::usa condicional
Cada denominador es el numerador anterior.
:::
:::cuenta Si B hubiera salido a los 3
$\tfrac34\cdot\tfrac23\cdot\tfrac12=\tfrac14$: queda una casa de cuatro.
:::
### 3. Error en logaritmos
Cada parte $q_i=1-d_i/n_i$ es una proporción, con varianza $q_i(1-q_i)/n_i$. El método delta la divide entre $q_i^2$:
:::anota
$$V(\ln q_i)\approx\frac{\n{1}{1-q_i}}{n_iq_i}=\frac{d_i}{n_i(n_i-d_i)}$$
1 arriba | es $d_i/n_i$
:::

$\ln\hat S$ es la suma de esos logaritmos, y sus varianzas se suman. Para volver a $\hat S$ se multiplica por $\hat S^2$. **Queda probado (c).** Se conoce como fórmula de Greenwood.
:::usa delta
El error de un logaritmo es el error entre el valor, y al volver se multiplica.
:::
:::casas
A los 5 meses: $0.375^2\,(\tfrac1{12}+\tfrac12)=0.082$, y el error es 0.29. Con cuatro casas casi no se sabe nada.
:::

## Un ejemplo resuelto
Diez jóvenes consiguen un primer empleo. Meses hasta que lo dejan, con un signo más si seguían en él: 2, 3, 3+, 5, 6+, 8, 8, 10+, 12+, 12+.

| Mes | En observación | Lo dejan | Parte que sigue | $\hat S$ |
|--:|--:|--:|--:|--:|
| 2 | 10 | 1 | 9/10 | 0.90 |
| 3 | 9 | 1 | 8/9 | 0.80 |
| 5 | 7 | 1 | 6/7 | 0.69 |
| 8 | 5 | 2 | 3/5 | 0.41 |

La **duración mediana** es el primer mes en que la curva baja de la mitad: 8 meses.

:::anota
$$0.41\pm1.96\cdot\n{1}{0.18}:\quad\n{2}{0.07\text{ a }0.76}$$
1 arriba | el error, con la fórmula (c)
2 abajo | diez personas es muy poco
:::

Las cuentas simples fallan hacia los dos lados. Contar a los cinco que siguen da 50 % y supone que nadie más lo dejará. Usar solo a los cinco que lo dejaron da 0 %.

## Problemas
### Un paso más de la curva
La curva va en 0.90. En el momento siguiente hay 18 personas en observación y a 3 les ocurre el hecho. ¿A cuánto baja?
:::respuesta 0.75
Correcto.
:::
:::si 0.833
Esa es la parte que pasó este momento. Falta multiplicar por 0.90.
:::
:::si 0.733
Restaste $3/18$ a 0.90. La parte es de los que quedaban, no del total.
:::
:::pista
$0.90\cdot15/18$.
:::
:::solución
$0.90\cdot0.833=0.75$.
:::
### Personas perdidas de vista
Empiezan 100 personas. A los 3 meses abandonan 10. Después se pierde el contacto con 20. A los 6 meses abandonan 14 de las 70 que quedan. ¿Qué parte sigue después de los 6 meses?
:::respuesta 0.72
Correcto.
:::
:::si 0.76
Restaste 24 de 100. Eso supone que ninguno de los 20 abandonó.
:::
:::si 0.7
Quitaste a los 20 desde el comienzo: 56 de 80. Los primeros 3 meses sí se los observó.
:::
:::pista
$\tfrac{90}{100}\cdot\tfrac{56}{70}$.
:::
:::solución
$0.90\cdot0.80=0.72$. Los 20 cuentan en el primer paso y no en el segundo.
:::
### Contacto perdido con quienes se mudan
En un seguimiento de empleo se pierde el contacto con muchos jóvenes que se mudaron. Suelen mudarse quienes perdieron el trabajo. ¿Qué pasa con la curva?
:::opciones
- Sale demasiado alta: se pierden justo los que lo dejaron :: Correcto. La censura da información, y Kaplan-Meier supone que no.
- Nada, para eso está la censura :: Sirve si a los perdidos les va como a los demás. Aquí les va peor.
- Sale demasiado baja, porque hay menos personas :: Los hechos que no se ven son salidas del empleo. Faltan bajadas, no subidas.
:::
:::pista
¿A quiénes no se los ve salir?
:::
:::solución
No hay fórmula que lo arregle sin otra fuente. Se calcula también el peor caso, en que todos los perdidos dejaron el empleo ese día, y se informan los dos.
:::
### El final de la curva
Una curva termina en 0.60 a los 24 meses, con 3 personas en observación. ¿Qué se informa?
:::opciones
- La curva hasta donde quedan suficientes casos, con el número en observación debajo :: Correcto. Con 3 personas, un solo hecho la bajaría a 0.40.
- Que el 60 % sigue a los 24 meses :: El dato depende de tres personas.
- Que la mediana es 24 meses :: La curva no llegó a la mitad, así que la mediana todavía no se conoce.
:::
:::pista
¿Cuánto bajaría con un hecho más?
:::
:::solución
$0.60\cdot2/3=0.40$. Es costumbre poner debajo del gráfico cuántos quedan cada cierto tiempo.
:::
### Greenwood sin censura
Demuestra que, si nadie es censurado, la fórmula (c) da el error de una proporción: $\hat S(1-\hat S)/n$.
:::pista
$\dfrac{d_i}{n_i(n_i-d_i)}=\dfrac1{n_i-d_i}-\dfrac1{n_i}$.
:::
:::solución
Sin censura, $n_i-d_i=n_{i+1}$. La suma es $\sum\bigl(\tfrac1{n_{i+1}}-\tfrac1{n_i}\bigr)$: cada término cancela al anterior y quedan el último y el primero, $\dfrac1{n\hat S}-\dfrac1n=\dfrac{1-\hat S}{n\hat S}$.

Al multiplicar por $\hat S^2$ queda $\hat S(1-\hat S)/n$.
:::

## Cuándo no vale
- **Si hay hechos que compiten,** como morir antes de jubilarse, tratarlos como censura exagera la probabilidad del hecho que interesa.
- **Si el inicio es distinto para cada persona** y no se registró, el tiempo no se puede medir.
- **Si las personas entran tarde,** quienes tuvieron el hecho antes no aparecen. Se corrige contando a cada una desde que entró.
- **Para comparar grupos con controles,** la curva no alcanza: [[cox|modelo de Cox]].
- **Si solo hay tasas por edad de un año,** y no un seguimiento de personas, se arma una [[tabla-vida|tabla de vida]].
- **Contar mal el tiempo de espera** hace que un tratamiento inútil parezca bueno: [[tiempo-regalado]].
- **Si otro evento hace imposible el que se estudia,** esta cuenta exagera: [[riesgos-competidores]].
- **Para otras preguntas de duración:** comparar dos grupos, [[comparar-curvas]]. Meses ganados, [[tiempo-restringido]]. Hechos que vuelven, [[hecho-repetido]]. Un registro que empezó tarde, [[entrada-tardia]].

## En R
```r
library(survival)
meses <- c(2, 3, 3, 5, 6, 8, 8, 10, 12, 12)
dejo <- c(1, 1, 0, 1, 0, 1, 1, 0, 0, 0)            # 0: seguia
summary(survfit(Surv(meses, dejo) ~ 1))            # 0.900 0.800 0.686 0.411
# con el diseno de una encuesta: survey::svykm(Surv(meses, dejo) ~ 1, diseno)
```

## Para el informe
"A los 8 meses seguía en su primer empleo el 41 % de los jóvenes (IC 95 %: 7 a 76, con 10 personas). La duración mediana fue de 8 meses. Cinco seguían empleados al terminar el estudio."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1114388" target="_blank" rel="noreferrer">Bland y Altman (1998)</a>, una página del BMJ, en inglés. Con los errores comunes al leer la curva: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3932959" target="_blank" rel="noreferrer">guía práctica de curvas de Kaplan-Meier</a>.

## Explícalo sin mirar
1. Qué se sabe de una persona censurada.
1. Por qué se multiplican las partes.
1. Por qué no sirve quitar a los censurados.
1. Cuándo la censura engaña.
:::modelo Por qué no sirve quitar a los censurados.
De una persona censurada se sabe que llegó hasta cierto día sin el hecho. Si la quito, pierdo esa información, y pierdo sobre todo a los que duran más, porque son los que todavía no terminaron. La duración sale demasiado corta. Contarla como si nunca le fuera a pasar es el error contrario. Kaplan-Meier la usa mientras se la vio y después deja de contarla.
- Se conoce una parte de su historia.
- Quitarla deja solo duraciones cortas.
- Entra en cada momento hasta que se la deja de ver.
falta | Decir que son pocos y no cambian el resultado.
:::
