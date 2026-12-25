---
en: Mantel-Haenszel common odds ratio
simbolos: ["OR_k", "OR_MH", "w_k"]
alias: [Mantel-Haenszel, razón común, razón de momios común, common odds ratio, análisis estratificado, ajuste por estratos, RR ajustado, razón ajustada, confusión, factor de confusión, confounding]
preguntas: ["Los expuestos son mayores que los demás. ¿Cómo quito el efecto de la edad?", "¿Cómo junto varias tablas de dos por dos?"]
respuesta: "Se hace una tabla para cada grupo de edad y se juntan sus razones con un promedio que pesa más a las tablas con más información."
formula: |
  $$\text{OR}_{MH}=\frac{\sum_k\n{1}{a_kd_k}/\n{3}{n_k}}{\sum_k\n{2}{b_kc_k}/n_k}$$
  1 arriba | lo que apunta a que daña
  2 abajo | lo que apunta a que protege
  3 arriba | personas de ese grupo
  lee | la razón común es la suma de a por d entre n en cada grupo, dividida entre la suma de b por c entre n.
figura: mantel-haenszel
apuesta:
  p: "Entre los mayores la razón de momios es 2 y entre los menores es 2.45. ¿Cuánto puede salir si se juntan las dos tablas en una?"
  o: ["Más de 5", "Entre 2 y 2.45", "Menos de 2"]
  x: "La tabla junta mezcla el efecto con la edad. Si los expuestos son mayores y los mayores enferman más, la razón se infla."
confunde:
  - [item-sesgado, "Usa la misma fórmula para otra pregunta: si un ítem de una prueba funciona distinto en dos grupos con el mismo puntaje."]
  - [ajuste-edad, "Allí se ajusta una tasa con los pesos de una población estándar. Aquí se ajusta una comparación, con pesos que salen de los datos."]
  - [interaccion, "Si las razones de los grupos son muy distintas, una sola cifra las esconde. Se informan por separado."]
---
## Notación
Leña y enfermedad respiratoria en 570 adultos. Son datos inventados.

| | Con leña: enfermos | sanos | Sin leña: enfermos | sanos | Razón de momios |
|:--|--:|--:|--:|--:|--:|
| 60 años o más | 40 | 40 | 20 | 40 | 2.00 |
| Menos de 60 | 6 | 44 | 20 | 360 | 2.45 |
| Todos juntos | 46 | 84 | 40 | 400 | **5.48** |

- $k$ | **El grupo de edad.** Se le llama estrato. | $2$ estratos
- $a_k,\,b_k$ | **Expuestos** enfermos y sanos del estrato $k$. | $40$ y $40$
- $c_k,\,d_k$ | **No expuestos** enfermos y sanos. | $20$ y $40$
- $\text{OR}_k$ | **La razón de momios del estrato $k$.** | $2.00$ y $2.45$
- $w_k$ | **El peso del estrato:** $b_kc_k/n_k$. | $5.71$ y $2.05$

### Símbolos de fichas anteriores
- $n_k$ | **Las personas del estrato.** | $140$ y $430$
- $\text{OR}$ | **La razón de momios** de una tabla: $ad/(bc)$. |
- $\text{RR}$ | **El riesgo relativo.** |

## Definición y supuestos
La edad **confunde** cuando los expuestos tienen otra edad que los demás y la edad cambia el riesgo por su cuenta. Aquí 80 de los 130 que usan leña tienen 60 años o más. De los que no la usan, 60 de 440.

Separar por edad compara a cada persona con otras de su edad. Queda una razón por estrato, y falta juntarlas en una.

1. **La razón es más o menos la misma en todos los estratos.** Lo que se estima es ese valor común.
1. **El estrato se define con algo anterior a la exposición.**
1. **Dentro de un estrato,** los expuestos y los demás se parecen en lo que importa.

## Teorema
### a. Es un promedio con pesos
:::anota
$$\text{OR}_{MH}=\frac{\sum_kw_k\,\text{OR}_k}{\sum_kw_k},\qquad\n{1}{w_k=\frac{b_kc_k}{n_k}}$$
1 abajo | el peso
:::
### b. Queda entre la menor y la mayor
$\text{OR}_{MH}$ nunca sale del rango de las razones de los estratos.
### c. Si todas son iguales, da esa
Si $\text{OR}_k=\psi$ en todos los estratos, entonces $\text{OR}_{MH}=\psi$. La tabla junta puede dar otra cosa.

## Demostración
**El plan.** Se multiplica y divide el término de arriba por lo que lo convierte en una razón de momios. Lo demás es una propiedad de todo promedio.

### 1. Aparece el peso
En cada estrato con $b_kc_k>0$:
:::anota
$$\frac{a_kd_k}{n_k}=\n{1}{\frac{b_kc_k}{n_k}}\cdot\n{2}{\frac{a_kd_k}{b_kc_k}}=w_k\,\text{OR}_k$$
1 arriba | el peso
2 abajo | la razón del estrato
:::
Se suma en todos los estratos y se divide entre $\sum w_k$. **Queda probado (a).**
:::cuenta Con los dos estratos
Arriba: $40\cdot40/140+6\cdot360/430=11.43+5.02=16.45$. Abajo: $40\cdot20/140+44\cdot20/430=5.71+2.05=7.76$. La razón es 2.12.
:::
### 2. Entre los extremos
Los pesos son positivos. Si se cambia cada $\text{OR}_k$ por la mayor, el promedio no baja, y da justamente la mayor. Con la menor ocurre al revés. **Queda probado (b).**
### 3. Todas iguales
Si la menor y la mayor son $\psi$, el promedio está entre $\psi$ y $\psi$. **Queda probado (c).** La tabla junta no es un promedio de las razones: suma las celdas antes de dividir. Por eso puede salirse del rango, como el 5.48 de la tabla.

## Un ejemplo resuelto
**Sin separar,** la leña multiplica los momios de enfermar por 5.5. Separando por edad, por 2.1.

:::anota
$$\frac{\n{1}{11.43}+\n{2}{5.02}}{5.71+2.05}=\frac{16.45}{7.76}=2.12$$
1 arriba | 60 o más
2 abajo | menos de 60
:::

El intervalo, calculado en R, va de 1.2 a 3.7. No incluye el 5.5.

**Qué pasó con la diferencia.** Más de la mitad de la relación que se veía era la edad. Los mayores cocinan más con leña y también enferman más, con leña o sin ella.

**Con riesgos en vez de momios** hay una versión igual. Si $m_{1k}$ y $m_{0k}$ son los expuestos y los no expuestos del estrato:
:::anota
$$\text{RR}_{MH}=\frac{\sum_ka_k\,\n{1}{m_{0k}}/n_k}{\sum_kc_k\,\n{2}{m_{1k}}/n_k}$$
1 arriba | el total del otro grupo
2 abajo | y al revés
:::
Con los mismos datos da 1.63.

## Problemas
### Razón común con dos tablas
En el estrato 1 hay 100 personas: 20 expuestos enfermos, 30 expuestos sanos, 10 no expuestos enfermos y 40 no expuestos sanos. En el estrato 2 hay 200: 10, 40, 30 y 120, en el mismo orden. ¿Cuánto vale la razón de Mantel-Haenszel?
:::respuesta 1.56 0.01
Correcto.
:::
:::si 1.83
Ese es el promedio simple de 2.67 y 1. Los estratos no pesan lo mismo.
:::
:::si 1.71
Esa es la razón de la tabla junta, sin separar.
:::
:::pista
Arriba, $20\cdot40/100+10\cdot120/200$.
:::
:::solución
Arriba: $8+6=14$. Abajo: $30\cdot10/100+40\cdot30/200=3+6=9$. La razón es 1.56.
:::
### Riesgo relativo común
En hogares urbanos se enferman 12 de 40 expuestos y 6 de 60 no expuestos. En los rurales, 5 de 100 y 4 de 200. ¿Cuál es el riesgo relativo común?
:::respuesta 2.82 0.02 veces
Correcto. Queda entre 3 y 2.5.
:::
:::si 3.16
Ese es el de la tabla junta: 17 de 140 contra 10 de 260.
:::
:::si 2.75
Ese es el promedio simple de 3 y 2.5.
:::
:::pista
Arriba, $12\cdot60/100+5\cdot200/300$.
:::
:::solución
Arriba: $7.2+3.33=10.53$. Abajo: $6\cdot40/100+4\cdot100/300=2.4+1.33=3.73$. La división da 2.82.
:::
### Razones que se contradicen
Un curso se relaciona con más empleo en la ciudad, con una razón de momios de 3.8, y con menos en el campo, con 0.5. Los dos intervalos dejan fuera al 1. La razón común es 1.3. ¿Qué se informa?
:::opciones
- Las dos por separado :: Correcto. No hay un valor común que estimar, y el 1.3 no describe a ningún grupo.
- La razón común, 1.3, porque resume todo :: Esconde que en el campo la relación es la contraria.
- La de la tabla junta, porque usa más datos :: Mezcla además la diferencia entre ciudad y campo.
:::
:::pista
El primer supuesto pide razones parecidas.
:::
:::solución
Cuando los estratos difieren, esa diferencia es el resultado. Se dice en qué grupo ayuda y en cuál no: [[interaccion-escala]].
:::
### Estrato sin expuestos
Demuestra que un estrato donde nadie estuvo expuesto no cambia $\text{OR}_{MH}$, y di por qué es razonable.
:::pista
¿Cuánto valen $a_k$ y $b_k$ ahí?
:::
:::solución
Si nadie estuvo expuesto, $a_k=0$ y $b_k=0$. El término de arriba es $a_kd_k/n_k=0$ y el de abajo $b_kc_k/n_k=0$. No suma en ningún lado, así que la razón queda igual. Es razonable: en ese estrato no hay con quién comparar. En la tabla junta, en cambio, esas personas sí entran y pueden cambiar el resultado.
:::

## Cuándo no vale
- **Con estratos que se contradicen,** la cifra común no describe a nadie.
- **Con muchos factores a la vez** quedan estratos casi vacíos. Se usa una regresión logística.
- **Solo quita lo que se usó para separar.** Lo que no se midió sigue adentro: [[no-medido]].
- **No se separa por algo que la exposición causa,** porque borra parte del efecto: [[malos]].
- **No hay prueba que diga si un factor confunde.** Se compara la cifra junta con la separada y se juzga si la diferencia importa.
- **Para juntar estudios con muy pocos casos** se usa la misma fórmula: [[sucesos-raros-meta]].

## En R
```r
x <- array(c(40, 20, 40, 40,  6, 20, 44, 360), c(2, 2, 2),
           list(lena = c("sí", "no"), enfermo = c("sí", "no"), edad = c("60 o más", "menos de 60")))
mantelhaen.test(x, correct = FALSE)      # razón común 2.12, de 1.20 a 3.75
sum(x[1,1,] * colSums(x[2,,]) / apply(x, 3, sum)) /
  sum(x[2,1,] * colSums(x[1,,]) / apply(x, 3, sum))      # riesgo relativo común, 1.63
```

## Para el informe
"Quienes cocinan con leña son mayores. Al comparar personas del mismo grupo de edad, la razón de momios baja de 5.5 a 2.1 (IC 95 %: 1.2 a 3.7)."

## Dónde leerlo
<a href="https://www.sjsu.edu/faculty/gerstman/StatPrimer/stratified.PDF" target="_blank" rel="noreferrer">Gerstman</a>, de la Universidad Estatal de San José, compara tres situaciones: sin confusión, con confusión y con efectos distintos por grupo. En inglés.

## Explícalo sin mirar
1. Por qué la tabla junta puede dar más que cualquiera de los estratos.
1. Qué pesa más en el promedio.
1. Cuándo no conviene informar una sola razón.
:::modelo Por qué la tabla junta puede dar más que cualquiera de los estratos.
La tabla junta compara a los expuestos con todos los demás, sin mirar la edad. Si los expuestos son mayores y los mayores enferman más, una parte de la diferencia es de la edad y se suma a la de la exposición. Dentro de cada estrato las edades son parecidas y esa parte desaparece.
- Los expuestos y los demás tienen edades distintas.
- La edad cambia el riesgo por su cuenta.
- La tabla junta no es un promedio de las razones.
falta | Que separar solo quita la edad, no otros factores.
:::
