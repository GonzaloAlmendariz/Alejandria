---
en: Laspeyres, Paasche and Fisher price indices
simbolos: ["p_0", "q_0", "I_L", "I_P", "I_F"]
alias: [índice de precios, Laspeyres, Paasche, Fisher, IPC, índice de precios al consumidor, inflación, canasta, price index]
preguntas: ["¿Cómo se resume en un número el alza de muchos precios?", "¿Por qué la inflación oficial no se parece a la de mi casa?"]
respuesta: "Se elige una canasta y se mira cuánto cuesta en dos momentos. Lo que cambia entre un índice y otro es de qué momento se toma la canasta."
formula: |
  $$I_L=\frac{\sum\n{1}{p_1}\,\n{2}{q_0}}{\n{3}{\sum p_0\,q_0}}$$
  1 arriba | precios de ahora
  2 arriba | lo que se compraba antes
  3 abajo | lo que costaba esa canasta
  lee | el índice de Laspeyres es lo que cuesta hoy la canasta de antes, entre lo que costaba antes.
figura: numeros-indice
apuesta:
  p: "El arroz sube 50 % y el pollo, 10 %. Las familias compran menos arroz y más pollo. ¿Qué canasta muestra un alza mayor?"
  o: ["La de antes", "La de ahora", "Las dos igual"]
  x: "La canasta de antes tiene más de lo que más subió, porque todavía no incluye el cambio de compras."
confunde:
  - [centro, "**\"El índice es el promedio de las alzas.\"** Es un promedio, pero con pesos: cada producto pesa según lo que se gasta en él. El arroz mueve más que los fósforos."]
---
## Notación
Una familia compra dos productos. Los datos son inventados.

| | Precio antes | Precio ahora | Kilos antes | Kilos ahora |
|:--|--:|--:|--:|--:|
| Arroz | 4 | 6 | 10 | 5 |
| Pollo | 10 | 11 | 6 | 8 |

- $p_0,\;p_1$ | **El precio** antes y ahora. | arroz: $4$ y $6$
- $q_0,\;q_1$ | **La cantidad** comprada antes y ahora. | arroz: $10$ y $5$
- $s$ | **La parte del gasto** de antes que se iba en cada producto. | $0.4$ y $0.6$
- $r=p_1/p_0$ | **Cuántas veces su precio** cuesta cada producto. | $1.5$ y $1.1$
- $g=q_1/q_0$ | **Cuántas veces su cantidad** se compra. | $0.5$ y $1.33$
- $Q$ | **El promedio de $g$,** con los pesos $s$. | $1$
- $I_L,\;I_P,\;I_F$ | **Los tres índices:** Laspeyres, Paasche y Fisher. | $1.26,\;1.18,\;1.22$

### Símbolos de fichas anteriores
- $\sum$ | **Sumar** sobre todos los productos. |

## Definición y supuestos
:::anota
$$I_L=\frac{\sum p_1\n{1}{q_0}}{\sum p_0q_0}\qquad I_P=\frac{\sum p_1\n{2}{q_1}}{\sum p_0q_1}\qquad I_F=\n{3}{\sqrt{I_L\,I_P}}$$
1 abajo | canasta de antes
2 abajo | canasta de ahora
3 abajo | un punto entre los dos
:::

Se supone que:
1. Es el mismo producto en los dos momentos, con la misma calidad.
1. Hay precio en los dos momentos. Lo que aparece o desaparece necesita un tratamiento aparte.
1. La canasta es de un grupo de hogares. Otro grupo tiene otra.

## Teorema
### a. Un promedio de alzas
:::anota
$$I_L=\sum\n{1}{s}\;\n{2}{r}$$
1 abajo | cuánto se gastaba en él
2 arriba | cuánto subió
:::
### b. Por qué difieren
:::anota
$$I_P-I_L=\frac{\n{1}{\sum s\,(r-I_L)(g-Q)}}{\n{2}{Q}},\qquad Q=\sum s\,g$$
1 arriba | negativo si se compra menos de lo que más sube
2 abajo | cuánto cambiaron las cantidades
:::
### c. Ida y vuelta
El índice de Fisher de ida, multiplicado por el de vuelta, da 1. El de Laspeyres da $I_L/I_P$, que casi siempre pasa de 1.

## Demostración
**El plan.** En (a) se multiplica y divide cada término por el precio de antes, para que aparezca el gasto. En (b) se escribe también Paasche con los pesos de antes, y la diferencia resulta ser una covarianza. En (c) se cambian los papeles de los dos momentos y se ve qué índice aparece.

### 1. Aparece el gasto
:::anota
$$\frac{\sum p_1q_0}{\sum p_0q_0}=\sum\n{1}{\frac{p_0q_0}{\sum p_0q_0}}\cdot\n{2}{\frac{p_1}{p_0}}$$
1 abajo | la parte del gasto, $s$
2 abajo | el alza, $r$
:::

**Queda probado (a).**
:::usa sumatorias
El total de abajo es un número fijo y puede entrar en la suma.
:::
:::cuenta Con el arroz y el pollo
Se gastaba $40+60=100$, así que $s$ es 0.4 y 0.6. El índice: $0.4\cdot1.5+0.6\cdot1.1=1.26$. Con la canasta: $(6\cdot10+11\cdot6)/100=1.26$.
:::
### 2. Paasche con los pesos de antes
Como $p_1q_1=p_0q_0\,r\,g$ y $p_0q_1=p_0q_0\,g$, al dividir arriba y abajo entre el gasto de antes queda
:::anota
$$I_P=\frac{\n{1}{\sum s\,r\,g}}{\n{2}{\sum s\,g}}$$
1 arriba | el gasto de ahora
2 abajo | esto es $Q$
:::

La suma $\sum s(r-I_L)(g-Q)$ se abre como $\sum s\,r\,g-I_L\,Q$, porque los pesos suman 1. Dividida entre $Q$ es $I_P-I_L$. **Queda probado (b).**
:::usa covarianza
Una suma de productos de distancias es la suma de los productos menos el producto de los promedios. Aquí los promedios llevan pesos.
:::
:::cuenta Con el arroz y el pollo
$Q=0.4\cdot0.5+0.6\cdot1.333=1$. La suma: $0.4(0.24)(-0.5)+0.6(-0.16)(0.333)=-0.08$. Y $1.26-0.08=1.18$.
:::
### 3. La vuelta
Para volver, "antes" y "ahora" cambian de lugar. El Laspeyres de vuelta usa la canasta $q_1$:
:::anota
$$\frac{\sum p_0q_1}{\sum p_1q_1}=\n{1}{\frac1{I_P}}$$
1 abajo | el Paasche de ida, dado vuelta
:::

Ida por vuelta da $I_L/I_P$. Del mismo modo, el Paasche de vuelta es $1/I_L$. El Fisher de vuelta es $\sqrt{1/(I_PI_L)}=1/I_F$, y con el de ida da 1. **Queda probado (c).**
:::cuenta Con el arroz y el pollo
Laspeyres: $1.26/1.18=1.068$. Los precios volvieron a su lugar y el índice dice que subieron 6.8 %.
:::

## Un ejemplo resuelto
Una ciudad inventada gasta 25 % en alimentos, 35 % en vivienda y servicios, y 40 % en lo demás. En un año suben 12, 4 y 3 %.
:::anota
$$\n{1}{0.25\cdot12}+0.35\cdot4+0.40\cdot3=\n{2}{5.6}$$
1 arriba | los alimentos aportan 3 puntos
2 arriba | alza general, en porcentaje
:::

**La aportación de cada parte** es su peso por su alza. Los alimentos son un cuarto del gasto y explican más de la mitad del aumento.

**Un hogar pobre** que gasta 50 % en alimentos, 30 % en vivienda y 20 % en lo demás tuvo $6+1.2+0.6=7.8$ %. No es que la cifra oficial esté mal: describe otra canasta.

**En el Perú,** el INEI calcula el índice cada mes en 26 ciudades. Desde diciembre de 2021 usa los gastos de la encuesta ENAPREF 2019-2020, con una fórmula del tipo de Laspeyres.

## Problemas
### Alza general de una canasta
El pan es 30 % del gasto y sube 20 %. El resto sube 5 %. ¿Cuánto sube la canasta?
:::respuesta 9.5 %
Correcto.
:::
:::si 12.5
Promediaste las dos alzas por igual. Cada una va con su parte del gasto.
:::
:::si 25
Sumaste las alzas.
:::
:::pista
$0.3\cdot20+0.7\cdot5$.
:::
:::solución
$6+3.5=9.5$ %.
:::
### Canasta de ahora
Un producto pasa de 2 a 3 soles y otro, de 5 a 5.5. Ahora se compran 10 unidades del primero y 8 del segundo. ¿Cuál es el índice de Paasche?
:::respuesta 1.233 0.002
Correcto.
:::
:::si 1.3
Promediaste 1.5 y 1.1. Falta usar las cantidades.
:::
:::pista
Lo que cuesta hoy esa compra es $30+44$. Con los precios de antes habría costado $20+40$.
:::
:::solución
$74/60=1.233$: un alza de 23.3 %.
:::
### Canasta que no se actualiza
Un país usa la misma canasta por quince años. ¿Hacia dónde se desvía su índice, por lo general?
:::opciones
- Exagera el alza :: Correcto. La gente deja lo que más sube, y la canasta fija lo sigue contando como antes.
- La muestra menor :: Pasaría si se comprara más de lo que más sube.
- No se desvía, porque es la misma canasta :: Es la misma, pero ya no es la que se compra.
:::
:::pista
¿Qué hace la gente cuando un producto sube mucho más que otro parecido?
:::
:::solución
Por eso se recomienda actualizar los pesos cada pocos años. El desvío crece con el tiempo.
:::
### Precios que suben y vuelven
Un índice se calcula mes a mes y se van multiplicando los resultados. Un precio sube en julio y en agosto vuelve a su nivel. El índice queda en 102. ¿Qué pasó?
:::opciones
- Es una falla de la fórmula encadenada :: Correcto. Con Laspeyres, ida por vuelta no da 1. Con precios que suben y bajan, el error se acumula.
- Los precios quedaron 2 % más altos :: Volvieron exactamente a su nivel.
- Se redondeó mal :: El redondeo no llega a 2 puntos.
:::
:::pista
¿Cuánto da un índice de Laspeyres de ida por uno de vuelta?
:::
:::solución
Por (c) da $I_L/I_P$. Encadenar cada mes es riesgoso con ofertas y productos de temporada.
:::
### Todos los precios suben igual
Demuestra que si todos los precios se multiplican por el mismo número $c$, los tres índices dan $c$.
:::pista
Reemplaza $p_1$ por $c\,p_0$.
:::
:::solución
$I_L=\sum c\,p_0q_0/\sum p_0q_0=c$. Con $q_1$ pasa lo mismo, así que $I_P=c$ e $I_F=\sqrt{c\cdot c}=c$. La canasta importa solo cuando los precios suben distinto.
:::

## Cuándo no vale
- **Para saber si un lugar es más caro que otro.** El índice de cada ciudad parte de 100 en su propia base. Mide cuánto subió, no cuánto cuesta.
- **Si cambió la calidad.** Un teléfono que cuesta lo mismo y hace más bajó de precio. Las oficinas de estadística lo ajustan.
- **Para un hogar en particular.** Es un promedio, y los hogares que más gastan pesan más.
- **Con canastas muy viejas,** por el sesgo de sustitución.

## En R
```r
d <- data.frame(p0 = c(4, 10), p1 = c(6, 11), q0 = c(10, 6), q1 = c(5, 8))
L <- with(d, sum(p1 * q0) / sum(p0 * q0)); P <- with(d, sum(p1 * q1) / sum(p0 * q1))
c(Laspeyres = L, Paasche = P, Fisher = sqrt(L * P))                       # 1.26 1.18 1.219
s <- with(d, p0 * q0 / sum(p0 * q0)); sum(s * d$p1 / d$p0)               # 1.26
```

## Para el informe
"El costo de la canasta subió 5.6 % en el año. Los alimentos, que son 25 % del gasto, aportaron 3 de esos 5.6 puntos. Los pesos vienen de la encuesta de gastos de 2023."

## Dónde leerlo
<a href="https://webapps.ilo.org/CPI/doc/ch1.pdf" target="_blank" rel="noreferrer">Consumer Price Index Manual, capítulo 1</a>, de la OIT y otros organismos, en inglés: las fórmulas, por qué se ordenan así y los problemas de encadenar. Cómo se hace en el Perú está en la <a href="https://www.inei.gob.pe/media/MenuRecursivo/metodologias/metodologia_ipcnac_dic_2021.pdf" target="_blank" rel="noreferrer">metodología del INEI</a>.

## Explícalo sin mirar
1. Qué canasta usa cada índice.
1. Por qué el de antes suele dar un alza mayor.
1. Por qué la inflación de un hogar pobre puede ser distinta.
1. Qué pasa si los precios suben y vuelven.
:::modelo Por qué el de antes suele dar un alza mayor.
La canasta de antes no sabe que la gente cambió sus compras. Cuando un producto sube mucho, se compra menos de él y más de los otros. La canasta de antes sigue contando la cantidad vieja, justo de lo que más subió, y por eso el total sale más alto. La canasta de ahora ya tiene el cambio y da un alza menor.
- La gente compra menos de lo que más sube.
- La canasta de antes no lo refleja.
- Si todos los precios suben igual, no hay diferencia.
falta | Decir que uno de los dos está mal calculado.
:::
