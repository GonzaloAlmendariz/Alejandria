---
en: sample size for usability testing
simbolos: []
alias: [prueba con usuarios, prueba de usabilidad, cinco usuarios, regla de los cinco usuarios, usabilidad, probar una página web, probar una app, usability test, five users]
preguntas: ["¿Bastan cinco personas para probar una página?", "¿Con qué número de usuarios se encuentran los problemas?"]
respuesta: "Se mira a unas pocas personas usar un servicio. La fórmula dice qué parte de los problemas aparece. Los que afectan a pocos necesitan bastante más de cinco personas."
formula: |
  $$P=1-\n{1}{(1-p)}^{\n{2}{n}}$$
  1 abajo | que una persona no tropiece
  2 arriba | todas las que se prueban
  lee | uno menos la probabilidad de que nadie tropiece con el problema.
figura: usuarios-prueba
apuesta:
  p: "Un formulario tiene un error que le pasa a 1 de cada 10 personas. Se prueba con cinco. ¿Qué tan probable es verlo?"
  o: ["Cerca de 40 %", "Cerca de 50 %", "Cerca de 85 %"]
  x: "El 85 % de la regla famosa supone problemas que le pasan a casi 1 de cada 3 personas."
confunde:
  - [cuanta-gente, "**\"Con cinco usuarios sé qué porcentaje tiene el problema.\"** Es falso: con cinco se encuentran problemas y no se miden. Para un porcentaje con margen se usa la otra ficha, que pide cientos."]
---
## Notación
Una municipalidad prueba su página de licencias con unas pocas personas. La página tiene tres problemas. Son datos inventados.

- $n$ | **Cuántas personas** se prueban, una por una. | $5$
- $p$ | **Probabilidad de que una persona tropiece** con un problema. | $0.3$
- $m$ | **Cuántos problemas** tiene la página. | $3$
- $p_j$ | **La probabilidad del problema $j$.** Unos le pasan a muchos y otros, a pocos. | $0.5$, $0.3$ y $0.1$
- $P_j$ | **Probabilidad de ver el problema $j$** al menos una vez. |
- $D$ | **Parte de los problemas que se espera ver.** | $74\,\%$
- $\bar p$ | **Promedio de las $p_j$.** | $0.3$

## Definición y supuestos
Un problema se encuentra si al menos una persona tropieza con él.
1. **Las personas no se ayudan ni se miran.** Lo que le pasa a una no cambia lo de otra.
1. **Se parecen a quienes usarán el servicio.** Cinco compañeros de la oficina no sirven.
1. Quien observa reconoce el problema cuando lo ve.

## Teorema
### a. Un problema
:::anota
$$P=1-\n{1}{(1-p)^n}$$
1 abajo | nadie tropezó
:::
### b. Todos los problemas
La parte que se espera encontrar es el promedio de las probabilidades de cada uno:
$$D=\frac1m\sum_jP_j$$
### c. El promedio promete de más
Si se usa $\bar p$ en la fórmula, el resultado es mayor o igual que $D$. Son iguales solo si todos los problemas le pasan a la misma cantidad de gente.

## Demostración
**El plan.** Para (a) se calcula lo contrario, que nadie tropiece, y se resta de 1. Para (b) se cuenta cada problema con un 1 si aparece y un 0 si no. Para (c) se mira la forma de la curva $(1-p)^n$.

### 1. Que nadie tropiece
Una persona no tropieza con probabilidad $1-p$. Como son independientes, se multiplica una vez por persona:
:::anota
$$\n{1}{(1-p)}(1-p)\cdots(1-p)=\n{2}{(1-p)^n}$$
1 abajo | la primera
2 abajo | las $n$
:::
Ver el problema al menos una vez es lo contrario. **Queda probado (a).**
:::usa independencia ficha
Si varias cosas son independientes, la probabilidad de que pasen todas es el producto.
:::
:::cuenta Un problema de 0.3 con cinco personas
$1-0.7^5=1-0.168=83.2\,\%$.
:::
### 2. Contar los problemas encontrados
A cada problema se le pone un 1 si apareció y un 0 si no. En promedio vale $P_j$. La parte encontrada es la suma de esos números entre $m$:
$$D=E\Bigl(\frac1m\sum_jI_j\Bigr)=\frac1m\sum_jP_j$$
$I_j$ es ese 1 o 0. **Queda probado (b).**
:::usa esperanza ficha
La esperanza de una suma es la suma de las esperanzas, aunque los problemas estén relacionados.
:::
:::cuenta En la página de licencias
$96.9\,\%$, $83.2\,\%$ y $41.0\,\%$. El promedio es $73.7\,\%$.
:::
### 3. La forma de la curva
La curva $(1-p)^n$ se dobla hacia arriba cuando $n$ es 2 o más. En una curva así, el promedio de los valores es mayor o igual que el valor en el promedio:
:::anota
$$\n{1}{\frac1m\sum_j(1-p_j)^n}\ge\n{2}{(1-\bar p)^n}$$
1 abajo | lo que de verdad se escapa
2 abajo | lo que dice la fórmula con el promedio
:::
Al restar los dos lados de 1, la desigualdad se voltea: $D\le1-(1-\bar p)^n$. **Queda probado (c).**
:::usa jensen ficha
Es la desigualdad de Jensen para una curva que se dobla hacia arriba.
:::
:::cuenta En la página de licencias
Con el promedio, $1-0.7^5=83.2\,\%$. De verdad, $73.7\,\%$.
:::

## Un ejemplo resuelto
La página de licencias, con cinco y con quince personas:

| Problema | Le pasa a | Con 5 | Con 15 |
|:--|--:|--:|--:|
| No se ve el botón | 5 de 10 | 96.9 % | 100.0 % |
| Pide un código que nadie tiene | 3 de 10 | 83.2 % | 99.5 % |
| Falla si el apellido lleva ñ | 1 de 10 | 41.0 % | 79.4 % |

**El tercer problema es el más grave,** porque quien lo tiene no puede terminar. Y es el que menos se ve.

**De dónde salió el número cinco.** Un estudio promedió varios casos y encontró $p=0.31$. Con cinco personas da 84 %. Se volvió regla para todo.

**Qué se ha visto después.** En un estudio con 60 personas, los grupos de cinco encontraron entre el 55 y el 99 % de los problemas. Los de diez, al menos 80 %. En otro caso, con 17 sesiones salieron 88 problemas y casi la mitad apareció una sola vez: quedaban muchos sin ver.

**Lo que mejor funciona** es probar con cinco, arreglar, y volver a probar con otras cinco.

## Problemas
### Un problema de cada cinco personas
Un problema le pasa a 2 de cada 10 personas. Se prueba con cinco. ¿Con qué probabilidad, en porcentaje, se verá?
:::respuesta 67.2 0.2
Correcto.
:::
:::si 32.8
Esa es la probabilidad de no verlo.
:::
:::si 100
Sumaste 20 % cinco veces. Dos personas pueden tropezar con lo mismo.
:::
:::pista
$1-0.8^5$.
:::
:::solución
$$1-0.328=67.2\,\%$$
:::
### Personas para un problema raro
Un problema le pasa a 1 de cada 10 personas. ¿Con cuántas se tiene al menos 80 % de probabilidad de verlo?
:::respuesta 16
Correcto. Con 15 se llega a 79.4 %.
:::
:::si 15
Con 15 da 79.4 %. Falta una.
:::
:::si 8
Dividiste 0.8 entre 0.1. Las probabilidades no se suman así.
:::
:::pista
$0.9^n\le0.2$.
:::
:::solución
$$\frac{\log0.2}{\log0.9}=15.3$$
Se redondea a 16.
:::
### Dos problemas distintos
Una app tiene dos problemas. Uno le pasa a 6 de cada 10 personas y el otro, a 1 de cada 10. Se prueba con cuatro. ¿Qué porcentaje de los problemas se espera encontrar?
:::respuesta 65.9 0.2
Correcto.
:::
:::si 82.1
Usaste el promedio, 0.35. Promete de más.
:::
:::si 97.4
Ese es solo el primero.
:::
:::pista
Calcula cada uno y promedia.
:::
:::solución
$$\frac{(1-0.4^4)+(1-0.9^4)}2=\frac{97.4+34.4}2=65.9\,\%$$
:::
### Cinco personas y ningún problema grave
Un banco probó su app con cinco personas. Salieron tres problemas menores y ninguno grave. Quiere lanzarla para un millón de clientes. ¿Qué se le dice?
:::opciones
- Que un problema grave para 1 de cada 20 clientes se habría visto solo 23 % de las veces :: Correcto. Y serían 50 000 clientes. Conviene probar más, con gente distinta.
- Que cinco bastan, porque encuentran el 85 % :: Eso vale para problemas que le pasan a 3 de cada 10.
- Que se repita con 400 para tener un margen de 5 puntos :: Eso sirve para medir un porcentaje. Para encontrar problemas hacen falta decenas, bien elegidas.
:::
:::pista
$1-0.95^5$.
:::
:::solución
La primera. $1-0.95^5=22.6\,\%$. Se prueba también con adultos mayores, con teléfonos viejos y con poca señal.
:::

## Cuándo no vale
- **Para comparar dos versiones.** Eso es un experimento y pide mucha más gente.
- **Personas muy distintas.** Quien entra por primera vez y quien entra a diario tropiezan con cosas distintas. Se cuentan cinco de cada tipo.
- **Quien guía da pistas.** Si dice "busque en el menú", el problema desaparece ese día.
- **Problemas que nadie reporta.** Un cobro equivocado puede pasar sin que la persona lo note.

## En R
```r
ver <- function(p, n) 1 - (1 - p)^n
p <- c(0.5, 0.3, 0.1)
round(100 * c(ver(p, 5), mean(ver(p, 5)), ver(mean(p), 5)), 1)      # 96.9 83.2 41.0 73.7 83.2
ceiling(log(0.2) / log(1 - 0.1))                                    # 16
round(100 * mean(ver(c(0.6, 0.1), 4)), 1)                           # 65.9
```

## Para el informe
:::anota
"Se probó con {1:10 personas: 5 que ya habían hecho el trámite y 5 que no}. {2:Con ese número se ve el 65 % de los problemas que le pasan a 1 de cada 10}. {3:No se informan porcentajes de usuarios}."
1 arriba | cuántas y quiénes
2 abajo | qué se pudo escapar
3 abajo | la muestra no da para eso
:::

## Dónde leerlo
- <a href="https://cacm.acm.org/?p=43164" target="_blank" rel="noreferrer">Schmettow, tamaño de muestra en estudios de usabilidad</a>, abierto. Por qué el promedio promete de más, con el caso de los 88 problemas.
- <a href="https://doi.org/10.3758%2fBF03195514" target="_blank" rel="noreferrer">Faulkner, más allá de los cinco usuarios</a>, resumen abierto. Cuánto cambia de un grupo de cinco a otro.

## Explícalo sin mirar
1. Por qué se calcula primero que nadie tropiece.
1. De dónde sale el 85 % de los cinco usuarios.
1. Por qué usar el promedio promete de más.
1. Qué se puede y qué no se puede decir con cinco personas.
:::modelo Por qué usar el promedio promete de más.
Los problemas no le pasan todos a la misma cantidad de gente. Unos son fáciles de ver y otros, raros.
- Los fáciles se ven con dos o tres personas, y las demás ya no agregan nada.
- Los raros siguen escondidos.
- Lo que sobra en los fáciles no compensa lo que falta en los raros.
falta | Decir la consecuencia: hacen falta más personas de las que dice la fórmula, o varias rondas.
:::
