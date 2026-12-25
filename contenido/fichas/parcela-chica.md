---
en: inverse size-productivity relationship, measurement error artifact
simbolos: []
alias: [relación inversa entre tamaño y rendimiento, parcelas chicas rinden más, pequeña agricultura productividad, inverse productivity relationship]
preguntas: ["¿De verdad rinden más las parcelas chicas?", "¿Puede un error de medida inventar una relación?"]
respuesta: "Es la idea de que la tierra rinde más en parcelas chicas. Una parte puede ser falsa: si la superficie se mide mal, la relación aparece sola."
formula: |
  $$b=-\frac{\n{1}{e}}{\n{2}{v}+e}$$
  1 arriba | varianza del error al medir
  2 abajo | varianza de los tamaños verdaderos
  lee | la pendiente falsa es menos la varianza del error, entre la de los tamaños más la del error.
figura: parcela-chica
apuesta:
  p: "Todas las parcelas rinden igual. La superficie se declara con errores, a veces el doble y a veces la mitad. ¿Qué se verá en el gráfico?"
  o: ["Que las chicas rinden más", "Que todas rinden igual", "Que las grandes rinden más"]
  x: "Una parcela declarada a la mitad parece chica y también parece rendir el doble. El mismo error hace las dos cosas."
confunde:
  - [error-en-x, "**\"Medir mal solo aplana las relaciones.\"** Es falso aquí, porque la superficie está en los dos lados. En la otra ficha el error va en una sola variable y borra. Aquí va en las dos y dibuja una relación que no existe."]
---
## Notación
Una encuesta anotó la superficie declarada y lo cosechado en cada parcela. Son datos inventados.

Se trabaja con **duplicaciones:** 1 hectárea es el 0, 2 hectáreas son el 1, 4 son el 2, y media hectárea es el $-1$. Es el [[log|logaritmo]] en base 2. Así, un error de "el doble" siempre suma 1.

- $x$ | **Tamaño verdadero,** en duplicaciones. | $0$ o $2$
- $u$ | **Error al declararlo,** en duplicaciones. | $-1$ o $1$
- $v$ | **Varianza** de los tamaños verdaderos. | $1$
- $e$ | **Varianza** del error. | $1$
- $b$ | **Pendiente** del rendimiento según el tamaño declarado. | $-0.5$

## Definición y supuestos
1. **Todas las parcelas rinden igual.** Lo cosechado depende solo del tamaño verdadero.
1. **La cosecha se mide bien.**
1. **El error no depende del tamaño.** Es tan común declarar el doble en una chica como en una grande.

Se calcula el rendimiento como siempre: cosecha entre superficie **declarada.**

## Teorema
La recta que ajusta el rendimiento según el tamaño declarado tiene pendiente
$$b=-\frac{e}{v+e}$$
**Es negativa siempre que haya error,** aunque el tamaño no cambie nada.

## Demostración
**El plan.** Se escribe qué le hace el error al tamaño y qué le hace al rendimiento. Después se calcula la pendiente, que es la covarianza entre la varianza.

### 1. Lo que se declara
El tamaño declarado es $x+u$. Su varianza suma las dos:
$$\operatorname{Var}(x+u)=v+e$$
:::usa covarianza ficha
Si el error no tiene que ver con el tamaño, las varianzas se suman.
:::
:::cuenta Con los datos
$1+1=2$.
:::
### 2. El rendimiento calculado
Si el rendimiento verdadero es siempre $k$, en duplicaciones la cosecha es $k+x$. Al dividir entre lo declarado, los logaritmos se restan:
:::anota
$$(\n{1}{k+x})-(\n{2}{x+u})=k-u$$
1 arriba | la cosecha
2 abajo | la superficie declarada
:::
**El tamaño se fue y quedó el error, con el signo cambiado.**
:::cuenta Una parcela declarada al doble
$u=1$: el rendimiento parece la mitad.
:::
### 3. La covarianza
Se mueven juntos el tamaño declarado, $x+u$, y el rendimiento, $k-u$. Lo único que tienen en común es $u$:
$$\operatorname{Cov}(x+u,\;k-u)=-e$$
:::cuenta Con los datos
$-1$.
:::
### 4. La pendiente
:::usa recta ficha
La pendiente es la covarianza dividida entre la varianza de lo que está en el eje de abajo.
:::
$$b=\frac{-e}{v+e}$$
**Queda probado.**
:::cuenta Con los datos
$\frac{-1}{1+1}=-0.5$.
:::

## Un ejemplo resuelto
Cuatro parcelas, todas de 1000 kilos por hectárea:

| Tamaño verdadero | Cosecha | Declara | Rendimiento calculado |
|--:|--:|--:|--:|
| 1 ha | 1000 kg | 0.5 ha | 2000 |
| 1 ha | 1000 kg | 2 ha | 500 |
| 4 ha | 4000 kg | 2 ha | 2000 |
| 4 ha | 4000 kg | 8 ha | 500 |

La más chica rinde 2000 y la más grande, 500. Con pendiente $-0.5$, cada vez que el tamaño declarado se duplica, el rendimiento se multiplica por
:::anota
$$\n{1}{2^{-0.5}}=0.71$$
1 abajo | baja 29 %
:::
**Un informe diría que la pequeña agricultura es cuatro veces más productiva, y las cuatro rinden igual.**

**Un caso real.** En Uganda se midió el maíz de las mismas parcelas de tres maneras. Según los agricultores, 1826 kilos por hectárea. Con un cuadrado cosechado y pesado, 728. Cosechando la parcela entera, 676. Lo declarado casi no se parecía a lo pesado, parcela por parcela, y las cifras más absurdas venían de las más chicas. Los autores dicen que la relación clásica puede ser un efecto de medir mal.

## Problemas
### Pendiente inventada
La varianza de los tamaños es 3 y la del error es 1, en duplicaciones. ¿Qué pendiente aparece aunque todas rindan igual?
:::respuesta -0.25
Correcto.
:::
:::si -0.33
Dividiste entre 3. En lo declarado se suman las dos varianzas.
:::
:::si 0.25
Falta el signo: el rendimiento parece bajar.
:::
:::pista
$-1/(3+1)$.
:::
:::solución
$$-\frac{1}{3+1}=-0.25$$
:::
### Rendimiento aparente
Una parcela de 0.4 hectáreas produce 480 kilos. El agricultor declara 0.3. ¿Qué rendimiento por hectárea se calcula?
:::respuesta 1600
Correcto. El verdadero es 1200.
:::
:::si 1200
Ese es el verdadero, con 0.4.
:::
:::si 144
Multiplicaste. El rendimiento divide.
:::
:::pista
$480/0.3$.
:::
:::solución
$$\frac{480}{0.3}=1600$$
:::
### Pendiente que queda
Un estudio encuentra una pendiente de $-0.30$. Con visitas de control se sabe que el error solo produce $-0.20$. Si las dos partes se suman, ¿cuánto queda por explicar?
:::respuesta -0.1
Correcto. Una parte puede ser verdadera: más mano de obra por hectárea, mejor suelo.
:::
:::si -0.5
Sumaste. El error ya está dentro de la pendiente encontrada.
:::
:::si 0.1
Falta el signo.
:::
:::pista
$-0.30-(-0.20)$.
:::
:::solución
$$-0.30+0.20=-0.10$$
:::
### Qué medir mejor
Hay dinero para mejorar una sola cosa en la próxima encuesta. ¿Qué conviene para saber si las chicas rinden más?
:::opciones
- Medir la superficie con GPS y la cosecha pesando un cuadrado :: Correcto. Los errores de una ya no aparecen en la otra.
- Duplicar la muestra, con lo declarado :: La relación falsa saldría con más precisión.
- Preguntar dos veces la superficie :: Quien la sabe mal la repite igual.
:::
:::pista
¿El problema es de azar o de medida?
:::
:::solución
La primera. Las dos mediciones van juntas: si solo se corrige la superficie, queda el error de la cosecha.
:::

## Cuándo no vale
- **El error depende del tamaño.** Es lo común: en las chicas se declara de más y en las grandes, de menos. Ese patrón empuja al revés. Está en [[medir-parcela|superficie y rendimiento]].
- **La cosecha también se redondea.** Decir "un saco" en una parcela muy chica la hace parecer muy productiva.
- **Decir que la relación es toda falsa.** Puede haber una parte verdadera. Se sabe midiendo.
- **Otros cocientes.** Pasa igual con gasto por persona según el tamaño del hogar, o ventas por trabajador según el tamaño de la empresa.

## En R
```r
real <- c(1, 1, 4, 4); declara <- c(0.5, 2, 2, 8); kilos <- 1000 * real
coef(lm(log2(kilos / declara) ~ log2(declara)))[2]             # -0.5
set.seed(1); x <- rnorm(1e5, 0, sqrt(3)); u <- rnorm(1e5)
round(coef(lm(I(10 - u) ~ I(x + u)))[2], 2)                    # -0.25
```

## Para el informe
:::anota
"Con lo declarado, {1:el rendimiento baja 29 % cada vez que se duplica la superficie}. {2:Con GPS y cosecha pesada, la baja es de 5 %}. {3:La mayor parte de la relación venía de la medición}."
1 arriba | lo que se veía
2 abajo | lo que queda
3 abajo | la conclusión
:::

## Dónde leerlo
- <a href="https://web.stanford.edu/~mburke/papers/lobell_et_al_AJAE_2019.pdf" target="_blank" rel="noreferrer">Lobell y otros, rendimiento del maíz en Uganda, 2019</a>, abierto, en inglés. Lo declarado, lo pesado y lo visto desde un satélite.

## Explícalo sin mirar
1. Por qué un error en la superficie aparece dos veces.
1. Qué pasa con la pendiente si no hay error.
1. Por qué una muestra más grande no ayuda.
1. En qué otro cociente pasa lo mismo.
:::modelo Por qué un error en la superficie aparece dos veces.
La superficie está en el eje de abajo y también dentro del rendimiento, que divide entre ella.
- Si alguien declara la mitad, su punto se corre a la izquierda, como parcela chica.
- Con la misma cosecha y la mitad de tierra, su rendimiento sale el doble y el punto sube.
- Muchos puntos así forman una bajada.
falta | Que quien declara el doble hace lo contrario: su punto va a la derecha y abajo.
:::
