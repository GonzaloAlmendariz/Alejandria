---
en: local employment multiplier
simbolos: ["n", "m", "d"]
alias: [multiplicador local de empleo, empleos indirectos, empleos inducidos, empleos directos, base exportadora, arrastre de una inversión]
preguntas: ["¿Cuántos empleos indirectos crea una fábrica?", "¿Se puede creer que cada empleo directo genera cinco más?"]
respuesta: "Cada puesto que vende fuera trae otros en tiendas y servicios de la ciudad. En Estados Unidos fueron 1.6. Después se restan los que se pierden."
formula: |
  $$\text{total}=\n{1}{n}\,(1+\n{2}{m})-\n{3}{d}$$
  1 abajo | puestos directos
  2 arriba | puestos que trae cada uno
  3 abajo | puestos que otros pierden
  lee | el total son los puestos directos, más los que trae cada uno, menos los que se pierden en otros negocios.
figura: empleo-arrastre
confunde:
  - [insumo-producto, "**\"El multiplicador de la tabla es 6: habrá 6000 empleos más.\"** Es falso para la región. La tabla supone que sobran trabajadores y que nadie sube precios. Además, buena parte se crea en otras ciudades."]
---
## La idea
"El proyecto creará 500 empleos directos y 3000 indirectos." Hay tres preguntas para esa frase:

- **¿Dónde?** Las máquinas se compran en otro país y los seguros, en la capital. Parte del arrastre no se queda.
- **¿A costa de quién?** Si la mina paga más, el restaurante pierde a su cocinero. Suben los alquileres y otros cierran.
- **¿Hasta cuándo?** La obra ocupa a mil personas dos años. La operación, a cien durante veinte.

**¿Qué se ha medido?** Se siguieron ciudades de Estados Unidos entre 1980 y 2000. Por cada puesto nuevo en fábricas aparecieron **1.6 en servicios locales.** Si el puesto pedía estudios eran 2.5, y si no, cerca de 1.

*Es una cifra de otro país y otra época.* Sirve para sospechar de los anuncios de cinco o diez por uno, no para copiarla.

## Un ejemplo resuelto
Una planta inventada con 500 puestos. Cada uno trae 0.6 en la ciudad. En otros negocios se pierden 200.
:::anota
$$\n{1}{500}\cdot(1+\n{2}{0.6})-\n{3}{200}=600$$
1 abajo | contratados por la planta
2 arriba | tiendas, comida, transporte
3 abajo | negocios que no pudieron competir
:::
El anuncio decía 3500. La cuenta con cuidado da **600, que sigue siendo bueno.** La diferencia sale de tres supuestos que hay que escribir.

## Problemas
### Fábrica en una ciudad
Una fábrica contrata a 300 personas. Cada puesto trae 0.8 en la ciudad y se pierden 90 en otros negocios. ¿Cuántos empleos quedan en total?
:::respuesta 450
Correcto.
:::
:::si 540
Falta restar los que se pierden.
:::
:::si 150
Olvidaste los puestos de la fábrica.
:::
:::pista
Los directos, más los que traen, menos los perdidos.
:::
:::solución
$300\cdot1.8-90=450$.
:::
### Multiplicador de un anuncio
Un anuncio promete 200 empleos directos y 1400 en total. ¿Cuántos empleos supone que trae cada puesto directo?
:::respuesta 6
Correcto.
:::
:::si 7
Es el total entre los directos. Falta quitar el propio puesto.
:::
:::pista
¿Cuántos son los indirectos?
:::
:::solución
$(1400-200)/200=6$.
:::
### Obra o fábrica
Un proyecto da 1000 empleos durante 2 años de obra y 100 durante 20 de operación. ¿Cómo se informa?
:::opciones
- Los dos por separado, con su duración :: Correcto. En años de trabajo son 2000 y 2000, y eso también ayuda.
- Creará 1100 empleos :: Los suma como si duraran lo mismo y fueran a la vez.
- Creará 1000 empleos :: Es el pico. A los dos años quedan 100.
:::
:::pista
¿Cuánto dura cada puesto?
:::
:::solución
La primera. Años de trabajo: $1000\cdot2$ y $100\cdot20$.
:::

## Cuándo no vale
- **Sin gente disponible.** Si casi todos ya trabajan, los puestos nuevos se llenan quitándolos a otros.
- **Con multiplicadores de otro lugar.** Una ciudad chica retiene menos: se compra casi todo fuera.
- **Como valor social.** Un empleo es un costo para el proyecto. Su beneficio se mide de otra forma: ver [[precio-social|precios sociales]].

## Para el informe
:::anota
"Se estiman {1:600 empleos en la ciudad durante la operación}. {2:Supone 0.6 empleos en servicios por cada puesto y 200 perdidos en otros negocios}."
1 arriba | dónde y cuándo
2 abajo | los supuestos, para que se discutan
:::

## Dónde leerlo
- Moretti, <a href="https://eml.berkeley.edu/~moretti/multipliers.pdf" target="_blank" rel="noreferrer">Local multipliers</a>, 2010, en inglés. Las cifras de los puestos con estudios son imprecisas, según el propio autor.
