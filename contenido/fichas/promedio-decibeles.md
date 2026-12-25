---
en: equivalent continuous sound level
simbolos: [L_eq, LAeqT]
alias: [ruido, decibeles, nivel equivalente, promedio de ruido, contaminación sonora, sonómetro, sumar decibeles, LAeq, noise level, equivalent level]
preguntas: ["¿Cómo se promedia el ruido?", "¿Dos máquinas iguales hacen el doble de decibeles?"]
respuesta: "Los decibeles son logaritmos de una energía. Para promediarlos se vuelve a la energía, se promedia y se saca el logaritmo. El resultado se parece al rato más ruidoso."
formula: |
  $$L_{eq}=10\log\Bigl(\n{1}{\frac1n\sum_i}\n{2}{10^{L_i/10}}\Bigr)$$
  1 abajo | promedio de los ratos
  2 arriba | de decibeles a energía
  lee | se pasa cada medida a energía, se promedia y se regresa a decibeles.
figura: promedio-decibeles
apuesta:
  p: "Una calle tiene 60 decibeles durante nueve minutos. En el décimo pasa un camión con 80. ¿Cuál es el nivel de los diez minutos?"
  o: ["Unos 62", "Unos 65", "Unos 70"]
  x: "El camión trae cien veces la energía de un minuto tranquilo. Manda en el promedio aunque dure poco."
confunde:
  - [jensen, "**\"Medí 60 y 80: el promedio es 70.\"** Es falso: sale 77. La otra ficha explica por qué el promedio de una curva no es la curva del promedio. Aquí esa diferencia se usa para medir ruido."]
---
## Notación
Se mide el ruido de una calle en diez minutos seguidos. Son datos inventados.

- $L_i$ | **Nivel del minuto $i$,** en decibeles. | Nueve de $60$ y uno de $80$
- $n$ | **Cuántos minutos** se midieron. | $10$
- $e_i$ | **Energía del minuto $i$.** Es $10^{L_i/10}$. | $10^6$ y $10^8$
- $L_{eq}$ | **Nivel equivalente.** Un ruido parejo con la misma energía total. | $70.4$
- $\bar L$ | **Promedio simple** de los decibeles. | $62$

### Símbolos de fichas anteriores
- $\log$ | **Logaritmo en base 10.** A cuánto hay que elevar 10 para llegar al número. | $\log(10^6)=6$

## Definición y supuestos
El nivel equivalente promedia energías:
$$L_{eq}=10\log\Bigl(\frac1n\sum_ie_i\Bigr)$$
1. Todos los ratos duran lo mismo. Si no, cada uno pesa según su duración.
1. Las fuentes suenan sin relación entre sí, y sus energías se suman.
1. El aparato usa el filtro A, que imita al oído. Por eso la norma escribe $LAeqT$.

## Teorema
### a. Nunca baja del promedio simple
$L_{eq}\ge\bar L$. Son iguales solo si todos los ratos tienen el mismo nivel.
### b. Lo decide el máximo
:::anota
$$\n{1}{L_{max}-10\log n}\le L_{eq}\le\n{2}{L_{max}}$$
1 abajo | como si los demás ratos fueran silencio
2 abajo | como si todos fueran como el peor
:::
### c. Fuentes iguales
$k$ fuentes iguales a la vez suman $10\log k$ decibeles a una sola.

## Demostración
**El plan.** Todo se hace con energías, que sí se promedian y se suman. Para (a) se usa que el logaritmo es una curva que se dobla hacia abajo. Para (b) se compara la suma con su término más grande. Para (c) se cuenta la energía de $k$ fuentes.

### 1. El logaritmo de un promedio
La curva del logaritmo se dobla hacia abajo. En una curva así, el valor en el promedio es mayor o igual que el promedio de los valores:
:::anota
$$\n{1}{\log\Bigl(\frac1n\sum_ie_i\Bigr)}\ge\n{2}{\frac1n\sum_i\log e_i}$$
1 abajo | primero promedia, después logaritmo
2 abajo | al revés
:::
:::usa jensen ficha
Es la desigualdad de Jensen para una curva que se dobla hacia abajo.
:::
:::cuenta En la calle
A la izquierda, $\log(10\,900\,000)=7.04$. A la derecha, $(9\cdot6+8)/10=6.2$.
:::
### 2. De vuelta a decibeles
Como $e_i=10^{L_i/10}$, su logaritmo es $L_i/10$. Se multiplica todo por 10:
$$L_{eq}\ge\frac{10}n\sum_i\frac{L_i}{10}=\bar L$$
**Queda probado (a).**
:::usa log ficha
El logaritmo en base 10 deshace la potencia de 10.
:::
:::cuenta En la calle
$70.4$ contra $62$.
:::
### 3. Entre el mayor y todos iguales al mayor
La suma de energías es al menos la mayor, $e_{max}$, porque ninguna es negativa. Y es como mucho $n$ veces la mayor. Se divide entre $n$:
:::anota
$$\n{1}{\frac{e_{max}}n}\le\frac1n\sum_ie_i\le\n{2}{e_{max}}$$
1 abajo | solo suena el rato peor
2 abajo | todos suenan como el peor
:::
Al sacar logaritmo y multiplicar por 10, dividir entre $n$ se vuelve restar $10\log n$. **Queda probado (b).**
:::usa log ficha
El logaritmo de una división es la resta de los logaritmos.
:::
:::cuenta En la calle
$80-10\log10=70$, y $70\le70.4\le80$.
:::
### 4. Varias fuentes iguales
$k$ fuentes de energía $e$ suman $k\,e$. En decibeles:
$$10\log(k\,e)=10\log e+10\log k$$
**Queda probado (c).**
:::usa log ficha
El logaritmo de un producto es la suma de los logaritmos.
:::
:::cuenta Con dos camiones de 80
$80+10\log2=80+3=83$.
:::

## Un ejemplo resuelto
Los diez minutos de la calle:
:::anota
$$10\log\Bigl(\frac{\n{1}{9\cdot10^6}+\n{2}{10^8}}{10}\Bigr)=10\log(1.09\cdot10^7)=70.4$$
1 arriba | nueve minutos de 60
2 arriba | uno de 80
:::
**La norma peruana** pone 60 decibeles de día y 50 de noche en zona residencial, medidos así. De día son 70 en zona comercial y 80 en industrial. Esta calle, si es residencial, pasa el límite por 10. Con el promedio simple de 62 casi parecería cumplir.

**En 2015** se midieron 250 puntos de Lima y Callao, 60 minutos en cada uno, a las horas de más tráfico. Los diez peores de Lima pasaron de 81 decibeles.

## Problemas
### Dos máquinas
Una máquina suena a 75 decibeles. Se prende otra igual al lado. ¿Cuántos decibeles hay?
:::respuesta 78 0.1
Correcto.
:::
:::si 150
Sumaste decibeles. Se suman las energías, y el doble de energía son 3 decibeles más.
:::
:::si 75
Hay el doble de energía, y eso se nota: son 3 más.
:::
:::pista
$10\log2=3.01$.
:::
:::solución
$$75+10\log2=78$$
:::
### Mitad y mitad
La mitad del tiempo una calle tiene 50 decibeles y la otra mitad, 70. ¿Cuál es el nivel equivalente?
:::respuesta 67 0.1
Correcto. Casi el del rato ruidoso, menos 3.
:::
:::si 60
Ese es el promedio simple.
:::
:::si 70
Ese es el rato ruidoso. La mitad del tiempo no sonó así.
:::
:::pista
Las energías son $10^5$ y $10^7$.
:::
:::solución
$$10\log\Bigl(\frac{10^5+10^7}2\Bigr)=10\log(5\,050\,000)=67$$
:::
### Una moto de diez
Diez motos iguales suenan juntas a 90 decibeles. ¿Cuánto suena una sola?
:::respuesta 80 0.1
Correcto.
:::
:::si 9
Dividiste los decibeles entre 10. Se divide la energía.
:::
:::si 87
Eso sería quitar la mitad de la energía. Se quitan nueve de diez partes.
:::
:::pista
$10\log10=10$.
:::
:::solución
$$90-10\log10=80$$
:::
### Informe de una discoteca
Un informe dice que el ruido nocturno fue de 48 decibeles en promedio, y que cumple el límite de 50. Los valores van de 38 a 72. ¿Qué se revisa?
:::opciones
- Si promediaron los decibeles o la energía :: Correcto. Con ratos de 72, el nivel equivalente puede pasar de 60.
- Si midieron muchos minutos :: También ayuda, pero el error está en la cuenta y no se arregla con más datos.
- Nada: 48 es menor que 50 :: El límite se escribe para el nivel equivalente, no para el promedio simple.
:::
:::pista
¿Qué hace un rato de 72 en el promedio de energías?
:::
:::solución
La primera. Basta que una décima parte del tiempo haya 72 decibeles para que el nivel llegue a 62.
:::

## Cuándo no vale
- **La norma mira otra cosa.** Un golpe o una explosión se juzgan por su máximo.
- **Medir cinco minutos y hablar de la noche.** Se eligen ratos al azar o se deja el aparato.
- **Comparar aparatos con filtros distintos.** Los decibeles A y los C no se mezclan.
- **La molestia de la gente.** Un ruido de 55 a las 3 de la mañana puede molestar más que 70 a mediodía. Eso se pregunta.

## En R
```r
leq <- function(L) 10 * log10(mean(10^(L / 10)))
x <- c(rep(60, 9), 80)
round(c(equivalente = leq(x), promedio = mean(x), par = leq(c(60, 80))), 1)     # 70.4 62.0 77.0
round(c(75 + 10 * log10(2), leq(c(50, 70)), 90 - 10 * log10(10)), 1)            # 78 67 80
```

## Para el informe
:::anota
"El nivel equivalente fue de {1:70 decibeles A}, {2:medido 60 minutos en horario diurno}. {3:El límite para zona residencial es 60}."
1 arriba | promedio de energía
2 abajo | cuánto y cuándo
3 abajo | contra qué se compara
:::

## Dónde leerlo
- <a href="https://sinia.minam.gob.pe/sites/default/files/sinia/archivos/public/docs/ds.085.2003.pcm_.pdf" target="_blank" rel="noreferrer">Decreto 085-2003-PCM</a>, abierto. Qué es el nivel equivalente y el límite de cada zona.
- <a href="https://www.actualidadambiental.pe/wp-content/uploads/2016/07/Contaminacion-Sonora-en-Lima-y-Callao-OEFA.pdf" target="_blank" rel="noreferrer">OEFA, ruido en Lima y Callao, 2015</a>, abierto. Cómo se midieron 250 puntos.

## Explícalo sin mirar
1. Por qué no se promedian decibeles.
1. Por qué el nivel equivalente nunca baja del promedio simple.
1. Cuánto cambia el nivel al duplicar las fuentes.
1. Qué rato manda en el resultado.
:::modelo Por qué no se promedian decibeles.
Un decibel es el logaritmo de una energía. Cada 10 decibeles más, la energía se multiplica por diez.
- Un minuto de 80 tiene cien veces la energía de uno de 60.
- El promedio simple los trata como si se llevaran un tercio.
- Se vuelve a la energía, se promedia y se saca el logaritmo.
falta | Decir hacia dónde se equivoca el promedio simple: siempre sale más bajo, y puede hacer que un lugar parezca cumplir la norma.
:::
