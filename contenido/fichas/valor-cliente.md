---
en: customer lifetime value, CLV
simbolos: ["m", "r", "d"]
alias: [valor de un cliente, valor de vida del cliente, customer lifetime value, CLV, LTV, costo de adquirir un cliente, CAC]
preguntas: ["¿Cuánto vale un cliente?", "¿Cuánto puedo gastar para conseguir un cliente nuevo?"]
respuesta: "Es la ganancia que deja un cliente mientras siga comprando, en dinero de hoy. Marca lo máximo que conviene gastar para conseguirlo."
formula: |
  $$\text{valor}=\n{1}{m}\cdot\frac{1+\n{2}{d}}{1+d-\n{3}{r}}$$
  1 abajo | ganancia al año, con el primer año asegurado
  2 arriba | tasa de descuento
  3 abajo | parte de los clientes que sigue otro año
  lee | el valor es la ganancia al año, por uno más la tasa, entre uno más la tasa menos la retención.
figura: valor-cliente
confunde:
  - [retencion-clientes, "**\"Con 80 % de retención, un cliente vale cinco años de ganancia.\"** Es falso. Los cinco años son el promedio de lo que dura, y la ganancia de los últimos vale menos hoy."]
  - [gasto-cliente, "Esa mide qué parte de sus compras hace contigo. Aquí se suma lo que dejará en el tiempo."]
---
## La idea
Conseguir un cliente cuesta: publicidad, un descuento, la hora de un vendedor. **Para saber si conviene no basta con mirar la primera compra.** Importa cuánto dejará mientras se quede.

Hacen falta tres datos:

- $m$ | **ganancia** | lo que deja en un año, después de pagar el producto |
- $r$ | **retención** | de cada cien clientes, cuántos siguen al año siguiente |
- $d$ | **tasa de descuento** | lo que pierde de valor el dinero por llegar un año después |

El primer año llega completo. El segundo, solo de los que siguen. El tercero, de los que siguen dos veces. La fórmula suma todos esos años.

**La retención es lo que más mueve el resultado.** En un estudio con empresas reales, mejorarla 1 % subió casi 5 % el valor de los clientes. Un cambio parecido en la tasa de descuento lo movió 0.9 %.

## Un ejemplo resuelto
Datos inventados. Un gimnasio gana 200 soles al año por socio. Renueva el 80 %. La tasa es 8 %.
:::anota
$$\n{1}{200}\cdot\frac{1+\n{2}{0.08}}{1+0.08-\n{3}{0.80}}=771$$
1 abajo | soles al año
2 arriba | la tasa
3 abajo | renuevan ocho de cada diez
:::
Gastar 300 soles en conseguir un socio conviene. Gastar 900, no.

Si renovara el 90 %, cada socio valdría 1200 soles, 56 % más. Subir la retención diez puntos rinde lo mismo que subir la ganancia más de la mitad.

## Problemas
### Valor de un suscriptor
Un suscriptor deja 100 soles al año, la retención es 60 % y la tasa, 10 %. ¿Cuántos soles vale?
:::respuesta 220
Correcto.
:::
:::si 250
No descontaste los años futuros.
:::
:::si 120
Falta el primer año, que llega completo.
:::
:::pista
$1.10$ entre $1.10-0.60$.
:::
:::solución
$100\cdot1.10/0.50=220$.
:::
### Costo de conseguirlo
Un cliente deja 120 soles al año, y la mitad sigue cada año. Sin descontar, y pagando 180 soles por conseguirlo, ¿cuántos soles quedan?
:::respuesta 60
Correcto.
:::
:::si -60
Contaste solo el primer año.
:::
:::si 240
Falta restar lo que costó conseguirlo.
:::
:::pista
Con $d=0$, el valor es $m/(1-r)$.
:::
:::solución
$120/0.5-180=60$.
:::
### Descuento de bienvenida
Un descuento fuerte trae el doble de clientes nuevos. ¿Qué se revisa antes de celebrar?
:::opciones
- Si esos clientes se quedan tanto como los demás :: Correcto. Quien entra solo por la oferta suele irse antes. Vale menos aunque pague igual el primer año.
- Nada, el doble de clientes es el doble de valor :: Supone que todos renuevan igual.
- Si el descuento salió en más medios :: Eso explica cuántos llegaron, no cuánto valen.
:::
:::pista
¿Cuál de los tres datos puede cambiar?
:::
:::solución
La primera. En un periódico, un descuento de 35 % trajo clientes que valían cerca de la mitad.
:::

## Cuándo no vale
- **Si los clientes son muy distintos,** el promedio engaña. Los que se quedan son los fieles, y la retención sube sola: ve [[retencion-clientes|retención de clientes]].
- **Con pocos meses de datos** la retención de largo plazo es una suposición.
- **Si no hay contrato,** no se sabe cuándo se fue alguien. Hace falta otro modelo.
- **La suma de todos los clientes no es el valor de la empresa.** Faltan los costos que no dependen de ellos.

## Para el informe
:::anota
"Un socio deja 771 soles mientras se queda, {1:con la renovación de los últimos tres años}. {2:Conseguirlo puede costar hasta esa cifra}."
1 arriba | el dato que más pesa y de dónde sale
2 abajo | para qué sirve
:::

## Dónde leerlo
- Gupta y otros, 2006, <a href="https://studysites.uk.sagepub.com/clow/study/articles/PDFs/03_Gupta.pdf" target="_blank" rel="noreferrer">Modeling customer lifetime value</a>, en inglés. La fórmula, sus variantes y los estudios citados aquí. Se leyó salvo el tramo final.
