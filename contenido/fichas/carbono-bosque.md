---
en: forest carbon, aboveground biomass, allometric equation
simbolos: []
alias: [biomasa, carbono forestal, ecuación alométrica, stock de carbono, toneladas de carbono, bonos de carbono, REDD, aboveground biomass, allometric equation]
preguntas: ["¿Cómo se calcula el carbono de un bosque?", "¿Cómo se pesa un árbol sin cortarlo?"]
respuesta: "De cada árbol se mide el diámetro, la altura y la especie. Una ecuación da su peso seco, y algo menos de la mitad de ese peso es carbono."
formula: |
  $$C=\n{1}{0.47}\,\n{2}{B}$$
  1 arriba | parte del peso seco que es carbono
  2 abajo | peso seco de la madera, hojas y ramas
  lee | el carbono es el cuarenta y siete por ciento del peso seco.
figura: carbono-bosque
confunde:
  - [arboles-angulo, "**\"Con contar los árboles alcanza.\"** Es falso: un árbol de 80 cm de diámetro puede pesar como 34 de 20 cm. En la otra ficha se estima el área de los troncos. Para el carbono hacen falta además la altura y la madera."]
---
## La idea
Un proyecto quiere vender bonos de carbono, o un donante pregunta cuánto guarda una reserva. **Nadie tala el bosque para pesarlo.** Se usan ecuaciones hechas con árboles que otros sí cortaron y pesaron.

Una muy usada para bosques tropicales es la de Chave y otros, con 4004 árboles de 58 lugares:
:::anota
$$B=0.0673\,(\n{1}{\rho}\,\n{2}{d^2}\,\n{3}{h})^{0.976}$$
1 abajo | densidad de la madera, en g/cm³
2 arriba | diámetro en centímetros, al cuadrado
3 abajo | altura en metros
:::
Da el peso seco $B$ en kilos, sin contar las raíces.

**De ahí se sigue con dos números fijos:**
- **Carbono:** el 47 % del peso seco, el valor que propone el panel de Naciones Unidas sobre el clima.
- **Dióxido de carbono:** el carbono por $44/12$. Un átomo de carbono pesa 12 y la molécula del gas, 44.

**El error tiene tres pisos.** La ecuación falla bastante en un árbol: la de Chave varía 56 % por árbol. En una parcela los errores se compensan: 10 a 15 % en un cuarto de hectárea. Y las parcelas difieren entre sí, que suele ser lo más grande.

## Un ejemplo resuelto
Es un árbol inventado de 40 cm de diámetro y 25 m de alto, con madera de 0.6 g/cm³:
$$0.0673\cdot(0.6\cdot40^2\cdot25)^{0.976}=1268\text{ kg}$$
Son $0.47\cdot1268=596$ kg de carbono, o 2185 kg de dióxido de carbono.

**El tamaño manda.** Con la misma madera:

| Diámetro | Altura | Peso seco |
|--:|--:|--:|
| 20 cm | 15 m | 199 kg |
| 40 cm | 25 m | 1268 kg |
| 80 cm | 35 m | 6813 kg |

**Los pocos árboles gruesos deciden el resultado.** Saltarse uno de 80 cm porque la cinta no alcanza equivale a olvidar 34 de los delgados.

**De la parcela a la hectárea.** Si en 0.25 hectáreas los árboles suman 45 toneladas, son 180 por hectárea, y 84.6 de carbono. El promedio y el margen salen de comparar parcelas, como en cualquier muestra.

## Problemas
### Carbono de una parcela
En una parcela de 0.5 hectáreas, los árboles suman 100 toneladas de peso seco. ¿Cuántas toneladas de carbono hay por hectárea?
:::respuesta 94
Correcto.
:::
:::si 47
Ese es el carbono de la parcela, que mide media hectárea.
:::
:::si 200
Ese es el peso seco por hectárea. Falta pasar a carbono.
:::
:::pista
Primero a una hectárea y luego por 0.47.
:::
:::solución
$$\frac{100}{0.5}\cdot0.47=94$$
:::
### Dióxido de carbono
Un bosque guarda 60 toneladas de carbono por hectárea. ¿A cuántas toneladas de dióxido de carbono equivalen?
:::respuesta 220
Correcto. Conviene mirar siempre en cuál de las dos unidades está una cifra.
:::
:::si 16.4
Dividiste. El gas pesa más que el carbono que tiene dentro.
:::
:::si 60
Son cosas distintas: el gas incluye también el oxígeno.
:::
:::pista
$60\cdot44/12$.
:::
:::solución
$$60\cdot\frac{44}{12}=220$$
:::
### Dos informes que no cuadran
Un informe dice que un bosque guarda 90 toneladas por hectárea y otro, sobre el mismo bosque, 330. ¿Qué se revisa primero?
:::opciones
- Si uno habla de carbono y el otro, de dióxido de carbono :: Correcto. La razón es 3.67, justo 44 entre 12.
- Si uno contó las raíces :: Las raíces agregan cerca de un cuarto. No explican casi cuatro veces.
- Si el bosque creció entre los dos informes :: Un bosque no cuadruplica su carbono en unos años.
:::
:::pista
Divide 330 entre 90.
:::
:::solución
La primera. Una tabla de carbono lleva siempre la unidad en el título.
:::

## Cuándo no vale
- **Otro tipo de planta.** Palmeras, bambú, manglares y plantaciones tienen sus propias ecuaciones.
- **Árboles más gruesos que los usados.** La de Chave llegó a 156 cm. Más allá se adivina.
- **Diámetro en metros.** La ecuación pide centímetros, y con otra unidad el resultado es absurdo.
- **Todo el carbono.** Faltan raíces, madera muerta, hojarasca y suelo. El informe dice cuáles se contaron.
- **Árbol por árbol.** Sirve para sumas, y muy poco para decir cuánto pesa uno.

## En R
```r
peso <- function(densidad, d, h) 0.0673 * (densidad * d^2 * h)^0.976
b <- peso(0.6, c(20, 40, 80), c(15, 25, 35))
round(b)                                      # 199 1268 6813
round(b[2] * 0.47 * c(1, 44 / 12))            # 596 2185
round(b[3] / b[1])                            # 34
```

## Para el informe
:::anota
"El bosque guarda {1:85 toneladas de carbono por hectárea en los árboles, sin raíces ni suelo}, {2:con un margen de 12}. {3:El peso se calculó con la ecuación de Chave y otros (2014)}."
1 arriba | la unidad y qué partes se contaron
2 abajo | de la variación entre parcelas
3 abajo | otra ecuación daría otra cifra
:::

## Dónde leerlo
- <a href="https://ecology.ghislainv.fr/publications/Chave2014-GCB.pdf" target="_blank" rel="noreferrer">Chave y otros, 2014</a>, abierto, en inglés. La ecuación, los 58 lugares y cuánto falla.
- <a href="https://winrock.org/wp-content/uploads/2018/08/Winrock-AllometricEquationGuidance-2016.pdf" target="_blank" rel="noreferrer">Winrock, guía para elegir una ecuación</a>, abierta, en inglés. Cómo comprobar que sirve en otro bosque, y las raíces.
- <a href="https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/4_Volume4/V4_04_Ch4_Forest_Land.pdf" target="_blank" rel="noreferrer">Directrices del IPCC, tierras forestales</a>, abiertas, en inglés. Los cinco depósitos de carbono y un ejemplo con 0.47.
