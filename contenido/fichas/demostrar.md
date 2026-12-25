---
en: methods of proof
simbolos: []
alias: [demostración, prueba matemática, reducción al absurdo, inducción, contraejemplo, demostración directa, proof by contradiction, induction, counterexample]
preguntas: ["¿Cómo se lee una demostración?", "¿Qué es una demostración por inducción?"]
respuesta: "Muestra que algo vale en todos los casos, no solo en los que se probaron. Hay pocas maneras de hacerlo, y conviene reconocer cuál se usa."
formula: |
  $$\frac{\n{1}{8}\cdot\n{2}{7}}{\n{3}{2}}=28$$
  1 arriba | grupos
  2 arriba | los demás con que se compara cada uno
  3 abajo | A con B es lo mismo que B con A
  lee | ocho por siete entre dos son veintiocho comparaciones.
figura: demostrar
apuesta:
  p: "Se probó una afirmación en un millón de casos y siempre se cumplió. ¿Está demostrada?"
  o: ["No, puede fallar en el siguiente", "Sí, un millón es suficiente", "Sí, si los casos se eligieron al azar"]
  x: "Un solo caso contrario la derriba. Los ejemplos convencen, no demuestran."
confunde:
  - [si-entonces, "Esa ficha dice qué promete cada paso. Aquí se ve cómo se encadenan."]
  - [valor-p, "Una prueba estadística da evidencia con riesgo de error. Una demostración no deja riesgo, si se cumplen los supuestos."]
---
## Notación
- $k$ | **Un número cualquiera de grupos.** No se dice cuál, y por eso vale para todos. |
- $C_k$ | **Cuántas comparaciones de a dos** hay con $k$ grupos. | $C_3=3$
- $c$ | **Una cantidad fija** que se suma a todos. |

### Símbolos de fichas anteriores
- $n$ | **Cuántas personas hay.** |
- $y_i$ | **El dato de la persona $i$.** |
- $\bar y$ | **El promedio de los $n$ datos.** |

## Definición y supuestos
| Manera | Qué se hace | Se reconoce por |
|:--|:--|:--|
| Directa | se parte de lo que se sabe y se llega | "entonces", "se reemplaza" |
| Por el contrario | se prueba "si no B, entonces no A" | "si no fuera así" |
| Al absurdo | se supone falso y sale algo imposible | "supongamos que no" |
| Inducción | vale para el primero, y cada uno arrastra al siguiente | "si vale para $k$" |
| Contraejemplo | un caso basta para derribar un "siempre" | "por ejemplo", para negar |

Los datos son números cualesquiera. No se supone nada más.

## Teorema
### a. Directa
Si a todos se les suma $c$, el promedio sube $c$.
### b. Al absurdo
En todo grupo, alguien tiene el promedio o más.
### c. Por el contrario
Si la varianza es cero, todos los datos son iguales.
### d. Inducción
Con $k$ grupos hay $C_k=\dfrac{k(k-1)}2$ comparaciones de a dos.
### e. Contraejemplo
Es falso que "si la covarianza es cero, las variables son independientes".

## Demostración
**El plan.** Cinco afirmaciones sencillas, una por cada manera. Lo que importa es la forma del argumento.

### 1. Directa
Se escribe la definición y se reordena:
$$\frac{\sum(y_i+c)}n=\frac{\sum y_i+nc}n=\bar y+c$$
**Queda probado (a).**
:::usa sumatorias
La suma se parte, y sumar $c$ una vez por persona es $nc$.
:::
### 2. Al absurdo
Supongamos que todos están **por debajo** del promedio: $y_i<\bar y$. Al sumar, $\sum y_i<n\bar y$. Pero $n\bar y$ **es** $\sum y_i$. Un número no puede ser menor que sí mismo. La suposición no se sostiene. **Queda probado (b).**
:::cuenta Con 2, 4 y 9
El promedio es 5. Tres números menores de 5 suman menos de 15.
:::
### 3. Por el contrario
En lugar de la frase original se prueba "si algún dato es distinto, la varianza no es cero". Si hay dos datos distintos, alguno no es igual al promedio. Su distancia al cuadrado es positiva, las demás son cero o más, y la suma es positiva. **Queda probado (c).**
:::usa si-entonces
"Si A, entonces B" y "si no B, entonces no A" son la misma frase.
:::
### 4. Inducción
**El primero.** Con un grupo no hay nada que comparar: $C_1=\frac{1\cdot0}2=0$. Se cumple.
**El paso.** Supongamos que vale para $k$. Llega un grupo más y se compara con los $k$ que había:
:::anota
$$\n{1}{\frac{k(k-1)}2}+\n{2}{k}=\n{3}{\frac{(k+1)k}2}$$
1 abajo | las de antes
2 abajo | las nuevas
3 abajo | la fórmula con $k+1$
:::
Vale para 1, así que vale para 2. Vale para 2, así que vale para 3. Como fichas de dominó, no queda ninguna en pie. **Queda probado (d).**
:::cuenta De tres a cuatro grupos
$3+3=6$, y $\frac{4\cdot3}2=6$.
:::
### 5. Contraejemplo
$x$ vale $-1$, $0$ o $1$ con la misma probabilidad, y $y=x^2$. La covarianza es $E(x^3)-E(x)E(x^2)=0$. Pero $y$ depende por completo de $x$. Un caso basta. **Queda probado (e).**

## Un ejemplo resuelto
Cómo leer una demostración de esta app:

1. **El enunciado primero.** Qué se supone y a qué se llega. Se prueba con números.
1. **El plan.** Qué manera se usa.
1. **Paso por paso,** preguntando en cada uno: ¿qué regla permite esto?
1. **Dónde se usa cada supuesto.** Si uno no aparece, sobraba. Si se quita, algún paso se cae, y ahí se ve para qué estaba.

:::anota
$$\n{1}{\text{supuestos}}\Rightarrow\text{paso}\Rightarrow\text{paso}\Rightarrow\n{2}{\text{conclusión}}$$
1 abajo | si uno falla, se corta aquí
2 abajo | vale siempre que valga lo primero
:::

**Una simulación no demuestra, pero avisa.** Si el teorema dice una cosa y la simulación otra, hay un error en alguna de las dos.

## Problemas
### Comparaciones entre 9 regiones
¿Cuántas comparaciones de a dos hay entre 9 regiones?
:::respuesta 36 0
Correcto.
:::
:::si 72
Contaste cada par dos veces.
:::
:::si 81
Incluiste a cada región contra sí misma.
:::
:::pista
$9\cdot8/2$.
:::
:::solución
$72/2=36$. Con un límite de 5 % en cada una, casi 2 saldrían significativas por azar.
:::
### Una región más
Con 12 regiones hay 66 comparaciones. ¿Cuántas con 13?
:::respuesta 78 0
Correcto.
:::
:::si 67
La región nueva se compara con las 12, no con una.
:::
:::pista
Es el paso de la inducción.
:::
:::solución
$66+12=78$, y $13\cdot12/2=78$.
:::
### Demostración con ejemplos
Un alumno prueba con diez bases que la mediana siempre es menor que la media, y concluye que es un teorema. ¿Qué respondes?
:::opciones
- Con 1, 8 y 9 la mediana es 8 y la media, 6. Es falso :: Correcto. Un caso contrario basta.
- Que necesita más bases :: Ni un millón de ejemplos demuestra un "siempre".
- Que está demostrado, si las bases son grandes :: El tamaño de cada base no cambia nada.
:::
:::pista
Busca datos con un valor muy bajo.
:::
:::solución
Sus diez bases eran de ingresos, seguramente. Los ejemplos mostraron algo sobre los ingresos, no sobre las medianas.
:::
### Suma de los primeros números
Demuestra por inducción que $1+2+\cdots+n=\dfrac{n(n+1)}2$.
:::pista
Comprueba $n=1$. Después suma $n+1$ a los dos lados.
:::
:::solución
Con $n=1$: $1=\frac{1\cdot2}2$. Si vale para $n$, al sumar $n+1$ queda $\frac{n(n+1)}2+(n+1)=\frac{(n+1)(n+2)}2$, que es la fórmula con $n+1$. Vale para el primero y cada uno arrastra al siguiente.
:::

## Cuándo no vale
- **Una demostración vale tanto como sus supuestos.** El teorema del límite central es cierto, y no se aplica si los datos dependen unos de otros.
- **Suponer lo que se quiere probar** es el error más común. Se esconde en un "es evidente que".
- **En la inducción, sin el primer caso no hay nada.** La segunda ficha no cae si nadie empuja la primera.

## En R
```r
choose(c(8, 9, 12, 13), 2)          # 28 36 66 78
x <- c(-1, 0, 1); y <- x^2
mean(x * y) - mean(x) * mean(y)     # 0, y sin embargo y depende de x
median(c(1, 8, 9)) < mean(c(1, 8, 9))    # FALSE
```

## Para el informe
Las demostraciones no van en un informe. Sí van los supuestos, en palabras que el cliente pueda juzgar.

## Dónde leerlo
- La universidad Mount Royal tiene <a href="https://math.libretexts.org/Courses/Mount_Royal_University/MATH_2101_Abstract_Algebra_I/Chapter_0%3A_Preliminaries/0.0%3A_Introduction_to_proofs" target="_blank" rel="noreferrer">una introducción corta a las maneras de demostrar</a>, con consejos para principiantes. En inglés.
- La universidad Simon Fraser explica <a href="https://www.cs.sfu.ca/~ggbaker/zju/math/proof.html" target="_blank" rel="noreferrer">cuándo conviene cada una</a>. En inglés.

## Explícalo sin mirar
1. Por qué los ejemplos no demuestran.
1. Cómo funciona una demostración al absurdo.
1. Por qué la inducción necesita el primer caso.
:::modelo Cómo funciona una demostración al absurdo.
Se supone que la afirmación es falsa y se sigue el razonamiento hasta que aparece algo imposible, como un número menor que sí mismo. Como cada paso era correcto, lo que está mal es la suposición. Entonces la afirmación es cierta.
- Se empieza suponiendo lo contrario.
- Se llega a algo imposible con pasos correctos.
- La única salida es que la suposición era falsa.
falta | Decir que basta con que la conclusión suene rara.
:::
