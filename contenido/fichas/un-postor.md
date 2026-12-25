---
en: single bidding rate
simbolos: ["U", "N"]
alias: [un solo postor, single bidding, falta de competencia en compras, licitación con un solo postor, riesgo de corrupción en compras]
preguntas: ["¿Por qué se presenta una sola empresa a la licitación?", "¿Un solo postor es señal de corrupción?"]
respuesta: "Es la parte de los procesos en que se presentó una sola empresa. Señala poca competencia y ayuda a elegir qué revisar, pero no prueba una irregularidad."
formula: |
  $$\text{un solo postor}=\frac{\n{1}{U}}{\n{2}{N}}$$
  1 arriba | procesos con una sola oferta
  2 abajo | procesos que se adjudicaron
  lee | el indicador es el número de procesos con una sola oferta entre todos los adjudicados.
figura: un-postor
confunde:
  - [postores-precio, "Calcula cuánto baja el precio cuando se suma un postor. Aquí solo se cuenta en cuántos procesos no hubo con quién comparar."]
---
## La idea
Una municipalidad convoca 80 procesos en el año y en 32 se presenta una sola empresa. En esos 32 **no hubo con quién comparar el precio.**

$U$ cuenta los procesos con una sola oferta y $N$, todos los que se adjudicaron. Los que quedaron desiertos se informan aparte, porque ahí nadie ganó.

**Una sola oferta puede tener causas muy distintas:**

- El producto lo vende una sola empresa.
- Las bases piden algo que solo una cumple.
- El plazo para presentarse fue muy corto.
- Las demás creen que el resultado ya está decidido.

Por eso el porcentaje se compara entre compras del mismo tipo. En Europa, entre 2008 y 2016, hubo países con menos de 10 % y otros con más de 30 %. En el Perú, un artículo de una revista del Banco Central da 40 % de los procesos adjudicados.

## Un ejemplo resuelto
Datos inventados. La municipalidad tuvo 80 procesos:
:::anota
$$\frac{\n{1}{32}}{\n{2}{80}}=0.40$$
1 arriba | con una sola oferta
2 abajo | adjudicados en el año
:::
Al separar por rubro cambia la lectura:

| Rubro | Procesos | Con un postor | Porcentaje |
|---|---|---|---|
| Combustible | 20 | 16 | 80 % |
| Obras | 20 | 4 | 20 % |
| Servicios de limpieza | 40 | 12 | 30 % |

En el distrito hay un solo grifo, y eso explica el combustible. **Lo que conviene revisar es la limpieza:** hay muchas empresas que la ofrecen y en 12 procesos solo llegó una.

## Problemas
### Con los desiertos
Se convocaron 60 procesos. Diez quedaron desiertos y en 15 hubo una sola oferta. ¿Qué parte de los adjudicados tuvo un solo postor, en porcentaje?
:::respuesta 30
Correcto.
:::
:::si 25
Dividiste entre los convocados. En diez nadie ganó.
:::
:::pista
¿En cuántos procesos hubo un ganador?
:::
:::solución
$15/(60-10)=30\,\%$.
:::
### Por monto
En una entidad, 6 de 20 procesos tuvieron un solo postor. Esos 6 suman 9 millones de los 12 millones comprados. ¿Qué parte del dinero se compró con un solo postor, en porcentaje?
:::respuesta 75
Correcto.
:::
:::si 30
Es la parte de los procesos. Se pide la del dinero.
:::
:::pista
Usa los millones.
:::
:::solución
$9/12=75\,\%$. Los procesos con un postor son pocos y son los más grandes.
:::
### Un titular
Una nota dice: "40 % de las compras son corruptas, porque tuvieron un solo postor". ¿Qué se corrige?
:::opciones
- Un solo postor indica dónde mirar, no prueba corrupción :: Correcto. Puede deberse al rubro, al plazo o a las bases.
- Nada, es lo que mide el indicador :: Mide falta de competencia. Las causas se buscan caso por caso.
- Que el indicador no sirve :: Sirve para elegir qué expedientes leer primero.
:::
:::pista
¿Qué otras razones hay para que llegue una sola oferta?
:::
:::solución
La primera. Lo correcto es "40 % de los procesos tuvo un solo postor".
:::

## Cuándo no vale
- **Dos postores que son uno.** Dos empresas del mismo dueño cuentan como competencia y no lo son.
- **Compras directas.** No tienen postores que contar. Si crecen, el indicador mejora y la competencia no.
- **Rubros mezclados.** Una entidad que compra equipos muy especializados tendrá más procesos con un postor que una que compra papel.

## Para el informe
:::anota
"En {1:32 de 80 procesos (40 %)} se presentó una sola empresa. {2:En limpieza, donde hay varias empresas, conviene revisar las bases y los plazos}."
1 arriba | cantidad y base
2 abajo | qué revisar, sin acusar
:::

## Dónde leerlo
- Wachs, Fazekas y Kertész (2020), <a href="https://ar5iv.labs.arxiv.org/html/1909.08664" target="_blank" rel="noreferrer">riesgo de corrupción en mercados de contratación</a>, en inglés. Cuatro millones de contratos europeos.
- Regalado, <a href="https://www.bcrp.gob.pe/docs/Publicaciones/Revista-Moneda/moneda-200/moneda-200-11.pdf" target="_blank" rel="noreferrer">artículo sobre contrataciones públicas</a> en la revista Moneda del BCRP. De ahí sale el 40 %. Se leyó en parte.
