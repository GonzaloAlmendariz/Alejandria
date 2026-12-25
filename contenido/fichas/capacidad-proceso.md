---
en: process capability
simbolos: ["C_p", "C_pk"]
alias: [capacidad de un proceso, Cp, Cpk, índice de capacidad, process capability, cumplir una especificación, tolerancias]
preguntas: ["¿Qué parte de lo que hacemos quedará fuera de lo permitido?", "El proceso es estable. ¿Es suficientemente bueno?"]
respuesta: "Compara lo que varía el proceso con lo que se permite. Si caben al menos tres desviaciones de cada lado, casi nada queda fuera."
figura: capacidad-proceso
confunde:
  - [grafico-control, "Los límites de control salen del proceso y dicen si es estable. Los de aquí los pone una norma o un cliente."]
  - [plan-aceptacion, "Decide sobre un lote ya hecho. Aquí se predice lo que hará el proceso."]
---
## La idea
Un proceso estable puede ser malo de manera estable. Para saberlo se compara con lo permitido: una vacuna entre 2 y 8 grados, una espera de menos de 60 minutos.

Dos índices, con $L$ y $U$ como mínimo y máximo permitidos:
:::anota
$$C_p=\frac{\n{1}{U-L}}{\n{2}{6\sigma}}\qquad C_{pk}=\frac{\n{3}{\min(U-m,\;m-L)}}{3\sigma}$$
1 arriba | lo permitido
2 abajo | lo que ocupa el proceso
3 arriba | hasta el borde más cercano
:::

- **$C_p$ dice si cabe.** Con 1, entra justo.
- **$C_{pk}$ dice si cabe donde está.** Si el promedio no está en el centro, es menor.

| $C_{pk}$, centrado | Fuera de lo permitido |
|--:|--:|
| 0.67 | 4.6 % |
| 1.00 | 0.27 % |
| 1.33 | 6 de cada 100 000 |

**Si los dos son muy distintos, basta con centrar,** que suele ser barato. Si los dos son bajos, hay que reducir la variación, y eso cuesta.

## Un ejemplo resuelto
Una refrigeradora de vacunas debe estar entre 2 y 8 grados. Se mantiene estable en 6, con desviación de 0.8. Son datos inventados.
:::anota
$$C_p=\frac{6}{4.8}=1.25\qquad C_{pk}=\frac{\n{1}{8-6}}{2.4}=0.83$$
1 arriba | el borde más cercano
:::

Pasará de 8 grados el $\Phi(-2.5)=0.62\,\%$ del tiempo: unas 54 horas al año.

**Con bajar el termostato a 5 grados,** los dos índices serían 1.25 y quedaría fuera 0.02 % del tiempo, menos de dos horas al año. No hace falta otra refrigeradora.

## Problemas
### Espacio permitido
Un proceso debe quedar entre 10 y 22, y su desviación es 1.5. ¿Cuánto vale $C_p$?
:::respuesta 1.33 0.005
Correcto.
:::
:::si 2.67
Se divide entre seis desviaciones: tres a cada lado.
:::
:::pista
$12/9$.
:::
:::solución
$(22-10)/(6\cdot1.5)=1.33$.
:::
### Proceso descentrado
El mismo proceso, entre 10 y 22 con desviación de 1.5, tiene su promedio en 19. ¿Cuánto vale $C_{pk}$?
:::respuesta 0.67 0.005
Correcto.
:::
:::si 2
Ese es el lado más lejano. Manda el más cercano.
:::
:::pista
De 19 a 22 hay 3.
:::
:::solución
$3/4.5=0.67$. Está a dos desviaciones del borde: 2.3 % queda fuera. Centrado en 16, tendría 1.33.
:::
### Índice de un proceso inestable
Un proveedor muestra un $C_{pk}$ de 1.5 calculado con datos de un año. En el gráfico de control hay tres saltos. ¿Qué vale ese índice?
:::opciones
- Poco, porque resume tres procesos distintos y no predice el siguiente :: Correcto. Primero se pide que sea estable.
- Mucho, porque un año de datos es bastante :: La cantidad no arregla que el proceso haya cambiado.
- Mucho, porque 1.5 es más que 1.33 :: Ese número supone un promedio y una desviación que se mantienen.
:::
:::pista
¿Qué promedio tendrá el mes que viene?
:::
:::solución
El orden es: estable, después capaz. Un índice sin gráfico de control no se acepta.
:::

## Cuándo no vale
- **Si los datos no son normales,** las partes por millón están mal. Los tiempos de espera tienen una cola larga: se cuenta directamente qué parte pasa del límite.
- **Con menos de unos 50 datos,** el índice varía mucho de una muestra a otra. Se da con su intervalo.
- **Con un solo límite,** como una espera máxima, se usa solo ese lado y no hay $C_p$.

## En R
```r
m <- c(6, 5); s <- .8
round(6 / (6 * s), 2)                                  # 1.25
round(pmin(8 - m, m - 2) / (3 * s), 2)                 # 0.83 y 1.25
round(8760 * (pnorm(-(8 - m) / s) + pnorm(-(m - 2) / s)), 1)   # 54.4 y 1.5 horas al año
```

## Para el informe
"La refrigeradora se mantiene estable en 6 grados y se espera que pase de 8 unas 54 horas al año. Ajustarla a 5 grados reduce ese tiempo a menos de dos horas."

## Dónde leerlo
El <a href="https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm" target="_blank" rel="noreferrer">manual del NIST</a> explica los índices, sus supuestos y qué hacer si los datos no son normales. En inglés.
