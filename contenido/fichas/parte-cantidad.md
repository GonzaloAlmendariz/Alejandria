---
en: share versus amount
simbolos: []
alias: [parte y cantidad, porcentaje del total, participación en el total, sube el porcentaje y baja el monto, peso relativo y absoluto]
preguntas: ["La educación bajó como porcentaje del presupuesto. ¿Se gasta menos?", "¿Una causa de muerte creció o las otras bajaron?"]
respuesta: "Una parte sube si crece más que el total. Puede subir porque ella creció o porque lo demás bajó. Con el porcentaje solo no se sabe."
figura: parte-cantidad
confunde:
  - [porcentajes-cadena, "Allí se encadenan cambios de una misma cantidad. Aquí cambian la parte y el total a la vez."]
  - [aporte-crecimiento, "El aporte dice cuánto del crecimiento viene de cada rubro. Aquí se mira si su parte del total sube o baja."]
---
## La idea
Un porcentaje del total tiene dos números que se mueven:
:::anota
$$\text{parte}=\frac{\n{1}{\text{cantidad}}}{\n{2}{\text{total}}}$$
1 arriba | puede subir
2 abajo | y este, subir más
:::
Si la cantidad crece en una proporción $g$ y el total en $G$:
:::anota
$$\text{parte nueva}=\text{parte}\cdot\frac{1+\n{1}{g}}{1+\n{2}{G}}$$
1 arriba | crecimiento del rubro
2 abajo | crecimiento del total
:::
**La parte sube si el rubro crece más que el total.** No hace falta que crezca: basta con que baje menos.

Antes de escribir "aumentó" o "se redujo", se dice qué: los soles o la parte.

## Un ejemplo resuelto
Presupuesto inventado de una municipalidad, en miles de soles:

| | 2024 | 2025 | Cambio |
|:--|--:|--:|--:|
| Parques | 500 | 600 | 20 % |
| Total | 1000 | 1500 | 50 % |
| **Parte de parques** | **50 %** | **40 %** | **$-10$ puntos** |

:::anota
$$50\,\%\cdot\frac{\n{1}{1.2}}{\n{2}{1.5}}=40\,\%$$
1 arriba | parques creció 20 %
2 abajo | el total creció 50 %
:::
"Se recorta parques" y "parques recibe más" salen de la misma tabla. **El informe da los dos números** y dice que creció menos que el resto.

## Problemas
### Soles detrás del porcentaje
Un rubro pasa de 20 % de 1000 soles a 25 % de 700. ¿Cuántos soles cambió?
:::respuesta -25 0.001 soles
Correcto. Pesa más y recibe menos.
:::
:::si 50
Usaste el mismo total para los dos años.
:::
:::pista
Calcula los soles de cada año.
:::
:::solución
$0.25\cdot700-0.20\cdot1000=175-200=-25$.
:::
### Parte después de crecer
Un rubro es 40 % del total. Crece 10 % y el total crece 25 %. ¿Qué parte es ahora?
:::respuesta 35.2 0.01 %
Correcto.
:::
:::si 44
Falta dividir entre lo que creció el total.
:::
:::pista
$40\cdot1.10/1.25$.
:::
:::solución
$44/1.25=35.2$.
:::
### Una causa de muerte que sube
Las muertes por accidentes pasaron de 5 a 8 % de todas las muertes de un distrito. ¿Hubo más accidentes mortales?
:::opciones
- No se sabe: pudieron bajar las otras causas :: Correcto. Hace falta el número de muertes, o la tasa por habitante.
- Sí, 3 puntos más :: Son puntos de una parte, no muertes.
- Sí, 60 % más :: Eso creció la parte. Si el total bajó, los accidentes pueden ser los mismos.
:::
:::pista
¿Qué pasa con el 5 % si las muertes por infecciones bajan a la mitad?
:::
:::solución
Con 50 de 1000 y luego 50 de 625, la parte pasa de 5 a 8 % con los mismos accidentes.
:::

## Cuándo no vale
- **El total es una decisión y no un resultado.** Si la ley fija un porcentaje mínimo, el porcentaje es justo lo que hay que vigilar.
- **Los soles son de años distintos.** Primero se quita la inflación: [[deflactar]]. La parte no lo necesita.
- **Cambió lo que entra en el total.** Un rubro nuevo baja la parte de todos los demás: [[razon-partes]].

## En R
```r
parte <- function(p, g, G) p * (1 + g) / (1 + G)
parte(50, 0.20, 0.50)          # 40
parte(40, 0.10, 0.25)          # 35.2
0.25 * 700 - 0.20 * 1000       # -25
```

## Para el informe
"El gasto en parques subió de 500 a 600 mil soles. Su parte del presupuesto bajó de 50 a 40 % porque los demás rubros crecieron más."

## Dónde leerlo
Los <a href="https://compositionaldata.com/material/others/Lecture_notes_11.pdf" target="_blank" rel="noreferrer">apuntes de Pawlowsky-Glahn y otros</a> empiezan con lo que un porcentaje guarda y lo que pierde. En inglés.
