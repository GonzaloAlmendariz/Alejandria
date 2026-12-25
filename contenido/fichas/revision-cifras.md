---
en: data revisions
simbolos: []
alias: [revisión de cifras, datos preliminares, cifra preliminar, revisiones del PBI, vintage, datos en tiempo real, cifra revisada]
preguntas: ["Dijeron 3 % y ahora dicen 2.2 %. ¿Se equivocaron?", "¿Puedo confiar en un dato preliminar?"]
respuesta: "La primera cifra sale rápido, con datos incompletos. Se corrige después. Se puede medir cuánto suele cambiar y mostrarla con ese margen."
confunde:
  - [error-estandar, "Ese error viene de entrevistar a una parte. El de aquí, de publicar antes de tener todos los datos."]
  - [error-pronostico, "Un pronóstico habla de lo que no ha ocurrido. Una cifra preliminar, de algo que ocurrió y aún no se termina de medir."]
---
## La idea
Quien decide quiere el dato pronto. Los registros completos llegan meses después. Las oficinas publican una primera estimación, y la corrigen una o varias veces.

**Se mide con las revisiones pasadas,** la cifra final menos la primera:
- **El promedio** dice si hay sesgo. Debería estar cerca de 0.
- **El promedio sin signo** dice cuánto cambia normalmente.

En Estados Unidos, la primera cifra trimestral del producto, llevada a tasa anual, termina cambiando 1.3 puntos en promedio, hacia arriba o hacia abajo. **El signo, si creció o cayó, acierta el 95 % de las veces.**

**Dos reglas prácticas:**
1. Anota la fecha en que bajaste el dato. El mismo trimestre puede dar otra cifra después.
1. Para juzgar una decisión, usa la cifra que se conocía ese día. La revisada no estaba disponible.

## Un ejemplo resuelto
Seis trimestres inventados. Primera cifra y cifra final, en porcentaje:

| Primera | 3.1 | 2.0 | 1.2 | 2.6 | 0.4 | 1.9 |
|:--|--:|--:|--:|--:|--:|--:|
| Final | 2.4 | 2.5 | 0.9 | 3.0 | −0.2 | 2.6 |
| Revisión | −0.7 | 0.5 | −0.3 | 0.4 | −0.6 | 0.7 |

:::anota
$$\n{1}{\tfrac{0.0}{6}}=0\qquad\n{2}{\tfrac{3.2}{6}}=0.53$$
1 arriba | promedio con signo: no hay sesgo
2 abajo | promedio sin signo
:::

**Un primer dato de 0.4 % es casi un empate:** la revisión típica es mayor. Ese trimestre terminó en caída.

## Problemas
### Revisión típica
Cuatro revisiones fueron 0.4, −0.6, 0.2 y −0.8 puntos. ¿Cuánto cambia la cifra en promedio, sin importar hacia dónde?
:::respuesta 0.5 0.001 puntos
Correcto.
:::
:::si -0.2
Ese es el promedio con signo. Mide el sesgo.
:::
:::pista
Suma los valores sin el signo.
:::
:::solución
$(0.4+0.6+0.2+0.8)/4=0.5$. Con signo da $-0.2$: tienden un poco hacia abajo.
:::
### Margen de una cifra preliminar
La primera cifra es 1.5 % y las revisiones tienen desviación de 0.8 puntos. ¿Cuál es el límite de abajo de un intervalo de 90 %?
:::respuesta 0.18 0.02 %
Correcto.
:::
:::si 0.7
Eso es una sola desviación. Para 90 % son 1.645.
:::
:::pista
$1.5-1.645\cdot0.8$.
:::
:::solución
$0.18$ %. Se puede decir que hubo crecimiento, no cuánto.
:::
### Decisión juzgada después
En marzo se recortó un programa porque la recaudación, según la cifra de ese día, había caído 5 %. La cifra revisada en diciembre dice que subió 1 %. ¿Fue una mala decisión?
:::opciones
- Se juzga con lo que se sabía en marzo y con si se consideró que la cifra podía cambiar :: Correcto. Si las revisiones suelen ser de seis puntos, debió esperarse.
- Sí, porque la recaudación en realidad subió :: Nadie podía saberlo en marzo.
- No, porque la cifra oficial de ese día era menos 5 % :: Le faltó preguntar qué tan firme era.
:::
:::pista
¿Qué información existía ese día?
:::
:::solución
Un resultado malo no prueba una mala decisión. Ignorar el margen de la cifra sí es un error.
:::

## Cuándo no vale
- **Si cambió el método o el año base,** la diferencia entre la primera y la última cifra no es solo falta de datos.
- **Las revisiones pueden seguir años.** "Final" quiere decir la última que se conoce.
- **Hay cifras que casi no se revisan,** como el índice de precios en muchos países.

## En R
```r
p <- c(3.1, 2.0, 1.2, 2.6, .4, 1.9); f <- c(2.4, 2.5, .9, 3.0, -.2, 2.6)
round(c(mean(f - p), mean(abs(f - p))), 2)       # 0 y 0.53
1.5 - qnorm(.95) * .8                            # 0.18
```

## Para el informe
"La cifra del último trimestre (1.5 %) es preliminar, consultada el 12 de marzo. En los últimos años, estas cifras cambiaron en promedio 0.5 puntos."

## Dónde leerlo
La oficina de estadística económica de Estados Unidos publica <a href="https://apps.bea.gov/scb/issues/2021/01-january/0121-revisions-to-gdp-gdi.htm" target="_blank" rel="noreferrer">cuánto se han revisado sus cifras</a> y por qué. En inglés.
