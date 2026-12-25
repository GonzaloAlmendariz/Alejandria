---
en: sample size for an interaction
simbolos: []
alias: [muestra para una interacción, sample size interaction, poder de una interacción, muestra para comparar efectos entre grupos, diferencia de efectos]
preguntas: ["¿Cuánta muestra necesito para ver si sirve más en mujeres?", "¿Por qué casi nunca sale significativa la diferencia entre grupos?"]
respuesta: "Comparar dos efectos tiene el doble de error que medir uno. Si la diferencia buscada es la mitad del efecto, hace falta 16 veces la muestra."
formula: |
  $$\frac{\n{1}{4}}{\n{2}{0.5}^2}=\n{3}{16}$$
  1 arriba | el doble de error, al cuadrado
  2 abajo | la diferencia, como parte del efecto
  3 abajo | veces la muestra
  lee | cuatro entre cero punto cinco al cuadrado es dieciséis.
figura: muestra-interaccion
apuesta:
  p: "784 personas bastan para ver el efecto de un programa. ¿Cuántas para ver si en mujeres es mayor, si esa diferencia fuera la mitad del efecto?"
  o: ["12 544", "1568", "784"]
  x: "Cada sexo tiene la mitad de los casos, se restan dos resultados inciertos y se busca algo más chico."
confunde:
  - [interaccion, "Esa ficha explica qué quiere decir una interacción. Esta, cuántos casos cuesta verla."]
  - [significativo-no, "Que el efecto sea significativo en un grupo y no en el otro no prueba que sean distintos. La comparación directa es la de aquí."]
---
## Notación
Un programa se sortea entre $n$ personas, mitad y mitad. La mitad de cada grupo son mujeres.
- $\tau$ | **El efecto promedio** del programa. | $0.20$ desviaciones
- $\tau_M,\,\tau_H$ | **El efecto en mujeres y en hombres.** | $0.25$ y $0.15$
- $\delta$ | **La diferencia entre los dos:** $\tau_M-\tau_H$. | $0.10$
- $k$ | **Esa diferencia como parte del efecto:** $\delta/\tau$. | $0.5$
- $q$ | **La parte de la muestra que son mujeres.** | $0.5$

### Símbolos de fichas anteriores
- $n$ | **Todas las personas del estudio.** |
- $\sigma^2$ | **La varianza del resultado.** |

## Definición y supuestos
1. El programa se sorteó dentro de cada sexo, por mitades.
1. Hay la misma cantidad de mujeres y de hombres.
1. El resultado varía parecido en los cuatro grupos.

## Teorema
### a. El doble de error
:::anota
$$V(\hat\tau)=\frac{4\sigma^2}n\qquad V(\hat\delta)=\n{1}{\frac{16\sigma^2}n}$$
1 abajo | cuatro veces más
:::
### b. Veces la muestra
Con el mismo poder, ver $\delta$ pide $4/k^2$ veces la muestra que pide ver $\tau$.
### c. Grupos desiguales
Si las mujeres son una parte $q$,
$$V(\hat\delta)=\frac{4\sigma^2}n\Bigl(\frac1q+\frac1{1-q}\Bigr)$$

## Demostración
**El plan.** Cada efecto es una resta de promedios. La diferencia entre efectos es una resta de restas. Se suman varianzas.

### 1. El efecto en todos
Dos grupos de $n/2$ personas:
$$\frac{\sigma^2}{n/2}+\frac{\sigma^2}{n/2}=\frac{4\sigma^2}n$$
:::usa var-combinacion
Al restar dos promedios que no dependen uno del otro, las varianzas se suman.
:::
### 2. El efecto en una parte
Las mujeres son $qn$. Su efecto es la misma cuenta con $qn$ personas: $4\sigma^2/(qn)$. En hombres, $4\sigma^2/((1-q)n)$. Al restarlos se suman. **Queda probado (c).** Con $q=1/2$, el paréntesis vale 4. **Queda probado (a).**
:::cuenta Con 784 personas
Error del efecto: $2/\sqrt{784}=0.071$. De la diferencia: $4/\sqrt{784}=0.143$. En desviaciones.
:::
### 3. Del error a la muestra
Para el mismo poder, lo que se busca debe valer 2.8 errores:
:::anota
$$n_\tau=2.8^2\frac{4\sigma^2}{\tau^2}\qquad n_\delta=2.8^2\frac{16\sigma^2}{\n{1}{k^2\tau^2}}$$
1 abajo | la diferencia es $k$ veces el efecto
:::
Se divide: $n_\delta/n_\tau=4/k^2$. **Queda probado (b).**
:::usa tamano
La muestra crece con la varianza y baja con el cuadrado de lo que se busca.
:::

## Un ejemplo resuelto
Un efecto promedio de 0.20 desviaciones se ve con 784 personas. ¿Y la diferencia entre sexos?

| En mujeres | En hombres | $k$ | Personas |
|--:|--:|--:|--:|
| 0.25 | 0.15 | 0.5 | 12 544 |
| 0.30 | 0.10 | 1 | 3136 |
| 0.40 | 0 | 2 | 784 |

:::anota
$$784\cdot\frac4{\n{1}{0.5}^2}=\n{2}{12\,544}$$
1 abajo | la diferencia más común
2 abajo | dieciséis veces más
:::

**Solo si el programa funciona en un grupo y nada en el otro** basta la muestra del efecto general. Lo habitual es una diferencia de grado, y esa casi nunca se puede ver.

## Problemas
### Diferencia igual al efecto
Para ver el efecto general bastan 500 personas. Se espera que la diferencia entre jóvenes y adultos sea tan grande como el efecto. ¿Cuántas personas hacen falta para verla?
:::respuesta 2000 5 personas
Correcto.
:::
:::si 500
La diferencia vale lo mismo, pero su error es el doble.
:::
:::si 8000
Esas son si la diferencia fuera la mitad del efecto.
:::
:::pista
$4/k^2$ con $k=1$.
:::
:::solución
$500\cdot4=2000$.
:::
### Un grupo del 20 %
Las personas con discapacidad son el 20 % de la muestra. ¿Cuántas veces mayor es la varianza de la diferencia de efectos, comparada con dos mitades?
:::respuesta 1.5625 0.01
Correcto.
:::
:::si 2.5
Eso es 0.5 entre 0.2. El otro grupo también entra, y ahora tiene más gente.
:::
:::pista
$\frac1{0.2}+\frac1{0.8}$, contra 4.
:::
:::solución
$(5+1.25)/4=1.5625$. Si interesa ese grupo, conviene incluir más personas de él que su proporción.
:::
### Significativo en uno
El efecto en mujeres es 0.25, con error de 0.10. En hombres es 0.15, con el mismo error. Un informe dice "funciona solo en mujeres". ¿Es correcto?
:::opciones
- No: la diferencia es 0.10 con un error de 0.14, y puede ser azar :: Correcto. Cada efecto se comparó con cero, no entre ellos.
- Sí, porque solo en mujeres es significativo :: Que uno pase el límite y otro no puede ocurrir con efectos iguales.
- Sí, porque 0.25 es mayor que 0.15 :: En la muestra. Falta saber si se repetiría.
:::
:::pista
¿Cuál es el error de la resta?
:::
:::solución
$\sqrt{0.10^2+0.10^2}=0.14$. La diferencia no llega ni a un error estándar.
:::
### Efecto en una sola mitad
Demuestra que, si el programa solo funciona en una de las dos mitades, la diferencia se ve con la misma muestra que el efecto promedio.
:::pista
¿Cuánto vale el promedio de $\tau_M$ y cero?
:::
:::solución
El efecto promedio es $\tau=\tau_M/2$ y la diferencia es $\delta=\tau_M$. Entonces $k=2$ y $4/k^2=1$. El error es el doble y lo que se busca también.
:::

## Cuándo no vale
- **Con sorteo por aulas o por pueblos** y grupos dentro de cada uno, como sexo, la diferencia suele costar menos: cada aula tiene de los dos.
- **Si se miran diez grupos,** alguno saldrá distinto por azar. Se eligen uno o dos antes.
- **Si el estudio no alcanza,** se informan los efectos por grupo con su intervalo y se dice que la comparación no es concluyente.

## En R
```r
n <- c(784, 12544)
round(pnorm(0.20 / (2 / sqrt(n[1])) - 1.96), 2)     # 0.80 para el efecto
round(pnorm(0.10 / (4 / sqrt(n)) - 1.96), 2)        # 0.10 y 0.80 para la diferencia
```

## Para el informe
"El estudio se diseñó para medir el efecto promedio. La diferencia entre mujeres y hombres fue de 0.10 desviaciones, con un intervalo de -0.18 a 0.38, demasiado ancho para decir si existe."

## Dónde leerlo
Andrew Gelman explica <a href="https://statmodeling.stat.columbia.edu/2018/03/15/need16/" target="_blank" rel="noreferrer">de dónde sale el 16 y qué supone</a>, con simulaciones en R. En inglés.

## Explícalo sin mirar
1. De dónde sale cada factor de 4.
1. En qué caso no hace falta más muestra.
1. Qué hacer si el estudio ya terminó y no alcanza.
:::modelo De dónde sale cada factor de 4.
El primero es del error. Cada grupo tiene la mitad de la gente, así que su varianza es el doble, y al restar dos grupos se suman: cuatro veces. El segundo es de lo que se busca. Si la diferencia es la mitad del efecto, la muestra crece con el cuadrado: otras cuatro.
- La mitad de la gente en cada grupo.
- Dos resultados inciertos que se restan.
- Se busca algo de la mitad del tamaño.
falta | Decir que basta con el doble de muestra.
:::
