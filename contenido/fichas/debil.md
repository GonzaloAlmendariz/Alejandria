---
en: weak instrument
simbolos: [F]
alias: [instrumento débil, weak instruments, primera etapa débil, f mayor que 10, anderson rubin, estadístico f, regla de 10]
preguntas: ["¿Mi instrumento es débil?", "¿Basta con que F sea mayor que 10?"]
respuesta: "Si el empujón es chico, divides entre un número cercano a cero. El resultado salta, y el intervalo habitual no lo avisa."
formula: 'F=\Bigl(\frac{\hat\pi}{\text{EE}(\hat\pi)}\Bigr)^2'
figura: debil
calculadora: debil
confunde:
  - [iv, "Allá la duda es si hay otra puerta. Aquí, si el empujón es bastante fuerte."]
---
## La idea
El estimador es un cociente, $\hat\rho/\hat\pi$. Si $\hat\pi$ está cerca de cero, un poco de azar abajo cambia todo: 10 entre 0.05 es 200, y 10 entre 0.02 es 500.

Pasan tres cosas:
- **La distribución deja de ser una campana.** Tiene colas largas, y a veces dos jorobas.
- **Se acerca al sesgo de la regresión común,** justo lo que querías evitar.
- **El intervalo de siempre miente.** Usa 1.96 como si el denominador fuera conocido.

La fuerza se mide con el **F de la primera etapa.** Con un solo instrumento, es su cociente t al cuadrado.

**La regla de "F mayor que 10" se quedó corta.** Lee y otros (2022) calcularon que, con un instrumento, para que el 1.96 tenga de verdad 5 % de error haría falta un F de más de 104.7. Con $F=10$ habría que multiplicar el error estándar por 1.75.

**Qué hacer.** Informa el F. Usa el intervalo de **Anderson y Rubin**, que vale con cualquier fuerza: prueba cada valor posible de $\beta$ y se queda con los que no se rechazan. Con un instrumento muy débil puede salir infinito, y eso es una respuesta honesta.

## Un ejemplo resuelto
El vale sube la participación en 0.08, con error de 0.025. El ingreso sube 12 soles, con error de 5.

- **Cociente:** $12/0.08=150$. El mismo de un instrumento fuerte.
- **F:** $(0.08/0.025)^2=10.2$. Pasa la regla vieja.
- **Error aproximado:** $5/0.08=62.5$. Con 1.96: de 28 a 272.
- **Con la corrección de 1.75:** $150\pm214$. Contiene el cero.

El primer intervalo se podía publicar. El segundo dice que no se sabe.

## Problemas
### Calcular F
La primera etapa es 0.12 con error estándar de 0.03. ¿Cuánto vale F?
:::respuesta 16
Correcto. Más de 10, y lejos de 104.7.
:::
:::si 4
Ese es el cociente t. Falta elevarlo al cuadrado.
:::
:::pista
$(0.12/0.03)^2$.
:::
:::solución
$4^2=16$.
:::
### ¿Más datos ayudan?
Tienes $F=9$ con 1000 personas. ¿Con cuántas llegarías a $F=36$, si el empujón es el mismo?
:::respuesta 4000
Correcto. El cociente t crece con la raíz de la muestra, y F, en proporción a ella.
:::
:::si 2000
El cociente t debe duplicarse, y crece con la raíz.
:::
:::pista
El t pasa de 3 a 6. El error baja con $\sqrt n$.
:::
:::solución
$1000\cdot4=4000$.
:::

## Cuándo no vale
- **Probar muchos instrumentos y quedarse con el de mayor F** fabrica fuerza por azar.
- **Un F enorme no arregla la exclusión.** Un instrumento fuerte con otra puerta sigue mal.
- **Con conglomerados,** el F también se calcula agrupado.

## En R
```r
library(estimatr)
m <- iv_robust(ingreso ~ capacitado | vale, data = base, diagnostics = TRUE)
summary(m)                             # trae el F de la primera etapa

library(ivmodel)                       # intervalo de Anderson y Rubin
AR.test(ivmodel(Y = base$ingreso, D = base$capacitado, Z = base$vale))
```

## Para el informe
"El F de la primera etapa es de 10.2. Dado que el instrumento es débil, se reporta el intervalo de Anderson-Rubin."

## Dónde leerlo
Lee, McCrary, Moreira y Porter (2022), sobre <a href="https://www.nber.org/papers/w29124" target="_blank" rel="noreferrer">qué tan grande debe ser F</a>, en inglés.
