---
en: gap between groups, digital divide
simbolos: ["p_1", "p_2", "θ"]
alias: [brecha digital, brecha urbano rural, brecha entre grupos, diferencia en puntos o en veces, digital divide, brecha de género en acceso, cierre de una brecha]
preguntas: ["¿La brecha se está cerrando?", "¿La brecha se dice en puntos o en veces?"]
respuesta: "Una brecha se puede decir en puntos, en veces los que tienen o en veces los que no tienen. Las tres pueden moverse en direcciones distintas con los mismos datos."
formula: |
  $$\theta=\frac{\n{1}{p_1/(1-p_1)}}{\n{2}{p_2/(1-p_2)}}$$
  1 arriba | en la ciudad: los que tienen por cada uno que no
  2 abajo | lo mismo en el campo
  lee | teta es la razón de momios: tienen por cada uno que no tiene, en la ciudad entre el campo.
figura: brecha-grupos
apuesta:
  p: "Tienen internet el 50 % en la ciudad y el 10 % en el campo. Años después, el 90 % y el 50 %. ¿Bajó la brecha?"
  o: ["Depende de cómo se mida", "Sí", "No"]
  x: "En puntos es igual, 40 y 40. En veces los que tienen, bajó de 5 a 1.8. En veces los que no tienen, subió de 1.8 a 5."
confunde:
  - [dos-proporciones, "**\"Si la razón baja, la brecha se cierra.\"** Es falso: la razón baja sola cuando los dos grupos se acercan al 100 %. En la otra ficha se ve si dos porcentajes difieren más de lo que da el azar. Aquí, en qué unidades se dice cuánto difieren."]
---
## Notación
Un servicio que tienen el 75 % de los hogares de la ciudad y el 25 % de los del campo. Son datos inventados.

- $p_1$ | **Parte que lo tiene** en el grupo con más. | $0.75$
- $p_2$ | **Parte que lo tiene** en el grupo con menos. | $0.25$
- $D$ | **Diferencia:** $p_1-p_2$. | $0.50$, o 50 puntos
- $m$ | **Momios** del grupo con menos: los que tienen por cada uno que no tiene, $p_2/(1-p_2)$. | $\frac{0.25}{0.75}=\frac13$
- $\theta$ | **Razón de momios.** Los momios de un grupo entre los del otro. | $\frac{3}{1/3}=9$

## Definición y supuestos
1. Los dos grupos se miden en la misma fecha y con la misma pregunta.
1. $p_1>p_2$, y ninguno es 0 ni 1. Entonces $\theta>1$.
1. Para (b) y (c), $\theta$ no cambia mientras el servicio se extiende. Es un supuesto, sirve de punto de comparación: **la ventaja sigue igual y solo avanza el servicio.**

Las tres maneras de decir la brecha son:

- **En puntos:** $p_1-p_2$.
- **En veces los que tienen:** $p_1/p_2$.
- **En veces los que no tienen:** $(1-p_2)/(1-p_1)$.

## Teorema
### a. En puntos da igual quién se cuente
La diferencia entre los que tienen es la misma que entre los que no tienen.
### b. Las dos razones van al revés
Si $\theta$ es fija y el servicio crece, la razón de los que tienen baja de $\theta$ a $1$. La de los que no tienen sube de $1$ a $\theta$.
### c. En puntos sube y después baja
:::anota
$$D\le\n{1}{\frac{\sqrt\theta-1}{\sqrt\theta+1}}$$
1 abajo | se alcanza cuando $p_1+p_2=1$
:::

## Demostración
**El plan.** Se escriben los dos porcentajes con los momios $m$ del grupo con menos. Así el avance del servicio es una sola letra que crece, y se mira qué hace cada medida.

### 1. La diferencia
$$(1-p_2)-(1-p_1)=p_1-p_2$$
**Queda probado (a).**
:::usa dos-proporciones ficha
La diferencia de dos porcentajes. Los que no tienen son 1 menos los que tienen.
:::
:::cuenta Con los datos
$0.75-0.25=0.50$ y $\;0.75-0.25=0.50$ otra vez: no tienen el 75 % del campo y el 25 % de la ciudad.
:::
### 2. Todo con una letra
Los momios del campo son $m$ y los de la ciudad, $\theta m$. De los momios se vuelve al porcentaje dividiendo entre uno más ellos mismos:
$$p_2=\frac{m}{1+m}\qquad p_1=\frac{\theta m}{1+\theta m}$$
Cuando el servicio se extiende, $m$ crece.
:::cuenta Con los datos
$\frac{1/3}{4/3}=0.25$ y $\frac{3}{4}=0.75$.
:::
### 3. Las dos razones
Se dividen y se separa la parte que cambia:
$$\frac{p_1}{p_2}=1+\frac{\theta-1}{1+\theta m}$$
$$\frac{1-p_2}{1-p_1}=\theta-\frac{\theta-1}{1+m}$$
En las dos, lo que está en la fracción se achica cuando $m$ crece. Por eso la primera baja hacia $1$ y la segunda sube hacia $\theta$. **Queda probado (b).**
:::cuenta Con los datos
$1+\frac{8}{1+3}=3$ y $9-\frac{8}{4/3}=3$. En este punto las dos coinciden.
:::
### 4. El punto más alto
Se restan los dos porcentajes y se divide arriba y abajo entre $m$:
$$D=\frac{\theta-1}{\frac1m+\theta m+1+\theta}$$
Un cuadrado nunca es negativo, así que $\left(\sqrt{\tfrac1m}-\sqrt{\theta m}\right)^2\ge0$. Al abrirlo queda $\frac1m+\theta m\ge2\sqrt\theta$. El denominador es, como mínimo, $(1+\sqrt\theta)^2$:
$$D\le\frac{\theta-1}{(1+\sqrt\theta)^2}=\frac{\sqrt\theta-1}{\sqrt\theta+1}$$
Es igual cuando $m=1/\sqrt\theta$. Ahí $p_2=\frac{1}{1+\sqrt\theta}$ y $p_1=\frac{\sqrt\theta}{1+\sqrt\theta}$, que suman 1. **Queda probado (c).**
:::usa varianzas ficha
La misma razón por la que una varianza nunca es negativa: suma cuadrados.
:::
:::cuenta Con los datos
$\frac{3-1}{3+1}=0.50$. Con $\theta=9$, la brecha más grande posible es de 50 puntos. Es la de este ejemplo, porque $0.75+0.25=1$.
:::

## Un ejemplo resuelto
Un servicio se extiende y la ventaja de la ciudad no cambia: $\theta=9$ siempre. Son datos inventados.

| Año | Ciudad | Campo | Puntos | Veces los que tienen | Veces los que no |
|:--|--:|--:|--:|--:|--:|
| 1 | 50 % | 10 % | 40 | 5.0 | 1.8 |
| 6 | 75 % | 25 % | 50 | 3.0 | 3.0 |
| 12 | 90 % | 50 % | 40 | 1.8 | 5.0 |

**Con la misma tabla salen tres titulares:** "la brecha es la misma", "la brecha bajó a la tercera parte" y "la brecha casi se triplicó". Ninguno miente. A todos les falta decir en qué se mide.

**Con datos reales.** Tenían internet en casa, en el segundo trimestre de cada año, según el INEI:

| | Lima | Área rural | Puntos | Veces los que tienen | Veces los que no |
|:--|--:|--:|--:|--:|--:|
| 2024 | 79.2 % | 20.5 % | 58.7 | 3.9 | 3.8 |
| 2025 | 80.5 % | 23.6 % | 56.9 | 3.4 | 3.9 |

Bajó en puntos y en veces los que tienen. Subió un poco en veces los que no tienen. **Lo más claro es dar los dos porcentajes y la diferencia en puntos.** El que lee puede hacer lo demás.

## Problemas
### Brecha en puntos
Tienen computadora el 62 % de los estudiantes de colegios privados y el 27 % de los de públicos. ¿De cuántos puntos es la brecha?
:::respuesta 35
Correcto.
:::
:::si 2.3
Es la razón: cuántas veces es un porcentaje respecto del otro.
:::
:::si 44.5
Es el promedio de los dos.
:::
:::pista
Es una resta.
:::
:::solución
$$62-27=35$$
:::
### Los que no tienen
Tienen agua en casa el 95 % en la capital y el 80 % en una provincia. ¿Cuántas veces más grande es la parte sin agua en la provincia?
:::respuesta 4
Correcto. En veces los que tienen sería 1.19, y la brecha parecería nada.
:::
:::si 1.19
Dividiste los que tienen. Se pide sobre los que no tienen.
:::
:::si 15
Son los puntos de diferencia.
:::
:::pista
No tienen agua el 5 % y el 20 %.
:::
:::solución
$$\frac{100-80}{100-95}=\frac{20}{5}=4$$
:::
### Razón de momios
Usa la banca por celular el 80 % de los jóvenes y el 50 % de los mayores. ¿Cuánto vale la razón de momios?
:::respuesta 4
Correcto.
:::
:::si 1.6
Es la razón de los porcentajes. Primero se pasa cada uno a momios.
:::
:::si 2.5
Es la razón de los que no usan: 50 entre 20.
:::
:::pista
Los momios de los jóvenes son $0.8/0.2$.
:::
:::solución
$$\frac{0.8/0.2}{0.5/0.5}=\frac{4}{1}=4$$
:::
### Brecha más grande
Con una razón de momios de 16 que no cambia, ¿a cuántos puntos llega la brecha en su momento más alto?
:::respuesta 60
Correcto. Ocurre con 80 % y 20 %.
:::
:::si 88.2
Usaste 16 en lugar de su raíz.
:::
:::si 0.6
Es la parte. En puntos se multiplica por 100.
:::
:::pista
La raíz de 16 es 4.
:::
:::solución
$$\frac{4-1}{4+1}=0.60$$
:::
### Un programa para el campo
En tres años el campo pasó de 5 % a 15 % y la ciudad, de 40 % a 60 %. El informe dice "la brecha se cerró, porque la razón bajó de 8 a 4". ¿Qué le falta?
:::opciones
- Decir que en puntos subió de 35 a 45 :: Correcto. Los dos datos son ciertos y el lector necesita los dos. La razón de momios también bajó, de 12.7 a 8.5: el campo avanzó más de lo que da solo la extensión del servicio.
- Nada, la razón es la medida correcta :: Es una de tres. Con la diferencia en puntos el titular sería el contrario.
- Decir que la brecha subió y ya :: Sería cambiar un titular a medias por otro.
:::
:::pista
Haz las dos restas.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La ventaja también cambia.** El teorema supone $\theta$ fija. Con datos reales se calcula en cada fecha, y así se ve si la ventaja cambió o si solo avanzó el servicio.
- **Un grupo está en 0 o en 100.** No hay razón de momios.
- **La muestra es chica.** Un cambio de dos puntos puede ser azar. Va con su intervalo.
- **Tener no es usar.** Un hogar con internet lento y un solo celular cuenta como que tiene.

## En R
```r
brecha <- function(p1, p2) c(puntos = 100 * (p1 - p2), tienen = p1 / p2, no_tienen = (1 - p2) / (1 - p1), momios = p1 / (1 - p1) / (p2 / (1 - p2)))
round(rbind(brecha(.5, .1), brecha(.75, .25), brecha(.9, .5)), 1)     # 40 50 40; 5 3 1.8; 1.8 3 5; 9 9 9
round(rbind(a2024 = brecha(.792, .205), a2025 = brecha(.805, .236)), 1)   # 58.7 3.9 3.8 14.8; 56.9 3.4 3.9 13.4
100 * (sqrt(c(9, 16)) - 1) / (sqrt(c(9, 16)) + 1)                     # 50 60
```

## Para el informe
:::anota
"En 2025 tenía internet {1:el 80.5 % de los hogares de Lima y el 23.6 % de los rurales}. {2:La diferencia es de 56.9 puntos, 1.8 menos que en 2024}. {3:Por cada hogar sin internet de cada 100 en Lima hay casi 4 en el área rural}."
1 arriba | primero los dos porcentajes
2 abajo | la brecha en puntos, con su cambio
3 abajo | la otra mirada, dicha en palabras
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/boletines/informetecnico_tics_iit25.pdf" target="_blank" rel="noreferrer">Las tecnologías de información en los hogares, INEI (2025)</a>, abierto y en español. De ahí salen los datos de Lima y del área rural, que son preliminares.

## Explícalo sin mirar
1. Las tres maneras de decir una brecha.
1. Por qué las dos razones van al revés.
1. En qué momento la brecha en puntos es más grande.
1. Qué poner en un informe.
:::modelo Por qué las dos razones van al revés.
Con la misma ventaja, cuando un servicio llega a casi todos, los dos porcentajes se parecen y su razón se acerca a uno.
- Los que quedan sin el servicio son pocos en los dos grupos.
- Entre esos pocos, el grupo con menos pesa cada vez más.
- Por eso una razón baja y la otra sube con los mismos datos.
falta | Decir que en puntos da igual contar a los que tienen o a los que no.
:::
