---
en: how to read a formula
simbolos: []
alias: [leer una fórmula, orden de operaciones, jerarquía de operaciones, cómo se lee una ecuación, order of operations]
preguntas: ["¿Por dónde empiezo a leer una fórmula larga?", "¿Qué se calcula primero?"]
respuesta: "Una fórmula se lee por partes: qué da, qué piezas grandes tiene y qué pasa con cada una si crece. Se entiende al ponerle números fáciles."
formula: |
  $$\sqrt{\n{1}{\Bigl(1-\frac{20}{100}\Bigr)}\,\n{2}{\frac{25}{20}}}=\n{3}{1}$$
  1 arriba | primera pieza: 0.8
  2 arriba | segunda pieza: 1.25
  3 abajo | se multiplican y se saca la raíz
  lee | la raíz de cero punto ocho por uno punto veinticinco es uno.
figura: leer-formula
confunde:
  - [sumatorias, "Esa ficha explica un signo que manda a repetir una suma. Aquí se lee la fórmula completa que lo contiene."]
---
## La idea
Nadie lee una fórmula de izquierda a derecha como un texto. Se lee en cuatro pasadas:

1. **Qué da.** Lo que está solo a un lado del igual. Un error, un promedio, una cantidad de personas.
1. **Qué piezas grandes tiene.** Una fracción, una raíz, dos factores. Todavía sin mirar adentro.
1. **Qué hace cada pieza al crecer.** Lo que está arriba en una fracción empuja el resultado hacia arriba. Lo de abajo, hacia abajo.
1. **Con números fáciles.** Se reemplaza cada letra y se hace la cuenta una vez.

:::anota
$$\n{1}{\text{error}}=\sqrt{\n{2}{\Bigl(1-\frac nN\Bigr)}\frac{\n{3}{S^2}}{\n{4}{n}}}$$
1 abajo | lo que da
2 arriba | corrige si la población es chica
3 arriba | si la gente varía más, sube
4 abajo | con más casos, baja
:::

**El orden de las cuentas** es siempre el mismo:
1. Lo que está entre paréntesis.
1. Potencias y raíces.
1. Multiplicaciones y divisiones.
1. Sumas y restas.

La raya de una fracción y el techo de una raíz **también son paréntesis**, aunque no se dibujen: primero se resuelve todo lo de arriba, todo lo de abajo o todo lo de adentro.

## Un ejemplo resuelto
Una comunidad de $N=100$ familias, una muestra de $n=20$ y una varianza de $S^2=25$:

| Pasada | Cuenta | Va quedando |
|:--|:--|:--|
| El paréntesis | $1-20/100$ | $\sqrt{0.8\cdot25/20}$ |
| La fracción | $25/20$ | $\sqrt{0.8\cdot1.25}$ |
| El producto | $0.8\cdot1.25$ | $\sqrt1$ |
| La raíz | $\sqrt1$ | $1$ |

:::anota
$$\n{1}{0.8}\cdot\n{2}{1.25}=1$$
1 abajo | falta 80 % de las familias por ver
2 abajo | lo que variaría si fueran muchísimas
:::

**La prueba de los extremos** ayuda a entender. Si se entrevista a las 100 familias, el paréntesis vale 0 y el error también. Tiene que ser así: ya no queda nadie por ver.

## Problemas
### Error con una población chica
Calcula $\sqrt{\left(1-\frac{30}{120}\right)\frac{48}{4}}$.
:::respuesta 3 0.01
Correcto.
:::
:::si 3.46
Dejaste fuera el paréntesis, que vale 0.75.
:::
:::si 9
Falta la raíz.
:::
:::pista
El paréntesis es 0.75 y la fracción, 12.
:::
:::solución
$\sqrt{0.75\cdot12}=\sqrt9=3$.
:::
### Orden de las cuentas
¿Cuánto es $5+3\cdot2^2$?
:::respuesta 17 0
Correcto.
:::
:::si 32
Sumaste 5 y 3 antes de multiplicar.
:::
:::si 41
Multiplicaste 3 por 2 antes de elevar al cuadrado.
:::
:::pista
Primero la potencia, después el producto, al final la suma.
:::
:::solución
$2^2=4$, $3\cdot4=12$ y $5+12=17$.
:::
### Efecto de cada letra
En $\text{margen}=1.96\sqrt{p(1-p)/n}$, ¿qué hace el margen si $n$ crece y lo demás queda igual?
:::opciones
- Baja, porque $n$ divide :: Correcto. Está abajo en la fracción, y la raíz no cambia la dirección.
- Sube, porque hay más datos :: Más datos bajan la duda. En la fórmula se ve porque $n$ está abajo.
- No cambia, porque $n$ está dentro de la raíz :: La raíz frena el cambio, no lo quita.
:::
:::pista
¿Está arriba o abajo en la fracción?
:::
:::solución
Baja, y cada vez menos. Con cuatro veces más casos, el margen queda en la mitad.
:::

## Cuándo no vale
- **Una letra no siempre es la misma cosa.** $p$ es un porcentaje en una ficha y un valor de probabilidad en otra. Se mira la notación de cada una.
- **Entender la fórmula no dice si corresponde usarla.** Eso está en los supuestos.
- **En una calculadora o en una hoja de cálculo** los paréntesis invisibles hay que escribirlos: `(a+b)/(c+d)`.

## En R
```r
sqrt((1 - 20/100) * 25/20)    # 1
sqrt((1 - 30/120) * 48/4)     # 3
5 + 3 * 2^2                   # 17
```

## Para el informe
"El margen de error es de 3 puntos." La fórmula va en la nota metodológica, con cada letra explicada.

## Dónde leerlo
La universidad de Columbia Británica tiene <a href="https://wiki.ubc.ca/Course:MATH110/Archive/2010-2011/002/Notes/Reading/HowToReadMathTexts" target="_blank" rel="noreferrer">consejos cortos para leer textos de matemática</a>: qué preguntarse ante una definición y ante un teorema. En inglés.
