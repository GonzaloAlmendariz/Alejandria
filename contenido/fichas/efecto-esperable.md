---
en: assurance, expected power, probability of success
simbolos: [μ, "τ", EE, "Φ", "m"]
alias: [efecto esperable, probabilidad de éxito de un estudio, poder esperado, poder promedio, assurance, expected power, probability of success, qué efecto suponer, pronóstico de un efecto]
preguntas: ["¿Qué efecto pongo en el cálculo de la muestra?", "¿Qué tan probable es que la evaluación salga significativa?", "El cliente espera un efecto enorme, ¿qué le digo?"]
respuesta: "Es la probabilidad de que un estudio salga significativo, contando que el efecto no se conoce. Se calcula con lo que lograron programas parecidos."
formula: |
  $$P(\text{sale claro})=\Phi\!\left(\frac{\n{1}{\mu}-\n{2}{1.96\,\text{EE}}}{\n{3}{\sqrt{\tau^2+\text{EE}^2}}}\right)$$
  1 arriba | lo que logran programas parecidos
  2 arriba | desde dónde cuenta como claro
  3 abajo | todo lo que no se sabe
  lee | el área de la campana hasta este punto: el promedio de los parecidos menos el corte, entre la raíz de la suma de las dos varianzas.
figura: efecto-esperable
apuesta:
  p: "Un estudio tiene 80 % de poder para un efecto de 3.5 puntos. Programas parecidos lograron 2 en promedio, unos más y otros menos. ¿Qué probabilidad hay de que salga significativo a favor?"
  o: ["Cerca de 40 %", "80 %", "Cerca de 60 %"]
  x: "El 80 % vale si el efecto es 3.5. Lo más probable es que sea menor, y un efecto menor se detecta menos."
confunde:
  - [poder, "**\"Con 80 % de poder hay 80 % de probabilidad de que salga significativo.\"** Es falso. El poder supone un efecto y calcula con él. Aquí se promedia el poder sobre todos los efectos posibles."]
  - [valor-informacion, "Allí se decide si vale la pena evaluar. Aquí se calcula una parte de esa respuesta: qué tan probable es que el estudio encuentre algo."]
---
## Notación
Vas a evaluar un programa y todavía no sabes cuánto logra. Sí sabes cuánto lograron otros parecidos. El efecto del tuyo se trata como uno más de ese grupo:
:::anota
$$\n{1}{\theta}\sim N(\n{2}{\mu},\,\n{3}{\tau^2})$$
1 arriba | el efecto verdadero de tu programa
2 abajo | el promedio de los parecidos
3 arriba | cuánto varían entre sí
:::

- $\theta$ | **El efecto verdadero,** que nadie conoce. |
- $\mu,\;\tau$ | **El promedio de los programas parecidos y cuánto se apartan de él.** Salen de un [[heterogeneidad|metaanálisis]]. |
- $\hat\theta$ | **El efecto que dará tu estudio.** |
- $\text{EE}$ | **El error estándar de tu estudio.** Depende de la muestra. |
- $m$ | **El efecto mínimo que justifica el programa.** |
- $\Phi$ | **El área de la campana a la izquierda de un número.** |

## Definición y supuestos
La **probabilidad de éxito** (*assurance*) es la probabilidad de que el estudio dé un efecto positivo y significativo, cuando el efecto verdadero también es incierto. Se supone que:

1. Tu programa es comparable con los que se usaron para sacar $\mu$ y $\tau$.
1. Los efectos de esos programas siguen una campana.
1. Dado el efecto verdadero, tu estudio acierta en promedio: $\hat\theta\sim N(\theta,\text{EE}^2)$.
1. El error de tu estudio no depende de cuál sea el efecto.

## Teorema
### a. Lo que puede dar tu estudio
:::anota
$$\hat\theta\sim N(\mu,\;\n{1}{\tau^2}+\n{2}{\text{EE}^2})$$
1 arriba | no sabes el efecto
2 abajo | y además lo mides con error
:::
### b. La probabilidad de éxito
$$P(\hat\theta>1.96\,\text{EE})=\Phi\!\left(\frac{\mu-1.96\,\text{EE}}{\sqrt{\tau^2+\text{EE}^2}}\right)$$
### c. El tope
Por más grande que sea la muestra, esa probabilidad se acerca a
:::anota
$$\Phi\!\left(\frac{\n{1}{\mu}}{\n{2}{\tau}}\right)$$
1 arriba | promedio de los parecidos
2 abajo | cuánto varían
:::
y no a 1. Es la probabilidad de que el programa sirva.

## Demostración
**El plan.** Se separa el resultado del estudio en dos sorpresas: la del efecto y la de la medición. Se suman, y se mira qué parte pasa el corte.

### 1. Dos sorpresas que se suman
Se escribe el resultado como
:::anota
$$\hat\theta=\mu+\n{1}{(\theta-\mu)}+\n{2}{(\hat\theta-\theta)}$$
1 arriba | qué tan bueno salió tu programa
2 abajo | el error de tu muestra
:::
La primera tiene varianza $\tau^2$ y la segunda, $\text{EE}^2$. Por el supuesto 4 son independientes, y [[var-combinacion|sus varianzas se suman]]. La suma de dos campanas independientes es otra campana. **Queda probado (a).**
:::cuenta Programas de empleo
Con $\mu=2$, $\tau=2$ y $\text{EE}=1.25$: $\sqrt{4+1.5625}=2.36$ puntos.
:::
### 2. Pasar el corte
El estudio sale claro si $\hat\theta>1.96\,\text{EE}$. A ese corte se le resta el promedio y se divide entre la desviación de (a). La parte de una campana que queda por encima de un punto es la que queda por debajo de su opuesto. Por eso se invierte el signo de arriba. **Queda probado (b).**
:::cuenta El mismo caso
El corte es $1.96\cdot1.25=2.45$. $(2-2.45)/2.36=-0.19$ y $\Phi(-0.19)=0.42$.
:::
### 3. Una muestra enorme
Al crecer la muestra, $\text{EE}$ se acerca a cero. Desaparece del numerador y del denominador, y queda $\mu/\tau$. Es la probabilidad de que $\theta$ sea mayor que cero. **Queda probado (c).**
:::cuenta El tope del ejemplo
$\Phi(2/2)=\Phi(1)=0.84$. Aunque se encueste a todo el país, hay 16 % de probabilidad de que el programa no ayude.
:::

## Un ejemplo resuelto
Un cliente quiere evaluar un curso de empleo. Dice que subirá el empleo 3.5 puntos y pide una muestra con 80 % de poder. Sale un error estándar de 1.25, porque $3.5/1.25=2.8$. Cursos parecidos lograron 2 puntos en promedio, con $\tau=2$. Son cifras inventadas, cercanas a [[funciona-empleo|lo que se ha visto]].

| Pregunta | Cuenta | Probabilidad |
|:--|:--|--:|
| Si el efecto es 3.5, ¿saldrá claro? | $\Phi(2.8-1.96)$ | 80 % |
| Con lo que se sabe, ¿saldrá claro? | $\Phi(-0.19)$ | 42 % |
| ¿El programa sirve de algo? | $\Phi(2/2)$ | 84 % |
| ¿Logra al menos 3 puntos? | $\Phi((2-3)/2)$ | 31 % |

El estudio tiene **más probabilidad de no encontrar nada claro que de encontrarlo**, aunque el programa probablemente ayude. Hay que decirlo antes de empezar. Las salidas son una muestra más grande, medir algo que se mueva más, como ingresos u horas, o no evaluar todavía.

**De dónde sacar $\mu$ y $\tau$.** Lo mejor es un metaanálisis. Si no hay, se pregunta a varias personas que conozcan el tema, por separado: qué efecto esperan, y entre qué valores apostarían que está. Conviene bajarlo, porque [[sesgo-publicacion|lo publicado]] y [[efecto-inflado|los pilotos]] suelen exagerar.

## Problemas
### Probabilidad de éxito
Programas parecidos logran 5 puntos en promedio, con $\tau=3$. Tu estudio tendrá un error estándar de 4. Usa 2 en lugar de 1.96. Áreas de la campana: $\Phi(-0.6)=0.27$, $\Phi(-0.75)=0.23$, $\Phi(-1)=0.16$. ¿Qué probabilidad hay de que salga claro?
:::respuesta 0.27
Correcto: poco más de una de cada cuatro.
:::
:::si 0.23
Dividiste solo entre el error del estudio. Es el poder si el efecto fuera justo 5.
:::
:::si 0.16
Dividiste solo entre $\tau$. El estudio también tiene error.
:::
:::pista
El corte es $2\cdot4=8$ y la desviación, $\sqrt{9+16}$.
:::
:::solución
$(5-8)/5=-0.6$ y $\Phi(-0.6)=0.27$.
:::
### Cuánto puede variar el resultado
El efecto verdadero de tu programa puede apartarse del promedio con $\tau=6$ puntos, y tu estudio tiene un error estándar de 8. ¿Qué desviación estándar tiene el efecto que darás en el informe, antes de hacerlo?
:::respuesta 10
Correcto.
:::
:::si 14
Sumaste las desviaciones. Se suman las varianzas.
:::
:::si 8
Olvidaste que el efecto verdadero tampoco se conoce.
:::
:::pista
$\sqrt{36+64}$.
:::
:::solución
$\sqrt{6^2+8^2}=10$.
:::
### El tope
Los programas parecidos logran 1 punto en promedio, con $\tau=2$. El cliente ofrece pagar una muestra enorme para que "seguro salga significativo". ¿Qué probabilidad de éxito tendría, como máximo? Áreas: $\Phi(0.5)=0.69$, $\Phi(2)=0.98$.
:::respuesta 0.69
Correcto. Una muestra enorme muestra lo que hay, y puede que no haya mejora.
:::
:::si 1
Una muestra grande asegura precisión, no un resultado a favor.
:::
:::si 0.98
Dividiste al revés: es $\mu/\tau$.
:::
:::pista
¿Qué probabilidad hay de que el efecto verdadero sea mayor que cero?
:::
:::solución
$\Phi(1/2)=0.69$.
:::
### El cliente espera diez
El cliente espera 10 puntos. Doce programas parecidos dieron entre 0 y 5. ¿Con qué efecto calculas la muestra?
:::opciones
- Con uno cercano al promedio de los parecidos, y le muestras qué pasa con 10 :: Correcto. Con 10 la muestra saldría chica y el estudio no vería un efecto de 2 o 3, que es lo probable.
- Con 10, porque es quien conoce el programa :: Quien lleva un programa suele esperar mucho más de lo que ocurre. La muestra quedaría corta.
- Con el mayor de los doce, 5 :: Sería apostar a que tu programa iguale al mejor.
:::
:::pista
¿Qué ocurre si calculas con 10 y el efecto es 3?
:::
:::solución
La primera.
:::
### Explicarlo a quien paga
Explica en tres frases, sin fórmulas, por qué un estudio con 80 % de poder puede tener 40 % de probabilidad de salir significativo.
:::pista
¿De qué efecto habla el 80 %?
:::
:::solución
El 80 % supone que el programa logra justo lo que se puso en el cálculo. Programas parecidos suelen lograr menos, y un efecto menor es más difícil de distinguir. Si se cuenta esa posibilidad, la probabilidad baja.
:::

## Cuándo no vale
- **Los parecidos no lo son.** Si $\mu$ viene de otro tipo de programa, el resultado también. Se dice cuáles se usaron.
- **Que no salga claro no es un fracaso.** Un estudio puede servir para descartar un efecto grande. Eso también se puede calcular antes.
- **La campana es un arreglo.** Si muchos programas no hacen nada y unos pocos hacen mucho, conviene simular con esa forma.
- **No reemplaza al [[emd|efecto mínimo detectable]].** Los dos van juntos en la propuesta.

## En R
```r
exito <- function(mu, tau, ee, z = 1.96) pnorm((mu - z * ee) / sqrt(tau^2 + ee^2))
round(c(poder = pnorm(3.5 / 1.25 - 1.96), exito = exito(2, 2, 1.25),
        tope = pnorm(2 / 2), minimo = pnorm((2 - 3) / 2)), 2)
# La misma respuesta, simulando muchos programas y un estudio de cada uno
set.seed(49)
verdad <- rnorm(1e6, 2, 2)
round(mean(rnorm(1e6, verdad, 1.25) > 1.96 * 1.25), 2)
```

## Para el informe
:::anota
"La muestra permite detectar un efecto de 3.5 puntos con 80 % de poder. {1:Cursos parecidos lograron 2 en promedio}. Con eso, {2:la probabilidad de un resultado claro a favor es de 42 %}. {3:Proponemos medir también los ingresos}, que se mueven más que el empleo."
1 arriba | de dónde sale lo esperado
2 abajo | lo que el cliente debe saber antes
3 abajo | qué se hace al respecto
:::

## Dónde leerlo
- Ren y Oakley, <a href="https://eprints.whiterose.ac.uk/79488/1/WRRO_79488.pdf" target="_blank" rel="noreferrer">Assurance calculations for planning clinical trials</a>, en inglés. Explica la diferencia con el poder y cómo preguntar a personas expertas.
- McKenzie, 2017, <a href="https://openknowledge.worldbank.org/server/api/core/bitstreams/5cb24e46-44c3-58e5-99fb-3c1a067eb034/content" target="_blank" rel="noreferrer">revisión de programas de empleo</a>, en inglés. Compara lo que se esperaba con lo que ocurrió.

## Explícalo sin mirar
1. Qué supone el poder que casi nunca se cumple.
1. Por qué se suman las dos varianzas.
1. Por qué una muestra enorme no asegura un resultado a favor.
1. De dónde se sacan el promedio y la variación de los programas parecidos.
