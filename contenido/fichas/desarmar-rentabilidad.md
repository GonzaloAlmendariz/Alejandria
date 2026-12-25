---
en: DuPont analysis, return on equity
simbolos: ["m", "r", "d"]
alias: [DuPont, análisis DuPont, ROE, ROA, rentabilidad sobre el patrimonio, rotación de activos, apalancamiento financiero, return on equity]
preguntas: ["¿De dónde sale la ganancia de una empresa?", "¿Cómo gana un supermercado con tan poco margen?"]
respuesta: "Lo que ganan los dueños por cada sol puesto sale de tres cosas: cuánto queda de cada venta, cuántas veces se mueve lo invertido y cuánta deuda hay."
formula: |
  $$\text{rentabilidad}=\n{1}{m}\cdot\n{2}{r}\cdot\n{3}{d}$$
  1 abajo | ganancia por cada sol vendido
  2 arriba | ventas por cada sol invertido
  3 abajo | lo invertido entre lo puesto por los dueños
  lee | la rentabilidad es el margen, por la rotación, por la deuda.
figura: desarmar-rentabilidad
confunde:
  - [margen-unidad, "**\"El que tiene más margen gana más.\"** Es falso. Con 2 % por venta y mercadería que rota cuatro veces al año se gana lo mismo que con 20 % y ventas lentas."]
---
## La idea
Una joyería y un supermercado dan a sus dueños 20 % al año. **Llegan por caminos opuestos.** La joyería gana mucho en pocas ventas. El supermercado, casi nada en muchas.

- $m$ | **margen** | ganancia entre ventas |
- $r$ | **rotación** | ventas del año entre todo lo que tiene la empresa |
- $d$ | **deuda** | lo que tiene la empresa entre lo que pusieron los dueños. Vale 1 si no debe nada |

Al multiplicarlas se cancelan las ventas y los activos. Queda ganancia entre lo puesto por los dueños.

**La tercera sube la rentabilidad y el riesgo.** Con más deuda, el mismo negocio parece mejor hasta que llega un mal año.

## Un ejemplo resuelto
Datos inventados para el supermercado:
:::anota
$$\n{1}{0.02}\cdot\n{2}{4}\cdot\n{3}{2.5}=0.20$$
1 abajo | dos céntimos por sol vendido
2 arriba | vende cuatro veces lo que tiene
3 abajo | de 2.5 soles, uno es de los dueños
:::
En la joyería es $0.20\cdot0.5\cdot2=0.20$.

Al supermercado, un punto más de margen le lleva la rentabilidad a 30 %. A la joyería, el mismo punto la lleva a 21 %. Cada uno cuida cosas distintas.

## Problemas
### Tres partes
Una empresa gana 5 céntimos por sol vendido. Vende al año el doble de lo que tiene. La mitad de lo que tiene es de los dueños. ¿Qué rentabilidad reciben, en porcentaje?
:::respuesta 20
Correcto.
:::
:::si 10
Faltó la deuda. Con la mitad propia, se multiplica por 2.
:::
:::si 5
Dividiste entre 2 por la deuda. Los dueños pusieron menos, así que por cada sol suyo ganan más.
:::
:::pista
¿Cuánto tiene la empresa por cada sol de los dueños?
:::
:::solución
$5\cdot2\cdot2=20$.
:::
### Qué cambió
La rentabilidad pasó de 12 % a 15 %. El margen sigue en 4 % y la rotación, en 1.5. ¿Cuánto vale ahora la parte de la deuda?
:::respuesta 2.5
Correcto.
:::
:::si 2
Es la de antes: 12 entre 6.
:::
:::pista
Divide 15 entre las otras dos.
:::
:::solución
$15/(4\cdot1.5)=2.5$. Mejoró por deberle más al banco, no por trabajar mejor.
:::
### Dos empresas con 20 %
Dos empresas del mismo rubro dan 20 %. En una, la parte de la deuda es 1.2 y en la otra, 5. ¿Son igual de buenas?
:::opciones
- No, la segunda depende de su deuda :: Correcto. Con un mal año puede perder todo lo que pusieron los dueños.
- Sí, dan lo mismo :: Dan lo mismo este año. No arriesgan lo mismo.
- No, la segunda es mejor porque usa dinero ajeno :: También tiene que devolverlo, gane o no.
:::
:::pista
¿Qué pasa con cada una si un año pierde?
:::
:::solución
La primera. Sin deuda, la primera rinde casi 17 % y la segunda, 4 %.
:::

## Cuándo no vale
- **Entre rubros distintos no se compara.** Un banco trabaja con mucha deuda y una consultora, con casi nada.
- **Los activos a precio antiguo engañan.** Un local comprado hace treinta años figura en muy poco y la rentabilidad parece enorme.
- **Un solo año puede ser raro,** por la venta de un terreno o un juicio.

## Para el informe
:::anota
"La rentabilidad subió de 12 a 15 %. {1:El margen y las ventas no cambiaron}: {2:subió la deuda}."
1 arriba | lo que se esperaba ver
2 abajo | la causa y el riesgo
:::

## Dónde leerlo
- Wikipedia, <a href="https://en.wikipedia.org/wiki/DuPont_analysis" target="_blank" rel="noreferrer">DuPont analysis</a>, en inglés. Las tres partes y cómo cambian según el rubro. Sirve para empezar, no para citar.
