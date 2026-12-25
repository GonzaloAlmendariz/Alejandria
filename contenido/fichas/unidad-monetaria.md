---
en: monetary unit sampling, dollar unit sampling
simbolos: ["Y_i", "t_i", "D"]
alias: [muestreo por unidad monetaria, muestreo de auditoría, auditoría de gastos, monetary unit sampling, dollar unit sampling, mus, proyección del error, porcentaje de error de una factura]
preguntas: ["¿Qué facturas reviso si no puedo revisar todas?", "¿Cuánto error puede haber si no encontré ninguno?"]
respuesta: "Se sortean soles en vez de facturas. Una factura grande sale más seguido, y el error que se encuentra se lleva al total con una cuenta corta."
formula: |
  $$\hat D=\n{1}{\frac Yn}\sum\n{2}{t_i}$$
  1 arriba | soles que representa cada sorteo
  2 abajo | parte de la factura que está mal
  lee | el error total estimado es el monto total dividido entre los sorteos, por la suma de las partes con error.
figura: unidad-monetaria
apuesta:
  p: "Se revisan 100 sorteos de pagos y no aparece ningún error. ¿Cuánto del dinero podría estar mal todavía?"
  o: ["Hasta cerca del 3 %", "Nada", "Hasta la mitad"]
  x: "Si más del 3 % estuviera mal, no encontrar nada en 100 sorteos sería muy raro: pasaría menos de 5 veces de cada 100."
confunde:
  - [horvitz, "**\"Sortear facturas al azar alcanza, porque todas tienen la misma oportunidad.\"** Es falso cuando unas pocas concentran el dinero: casi siempre quedan fuera. En la otra ficha está la regla general para cualquier probabilidad. Aquí la probabilidad es el monto."]
---
## Notación
Cuatro facturas, de 2, 4, 6 y 8 mil soles. La auditora sortea y revisa.

- $Y_i$ | **Monto de la factura $i$,** según los libros. | $2,\,4,\,6,\,8$
- $Y$ | **Suma de todos los montos.** | $20$
- $D_i$ | **Soles que están mal** en la factura $i$. | $2$ en la primera y $2$ en la última
- $D$ | **Error total,** lo que se busca. | $4$
- $t_i$ | **Parte con error:** $D_i/Y_i$. | $1$ y $0.25$
- $n$ | **Sorteos.** Una factura puede salir más de una vez. |
- $q$ | **Parte del dinero** que está en facturas con algún error. |

### Símbolos de fichas anteriores
- $E$ | **Esperanza:** el promedio de todos los sorteos posibles. |
- $e$ | **Número $2.718$.** $e^{-x}$ baja rápido cuando $x$ crece. |

## Definición y supuestos
1. Hay una lista con todas las facturas y su monto, y ninguno es negativo.
1. Cada sorteo elige un sol al azar entre los $Y$. Se revisa la factura entera a la que pertenece.
1. Los sorteos son independientes.
1. El error de una factura va de cero a su monto.

**En la práctica** se avanza por la lista cada $Y/n$ soles. Ese número es el intervalo. Toda factura mayor que el intervalo se revisa sin sorteo, aparte.

## Teorema
### a. Probabilidad de una factura
En cada sorteo sale con probabilidad $\dfrac{Y_i}{Y}$.
### b. El error estimado es insesgado
$$E(\hat D)=D$$
### c. Cuando no se encontró nada
Si una parte $q$ del dinero está en facturas con error, la probabilidad de no ver ninguna cumple
:::anota
$$(1-q)^n\le\n{1}{e^{-nq}}$$
1 abajo | con $nq=3$ es $0.05$
:::
Por eso, sin errores en $n$ sorteos, se descarta con 95 % de confianza un $q$ mayor que $3/n$.

## Demostración
**El plan.** Se cuenta cuántos soles tiene cada factura y sale (a). Con esas probabilidades, el monto se cancela al calcular la esperanza. Para (c) basta con multiplicar la probabilidad de no ver un error, sorteo por sorteo.

### 1. La probabilidad
Hay $Y$ soles y todos tienen la misma oportunidad. La factura $i$ tiene $Y_i$. **Queda probado (a).**
:::usa inclusion ficha
La probabilidad sale de cómo se sortea.
:::
:::cuenta Las cuatro facturas
$\frac{2}{20}=0.1$, $\frac{4}{20}=0.2$, $\frac{6}{20}=0.3$ y $\frac{8}{20}=0.4$.
:::
### 2. Un solo sorteo
El promedio de la parte con error, con esas probabilidades, es
$$E(t)=\sum_i\frac{Y_i}{Y}\cdot\frac{D_i}{Y_i}=\frac{D}{Y}$$
El monto $Y_i$ se cancela.
:::usa horvitz ficha
Se divide entre el tamaño lo que salió con probabilidad según el tamaño.
:::
:::cuenta El promedio
$0.1\cdot1+0.4\cdot0.25=0.2$, y $D/Y=\frac{4}{20}=0.2$.
:::
### 3. Todos los sorteos
Cada uno de los $n$ sorteos tiene la misma esperanza, así que la suma tiene $n\,D/Y$. Al multiplicar por $Y/n$ queda $D$. **Queda probado (b).**
:::usa esperanza ficha
La esperanza de una suma es la suma de las esperanzas.
:::
:::cuenta Con un sorteo
Si sale la de 2 mil, se estima $20\cdot1=20$. Si sale la de 8 mil, $20\cdot0.25=5$. Si sale otra, $0$. El promedio es $0.1\cdot20+0.4\cdot5=4$.
:::
### 4. Sin errores a la vista
En un sorteo, no cae en una factura con error con probabilidad $1-q$. Los sorteos son independientes: se multiplica $n$ veces. Como $1-q\le e^{-q}$, el resultado no pasa de $e^{-nq}$. **Queda probado (c).** Con $nq=3$ es $e^{-3}=0.0498$, menos de 5 de cada 100.
:::usa independencia ficha
Si los sorteos no se afectan, sus probabilidades se multiplican.
:::
:::cuenta Con tres sorteos
Aquí $q=0.1+0.4=0.5$. No ver nada tiene probabilidad $0.5^3=0.125$, y $e^{-1.5}=0.223$ queda por encima.
:::

## Un ejemplo resuelto
Son datos inventados. Un proyecto pagó 2 400 000 soles en 3100 pagos. Se hacen 60 sorteos: uno cada **40 000 soles**. Los pagos mayores que eso ya se revisaron uno por uno.

Aparecen dos con error:

| Pago | Debió ser | Parte con error |
|--:|--:|--:|
| 5000 | 4000 | 0.20 |
| 800 | 0, sin comprobante | 1.00 |

:::anota
$$40\,000\cdot(0.20+\n{1}{1.00})=48\,000$$
1 arriba | la factura chica pesa más: estaba toda mal
:::
**Se estiman 48 000 soles con error, el 2 % del total.** Los errores que se vieron sumaban 1800 soles. Los demás están en pagos que nadie revisó.

**Si no hubiera aparecido ninguno,** tampoco serían cero. Con 60 sorteos se descarta más de $\frac{3}{60}=5$ %, es decir, más de 120 000 soles.

## Problemas
### Error total estimado
Los pagos suman 900 000 soles y se hicieron 45 sorteos. Un solo pago tenía error: la mitad de su monto. ¿Cuántos soles con error se estiman en total?
:::respuesta 10000 soles
Correcto.
:::
:::si 20000
Es lo que representa un sorteo. Solo la mitad de ese pago estaba mal.
:::
:::si 450000
Le pusiste la mitad con error a todos los pagos. Fue en uno de 45 sorteos.
:::
:::pista
Cada sorteo representa $900\,000/45$ soles.
:::
:::solución
$$\frac{900\,000}{45}\cdot0.5=10\,000$$
:::
### Sorteos para estar tranquilos
Se quiere poder decir, si no aparece ningún error, que menos del 2 % del dinero está en pagos con error, con 95 % de confianza. ¿Cuántos sorteos hacen falta?
:::respuesta 150
Correcto.
:::
:::si 50
Dividiste 1 entre 0.02. Con 50 sorteos, un 2 % con error pasaría sin verse más de la tercera parte de las veces.
:::
:::si 60
Es para el 5 %.
:::
:::pista
$3/n=0.02$.
:::
:::solución
$$\frac{3}{0.02}=150$$
:::
### Probabilidad de una factura
Las facturas suman 600 000 soles. ¿Qué probabilidad tiene una de 12 000 de salir en un sorteo, en porcentaje?
:::respuesta 2 %
Correcto.
:::
:::si 50
Es cuántas veces cabe la factura en el total. La probabilidad es la división al revés.
:::
:::si 0.02
Es la parte. En porcentaje se multiplica por 100.
:::
:::pista
¿Qué parte de los soles son suyos?
:::
:::solución
$$\frac{12\,000}{600\,000}=0.02$$
:::
### Facturas que faltan
Se sospecha que hay gastos que nunca se anotaron. ¿Los encuentra este sorteo?
:::opciones
- No: lo que no está en la lista no puede salir :: Correcto. Se busca al revés: se parte de los documentos o de los proveedores y se mira si están en los libros.
- Sí, si hay suficientes sorteos :: Más sorteos recorren la misma lista.
- Sí, los grandes :: Para salir hace falta estar anotado con su monto.
:::
:::pista
¿De dónde se sortea?
:::
:::solución
La primera. Pasa lo mismo con un pago anotado por menos de lo que fue: su probabilidad de salir es más chica de lo que debería.
:::

## Cuándo no vale
- **Hay montos en cero o negativos.** Las devoluciones se revisan aparte.
- **Interesa cuántas facturas están mal.** Este sorteo mira dinero. Para contar documentos se sortean documentos.
- **Hay muchos errores y chicos.** La cuenta de $3/n$ es para cuando no se encontró ninguno. Con varios errores se usa otro límite.
- **Se sospecha de un proveedor.** Se revisa todo lo suyo, y no se mezcla con el sorteo.

## En R
```r
monto <- c(2, 4, 6, 8); malo <- c(2, 0, 0, 2); p <- monto / sum(monto); parte <- malo / monto
c(sum(p * parte) * sum(monto), .5^3 <= exp(-1.5))         # 4 1
c(estimado = 2.4e6 / 60 * (.2 + 1), limite = 3 / 60)      # 48000 0.05
c(9e5 / 45 * .5, 3 / .02, 100 * 12 / 600)                 # 10000 150 2
# Para sortear la muestra: sample(monto, 60, replace = TRUE, prob = monto)
```

## Para el informe
:::anota
"Se hicieron {1:60 sorteos con probabilidad según el monto}, y se revisaron los 14 pagos mayores que 40 000 soles. {2:El error estimado es 48 000 soles, el 2 % del total}. {3:No se buscaron gastos sin anotar}."
1 arriba | cómo se eligió, y lo que fue aparte
2 abajo | llevado al total
3 abajo | lo que no puede ver
:::

## Dónde leerlo
- <a href="https://www.nap.edu/read/1363/chapter/3" target="_blank" rel="noreferrer">Modelos estadísticos en auditoría, National Academies</a>, abierto y en inglés. De dónde viene el método, y cuántos errores suelen aparecer: en cuentas por cobrar, cerca de 98 de cada 100 están bien.
- <a href="https://ec.europa.eu/regional_policy/sources/guidance/guidance_sampling_method_en.pdf" target="_blank" rel="noreferrer">Guía de muestreo de la Comisión Europea</a>, abierta y en inglés. Cómo se auditan los fondos de la Unión, con un máximo de 2 % de error.

## Explícalo sin mirar
1. Qué se sortea y por qué.
1. Cómo se pasa de los errores vistos al total.
1. Qué se puede decir si no hubo errores.
1. Qué no puede encontrar.
:::modelo Cómo se pasa de los errores vistos al total.
Cada sorteo representa la misma cantidad de soles, el total dividido entre los sorteos.
- De cada factura con error se saca qué parte estaba mal.
- Se suman esas partes.
- Se multiplica por los soles de cada sorteo.
falta | Decir que se usa la parte y no los soles. Una factura chica que está toda mal cuenta más que una grande con un error pequeño.
:::
