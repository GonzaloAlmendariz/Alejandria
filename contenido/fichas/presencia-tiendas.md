---
en: numeric distribution, weighted distribution, retail audit
simbolos: []
alias: [distribución numérica, distribución ponderada, auditoría de tiendas, presencia en bodegas, retail audit, weighted distribution]
preguntas: ["¿En cuántas tiendas está mi producto?", "¿Estoy en las tiendas que venden?"]
respuesta: "Es la parte de las tiendas que tiene un producto. Se cuenta por número de tiendas, o dando más peso a las que venden más del rubro."
formula: |
  $$P=\frac{\n{1}{\sum_{\text{con}}v_i}}{\n{2}{\sum v_i}}$$
  1 arriba | ventas del rubro en las tiendas que lo tienen
  2 abajo | ventas del rubro en todas
  lee | la presencia ponderada es la parte de las ventas del rubro que pasa por tiendas con tu producto.
figura: presencia-tiendas
confunde:
  - [penetracion-marca, "**\"Estamos en el 70 % de las tiendas, así que llegamos al 70 % del mercado.\"** Es falso si faltan las grandes. La otra ficha cuenta los hogares que compran. Aquí se cuentan los lugares donde se puede comprar."]
---
## La idea
Una marca de jugo está en 60 de cada 100 bodegas. ¿Es mucho? Depende de cuáles. Si son las más chicas, casi nadie la encuentra.

- **Presencia numérica:** cuántas tiendas la tienen, entre todas. Dice cuántas puertas se tocaron.
- **Presencia ponderada:** cuánto del rubro se vende en esas tiendas. Dice por dónde pasa la gente.

**Las dos juntas dicen qué hacer:**

| Numérica | Ponderada | Lectura |
|:--|:--|:--|
| Alta | Alta | Está casi en todas partes |
| Alta | Baja | Está en las chicas. Faltan las grandes |
| Baja | Alta | Está en las grandes. Sumar chicas aporta poco |

**De ahí sale la cuota de mercado:**
$$\text{cuota}=P\times\text{cuota en las tiendas donde está}$$
Si la cuota es baja, la cuenta dice si el problema es la presencia o que no se escoge.

**Cómo se mide.** Se sortean tiendas, se visita cada una y se mira el estante. "Está" quiere decir que hay producto ese día. Que el dueño diga que lo vende no basta.

## Un ejemplo resuelto
Son datos inventados. De cinco tiendas se sabe cuánto venden del rubro en un mes, en miles de soles: 500, 200, 150, 100 y 50. La marca está en las tres más chicas.
:::anota
$$\frac{3}{5}=60\,\%\qquad\frac{150+100+50}{\n{1}{1000}}=\n{2}{30\,\%}$$
1 abajo | todo lo que vende el rubro
2 arriba | la mitad de lo que parecía
:::
En esas tres tiendas la marca hace 60 de cada 300. Es una cuota de 20 %, y en todo el mercado, $0.30\cdot0.20=6\,\%$.

**Entrar a la tienda grande** subiría la presencia ponderada a 80 %. Si ahí vendiera igual de bien, la cuota llegaría a 16 %.

## Problemas
### Presencia ponderada
La marca está en 4 de 10 tiendas. Esas cuatro venden 30 mil soles del rubro, y las diez, 120 mil. ¿Cuál es la presencia ponderada, en porcentaje?
:::respuesta 25
Correcto. Menos que la numérica: está en las que venden poco.
:::
:::si 40
Esa es la numérica.
:::
:::si 33
Dividiste entre las que no la tienen. Va entre todas.
:::
:::pista
30 de 120.
:::
:::solución
$$\frac{30}{120}=25\,\%$$
:::
### Cuota de mercado
La presencia ponderada es 50 % y, donde está, la marca vende 30 de cada 100 soles del rubro. ¿Cuál es su cuota de mercado, en porcentaje?
:::respuesta 15
Correcto.
:::
:::si 30
Esa cuota es solo en las tiendas que la tienen.
:::
:::si 60
Dividiste. En la mitad del mercado su cuota es cero, así que baja.
:::
:::pista
La mitad del mercado no la puede comprar.
:::
:::solución
$$0.50\cdot0.30=15\,\%$$
:::
### Numérica alta y ponderada baja
Un reparto llega a 80 % de las bodegas, con una presencia ponderada de 45 %. El equipo propone visitar el 20 % que falta. ¿Qué bodegas van primero?
:::opciones
- Las que más venden del rubro :: Correcto. En ese 20 % se vende más de la mitad del rubro.
- Las más cercanas al almacén :: Sale barato, y puede sumar poca venta.
- Todas a la vez, sin orden :: Unas pocas tienen casi toda la diferencia.
:::
:::pista
¿Dónde está el 55 % que falta?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Las ventas del rubro son un cálculo.** La mayoría de bodegas no lleva cuenta. Se aproxima con el tamaño, las compras o lo que dice el dueño, y se avisa.
- **La lista de tiendas está vieja.** Abren y cierran todo el tiempo. Primero va el [[marco|marco]].
- **Las tiendas no tuvieron la misma probabilidad.** Si las grandes se sortearon más, cada una entra con su [[peso-idea|peso]].
- **El producto estaba y no se veía.** Atrás del mostrador cuenta como presente, y no vende igual.

## En R
```r
v <- c(500, 200, 150, 100, 50)
tiene <- c(0, 0, 1, 1, 1)
c(numerica = mean(tiene), ponderada = weighted.mean(tiene, v))   # 0.6 0.3
c(.3 * .2, .8 * .2, 30 / 120, .5 * .3)                           # 0.06 0.16 0.25 0.15
```

## Para el informe
:::anota
"La marca está en {1:60 % de las bodegas, que venden el 30 % del rubro}. Donde está, su cuota es 20 %. {2:El límite es la presencia} y no la preferencia. {3:Base: 240 bodegas visitadas, con el producto a la vista}."
1 arriba | las dos presencias
2 abajo | dónde está el problema
3 abajo | qué contó como presente
:::

## Dónde leerlo
- <a href="https://resources.rework.com/libraries/fmcg-distribution-growth/numeric-weighted-distribution" target="_blank" rel="noreferrer">Presencia numérica y ponderada, Rework</a>, abierto y en inglés. Fórmulas, un ejemplo y cómo leer las dos juntas.
- <a href="https://en.wikipedia.org/wiki/Numeric_distribution" target="_blank" rel="noreferrer">Wikipedia, presencia numérica</a>, en inglés. La definición.
