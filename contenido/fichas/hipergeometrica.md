---
en: hypergeometric distribution
simbolos: ["K", "N − K"]
alias: [distribución hipergeométrica, hipergeométrica, muestreo de aceptación, sorteo sin reposición, muestreo sin reposición]
preguntas: ["¿Cuántos expedientes reviso para encontrar un error?", "¿Qué cambia si la lista es corta?"]
respuesta: "La hipergeométrica cuenta los casos con sí en una muestra sorteada sin reposición de una lista. Con una lista corta, varía menos que la binomial."
formula: |
  $$P(X=k)=\frac{\n{1}{\binom Kk}\;\n{2}{\binom{N-K}{n-k}}}{\n{3}{\binom Nn}}$$
  1 arriba | formas de elegir los que tienen error
  2 arriba | formas de elegir los que no
  3 abajo | todas las muestras posibles
  lee | la probabilidad es el número de muestras con $k$ errores, entre el número de muestras posibles.
figura: hipergeometrica
confunde:
  - [binomial, "**\"Con 5 % de errores hay que revisar lo mismo en cualquier lista.\"** Es falso si la lista es corta. Al revisar 10 de 20 expedientes, cada uno revisado deja menos lugares donde pueda estar el error. La binomial ignora eso."]
  - [fpc, "La corrección por población finita es el mismo ajuste, visto en la varianza de un promedio."]
---
## La idea
En una oficina hay $N$ expedientes y $K$ tienen un error. Se sortean $n$ y se revisan. ¿Cuántos errores aparecen?

Todas las muestras de $n$ expedientes son igual de probables. Basta contar cuántas tienen $k$ errores y dividir entre cuántas hay. Para armar una de esas muestras se eligen $k$ de los $K$ malos y los demás de los $N-K$ buenos.

La media es la misma que en la [[binomial]]. La varianza es menor:
:::anota
$$V(X)=n\,p(1-p)\cdot\n{1}{\frac{N-n}{N-1}}\qquad\n{2}{p=\tfrac KN}$$
1 arriba | baja a cero si se revisa todo
2 abajo | la parte de la lista con error
:::

La razón: un expediente ya revisado no vuelve a salir. Si salió uno con error, quedan menos. Cada sorteo compensa un poco al anterior.

Sirve para tres cosas en una consultora:

- **Revisión de una base o de expedientes,** cuando la lista tiene decenas o pocos cientos.
- **Aceptación de un lote:** cuántos cuestionarios supervisar para aceptar el trabajo de un encuestador.
- **Prueba exacta** de una tabla de 2 por 2 con pocos casos, que cuenta tablas posibles de la misma manera.

## Un ejemplo resuelto
De 20 expedientes, 5 tienen un error y nadie lo sabe. Una auditora revisa 4 al azar. ¿Qué tan probable es que no encuentre ninguno?
:::anota
$$P(X=0)=\frac{\n{1}{\binom{15}4}}{\n{2}{\binom{20}4}}=\frac{1365}{4845}=0.28$$
1 arriba | muestras hechas solo con expedientes buenos
2 abajo | todas las muestras de cuatro
:::

Con el 25 % de los expedientes mal, casi tres de cada diez auditorías de ese tamaño no verían nada. Si revisa 8, la probabilidad baja a 0.05.

La binomial habría dado $0.75^4=0.32$. La diferencia es chica porque 4 de 20 todavía es poco.

## Problemas
### Ninguno de los dos
Una encuestadora entregó 10 cuestionarios y 2 son falsos. Se verifican 3 al azar. ¿Cuál es la probabilidad de no detectar ninguno?
:::respuesta 0.467
Correcto.
:::
:::si 0.512
Esa es la binomial. Supone que un cuestionario verificado puede volver a salir.
:::
:::si 0.533
Esa es la probabilidad de detectar al menos uno.
:::
:::pista
Muestras de 3 hechas solo con los 8 verdaderos, entre todas las muestras de 3.
:::
:::solución
$\binom83/\binom{10}3=56/120=0.467$. Verificar 3 de 10 deja pasar el problema casi la mitad de las veces.
:::
### Factor de la varianza
Se revisan 40 de 200 expedientes. ¿Por cuánto se multiplica la varianza de la binomial?
:::respuesta 0.804
Correcto. La varianza baja cerca de 20 %.
:::
:::si 0.2
Esa es la parte revisada. El factor es lo que queda por revisar.
:::
:::pista
$(N-n)/(N-1)$.
:::
:::solución
$(200-40)/(200-1)=160/199=0.804$.
:::
### Muestra igual a la lista
Se revisan los 20 expedientes de una oficina. ¿Qué dice la hipergeométrica sobre el conteo de errores?
:::opciones
- Que no varía: siempre sale $K$ :: Correcto. Hay una sola muestra posible.
- Que varía como una binomial con $n=20$ :: La binomial admite que un expediente salga dos veces y otro ninguna. Aquí salen todos una vez.
- Que no se puede calcular :: La fórmula da 1 para $k=K$ y 0 para lo demás.
:::
:::pista
¿Cuánto vale $N-n$?
:::
:::solución
$N-n=0$, y la varianza es cero. Es el caso extremo de la corrección por población finita: un censo no tiene error por el sorteo.
:::

## Cuándo no vale
- **Si la muestra es menor que el 5 % de la lista,** la binomial da casi lo mismo y es más simple.
- **Si los expedientes no se eligieron al azar,** ninguna de las dos sirve. Revisar "los que estaban arriba" no permite calcular nada.
- **Si la revisión también se equivoca,** un expediente malo puede pasar por bueno. Hay que sumar esa probabilidad.

## En R
```r
dhyper(0, m = 5, n = 15, k = 4)        # 0.2817
dhyper(0, m = 5, n = 15, k = 8)        # 0.0511
dbinom(0, 4, 0.25)                     # 0.3164
# menor muestra que detecta el problema 95 de cada 100 veces, con 5 malos entre 50
min(which(dhyper(0, 5, 45, 1:50) <= 0.05))   # 22
```

## Para el informe
"Se verificaron 22 de los 50 cuestionarios, elegidos al azar. Si cinco o más tuvieran errores graves, una verificación de ese tamaño encontraría al menos uno en 95 de cada 100 casos."

## Dónde leerlo
<a href="https://stats.libretexts.org/Bookshelves/Probability_Theory/Introductory_Probability_(Grinstead_and_Snell)/05%3A_Distributions_and_Densities/5.01%3A_Important_Distributions" target="_blank" rel="noreferrer">Introduction to Probability</a>, de Grinstead y Snell, sección 5.1, en inglés: urnas, prueba exacta de Fisher y paso a la binomial.
