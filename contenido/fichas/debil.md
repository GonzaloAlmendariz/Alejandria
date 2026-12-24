---
en: weak instrument
simbolos: [F]
alias: [instrumento débil, weak instruments, primera etapa débil, f mayor que 10, anderson rubin, estadístico f, regla de 10]
preguntas: ["¿Mi instrumento es débil?", "¿Basta con que F sea mayor que 10?"]
respuesta: "Es débil si cambia poco la participación. Entonces divides entre un número cercano a cero: el resultado varía mucho y el intervalo habitual no lo muestra."
formula: |
  $$F=\Bigl(\frac{\n{1}{\hat\pi}}{\n{2}{\text{EE}(\hat\pi)}}\Bigr)^2$$
  1 arriba | cuánto cambia la participación
  2 abajo | el error de esa medida
  lee | divide el cambio en la participación entre su error estándar y eleva al cuadrado.
figura: debil
calculadora: debil
confunde:
  - [iv, "**\"Un instrumento débil solo agranda el error estándar.\"** Es falso. El resultado también puede acercarse al de la regresión común, con su sesgo, y el intervalo habitual no lo muestra. En la otra ficha la duda es si hay otra vía. Aquí, si el instrumento es bastante fuerte."]
---
## La idea
El estimador es un cociente, $\hat\rho/\hat\pi$. Si $\hat\pi$ está cerca de cero, un poco de azar abajo cambia todo:
:::anota
$$\frac{10}{\n{1}{0.05}}=200\qquad\frac{10}{\n{2}{0.02}}=\n{3}{500}$$
1 abajo | una primera etapa chica
2 abajo | otra muestra: apenas 0.03 menos
3 arriba | más del doble
:::

Pasan tres cosas:
- **La distribución deja de ser una campana.** Tiene colas largas, y a veces dos picos.
- **Se acerca al sesgo de la regresión común,** justo lo que querías evitar.
- **El intervalo habitual no es válido.** Usa 1.96 como si el denominador fuera conocido.

La fuerza se mide con el **F de la primera etapa.** Con un solo instrumento, es su cociente t al cuadrado.

**La regla de "F mayor que 10" es insuficiente.** Lee y otros (2022) calcularon que, con un instrumento, para que el 1.96 tenga en realidad 5 % de error haría falta un F de más de 104.7. Con $F=10$ habría que multiplicar el error estándar por 1.75.

**Qué hacer.** Informa el F. Usa el intervalo de **Anderson y Rubin**, que vale con cualquier fuerza: prueba cada valor posible de $\beta$ y se queda con los que no se rechazan. Con un instrumento muy débil puede salir infinito, y eso informa que los datos no permiten concluir.

## Un ejemplo resuelto
El vale sube la participación en 0.08, con error de 0.025. El ingreso sube 12 soles, con error de 5.

- **Cociente:** $12/0.08=150$. El mismo de un instrumento fuerte.
- **F:** $(0.08/0.025)^2=10.2$. Pasa la regla vieja.
- **Error aproximado:** $5/0.08=62.5$. Con 1.96: de 28 a 272.
- **Con la corrección de 1.75,** el intervalo contiene el cero.

:::anota
$$150\pm\n{1}{1.75}\cdot\n{2}{1.96\cdot62.5}=\n{3}{-64\text{ a }364}$$
1 arriba | la corrección, con $F$ cerca de 10
2 abajo | el margen habitual
3 arriba | tampoco se conoce el signo
:::

El primer intervalo se podía publicar. El segundo dice que no se sabe.

## Problemas
### F de la primera etapa
La primera etapa es 0.12 con error estándar de 0.03. ¿Cuánto vale F?
:::respuesta 16
Correcto. Más de 10, y lejos de 104.7.
:::
:::si 4
Ese es el cociente t. Falta elevarlo al cuadrado.
:::
:::pista
Con un solo instrumento, $F$ sale del cociente entre el coeficiente y su error.
:::
:::pista
$(0.12/0.03)^2$.
:::
:::solución
:::anota
$$\Bigl(\frac{\n{1}{0.12}}{\n{2}{0.03}}\Bigr)^2=4^2=16$$
1 arriba | la primera etapa
2 abajo | su error
:::
:::
### F según el tamaño de muestra
Tienes $F=9$ con 1000 personas. ¿Con cuántas llegarías a $F=36$, si la primera etapa es la misma?
:::respuesta 4000
Correcto. El cociente t crece con la raíz de la muestra, y F, en proporción a ella.
:::
:::si 2000 raiz-del-tamano
El cociente t debe duplicarse, y crece con la raíz.
:::
:::pista
El t pasa de 3 a 6. El error baja con $\sqrt n$.
:::
:::solución
$1000\cdot4=4000$.
:::
### Intervalo con un instrumento débil
En la primera etapa, F vale 3. Con el método habitual se calcula un intervalo de 95 % para el efecto. ¿Qué se puede decir de ese intervalo?
:::opciones
- Contiene el efecto real menos del 95 % de las veces :: Correcto. Con F tan bajo, la estimación no sigue la distribución normal que supone el método habitual.
- Contiene el efecto real el 95 % de las veces, aunque sea ancho :: El ancho tampoco avisa. El 95 % vale cuando el instrumento es fuerte.
- Está centrado en el efecto real :: Con un instrumento débil, la estimación tiende hacia la de mínimos cuadrados, que tiene sesgo.
:::
:::pista
Se divide entre un número cercano a cero que cambia de una muestra a otra.
:::
:::solución
Con F bajo se usa un intervalo que no dependa de la fuerza del instrumento, como el de Anderson y Rubin.
:::

## Cuándo no vale
- **Probar muchos instrumentos y quedarse con el de mayor F** da una fuerza aparente, por azar.
- **Un F enorme no corrige la exclusión.** Un instrumento fuerte que influye por otra vía sigue teniendo sesgo.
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
:::anota
"El F de la primera etapa es de {1:10.2}. Dado que el instrumento es débil, se reporta el {2:intervalo de Anderson-Rubin}."
1 arriba | 0.08 entre 0.025, al cuadrado
2 abajo | vale aunque el instrumento sea débil
:::

## Dónde leerlo
Lee, McCrary, Moreira y Porter (2022), sobre <a href="https://www.nber.org/papers/w29124" target="_blank" rel="noreferrer">qué tan grande debe ser F</a>, en inglés.
