---
en: tropical livestock unit, TLU
simbolos: []
alias: [unidad ganadera tropical, UGT, equivalencias de animales, cabezas de ganado, vacas y ovejas juntas, tropical livestock unit]
preguntas: ["¿Cómo sumo vacas, ovejas y gallinas?", "¿Cuánto ganado tiene una familia?"]
respuesta: "Suma animales distintos según lo que pesan. Una unidad son 250 kilos de animal vivo: una vaca cuenta 0.7, una oveja 0.1 y una gallina 0.01."
formula: |
  $$G=\sum\n{1}{a}\cdot\n{2}{w}$$
  1 abajo | animales de cada especie
  2 arriba | lo que cuenta cada uno
  lee | el ganado es la suma de los animales de cada especie por lo que cuenta cada uno.
figura: unidades-ganaderas
confunde:
  - [indice-riqueza, "**\"Tiene 50 animales y su vecino 5: tiene diez veces más.\"** Es falso si los 50 son gallinas y los 5, vacas. En la otra ficha los pesos salen de los datos. Aquí salen de la balanza."]
---
## La idea
Una familia tiene 2 vacas, 20 ovejas y 30 gallinas. Otra, 5 vacas. ¿Cuál tiene más ganado? Contar cabezas no sirve.

**La unidad ganadera tropical** pone todo en kilos de animal vivo. Una unidad son **250 kilos.** Las equivalencias más usadas:

| Animal | Cuenta | Peso que supone |
|---|--:|--:|
| Caballo | 0.8 | 200 kg |
| Vaca o toro | 0.7 | 175 kg |
| Burro | 0.5 | 125 kg |
| Chancho | 0.2 | 50 kg |
| Oveja o cabra | 0.1 | 25 kg |
| Gallina | 0.01 | 2.5 kg |

**Alpacas, llamas y cuyes no están en esa tabla.** Se calcula: peso promedio en la zona, dividido entre 250. Si una alpaca pesa 60 kilos, cuenta 0.24. Se dice de dónde salió el peso.

**Son equivalencias viejas y promedio.** Una revisión en seis países de África encontró que, con la vaca de 175 kilos, se capturaba entre el 41 y el 75 % del peso que daba el cálculo más cuidadoso, por raza y edad.

## Un ejemplo resuelto
Son datos inventados:

:::anota
$$\n{1}{2\cdot0.7}+\n{2}{20\cdot0.1}+\n{3}{30\cdot0.01}=3.7\qquad 5\cdot0.7=3.5$$
1 abajo | vacas
2 arriba | ovejas
3 abajo | gallinas
:::
**Las dos familias tienen casi lo mismo:** 3.7 y 3.5 unidades, con 52 cabezas y con 5.

**¿Para qué sirve?** Para comparar riqueza en ganado, para saber cuántos animales aguanta un pasto o cuántas vacunas pedir **en kilos.** No sirve para saber cuánta leche o cuánto dinero hay.

**Contar bien es lo difícil.** Quien contesta redondea, y teme un impuesto o un robo. Ayuda preguntar por grupos: crías, hembras adultas, machos. Y preguntar por cambios: cuántos nacieron, se vendieron y murieron en el año. Si la cuenta no cuadra, se pregunta otra vez.

## Problemas
### Ganado de una familia
Una familia tiene 3 vacas, 12 ovejas y 20 gallinas. ¿Cuántas unidades ganaderas son, con 0.7, 0.1 y 0.01?
:::respuesta 3.5
Correcto.
:::
:::si 35
Esas son las cabezas.
:::
:::si 3.3
Faltan las gallinas.
:::
:::pista
$2.1+1.2+0.2$.
:::
:::solución
$$2.1+1.2+0.2=3.5$$
:::
### Equivalencia de una llama
En una zona, las llamas pesan 110 kilos en promedio. ¿Cuánto cuenta cada una, si la unidad son 250 kilos?
:::respuesta 0.44
Correcto.
:::
:::si 2.27
Dividiste al revés.
:::
:::si 0.63
Dividiste entre 175, el peso de la vaca.
:::
:::pista
$110/250$.
:::
:::solución
$$\frac{110}{250}=0.44$$
:::
### Vacas mejoradas
En diez años, un proyecto cambió 5 vacas criollas de 200 kilos por 3 mejoradas de 450 en cada familia. Con 0.7 por vaca, el indicador baja de 3.5 a 2.1. ¿Qué se informa?
:::opciones
- El peso de verdad, que sube de 1000 a 1350 kilos, y la leche :: Correcto. El 0.7 fijo no ve que cambió la vaca.
- Que las familias perdieron ganado :: Tienen menos cabezas y más kilos.
- Nada, porque la unidad es internacional :: Es una convención con pesos que aquí ya no valen.
:::
:::pista
¿Qué peso supone el 0.7?
:::
:::solución
La primera. Si se quiere una sola cifra, se cambia la equivalencia y se recalculan los dos años.
:::

## Cuándo no vale
- **Decir que 70 gallinas son una vaca.** Pesan lo mismo. No comen, no producen ni se venden igual.
- **Dinero.** Se usa el precio de cada animal.
- **Comparar estudios.** Hay otras tablas, con la vaca en 1. Siempre se pone la que se usó.

## En R
```r
cuenta <- c(vaca = 0.7, oveja = 0.1, gallina = 0.01)
c(sum(c(2, 20, 30) * cuenta), sum(c(5, 0, 0) * cuenta), sum(c(3, 12, 20) * cuenta))   # 3.7 3.5 3.5
c(alpaca = 60, llama = 110) / 250                                                      # 0.24 0.44
```

## Para el informe
:::anota
"Las familias tienen en promedio {1:3.6 unidades ganaderas tropicales}, {2:con 0.7 por vacuno, 0.1 por ovino y 0.24 por alpaca}. {3:El peso de la alpaca se midió en 40 animales de la zona}."
1 arriba | la cifra
2 abajo | la tabla usada
3 abajo | lo que no estaba en la tabla
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7714756" target="_blank" rel="noreferrer">Revisión de la unidad ganadera tropical, 2020</a>, abierto, en inglés. La tabla, de dónde viene y qué deja fuera.
