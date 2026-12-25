---
en: weight share method
simbolos: ["w_H"]
alias: [peso compartido, weight share method, reparto de pesos, personas que se unen a un hogar, peso transversal de un panel, peso longitudinal, nuevos miembros del hogar]
preguntas: ["¿Qué peso lleva alguien que entró al hogar después?", "¿Con qué peso analizo una ronda del panel?"]
respuesta: "Es una regla para dar peso a un hogar al que se unió gente. Se suman los pesos de los sorteados y se divide entre todos los que pudieron serlo."
formula: |
  $$w_H=\frac{\n{1}{\sum_{i\,\in\,\text{sorteados}}w_i}}{\n{2}{M}}$$
  1 arriba | pesos de los que entraron en la muestra inicial
  2 abajo | miembros que ya estaban en la población al inicio
  lee | la suma de los pesos de los sorteados, dividida entre los miembros del hogar que existían cuando se sorteó.
figura: peso-compartido
confunde:
  - [peso, "**\"El que se unió al hogar no se sorteó, así que lleva peso cero.\"** Es falso para describir la población de hoy. Lleva el peso del hogar. En la otra ficha está el peso de un sorteo simple. Aquí, el de un hogar que se fue juntando."]
---
## La idea
En 2024 sorteaste a Rosa, que vivía sola. En 2026 vive con Luis, a quien nadie sorteó. Entrevistas a los dos. ¿Qué peso lleva cada uno?

**Luis tuvo su oportunidad.** En 2024 vivía en otra casa que también pudo salir. Si le dieras a la pareja el peso de Rosa, contarías de más: a ese hogar se podía llegar por dos caminos, por ella o por él.

**La regla.** Se suman los pesos de quienes sí se sortearon y se divide entre todos los miembros que existían en 2024. Rosa pesaba 500 y Luis no salió: $(500+0)/2=250$. **Los dos llevan 250.**

**Quien no existía en 2024 no se cuenta abajo.** Si nace una hija, no pudo salir en aquel sorteo. El hogar sigue con 250, y ella también lleva 250.

**Hay dos pesos y sirven para cosas distintas:**

| Pregunta | Peso | Quiénes |
|:--|:--|:--|
| ¿Cómo es el país en 2026? | Transversal, compartido | Todos los que viven en el hogar |
| ¿Cómo cambió la gente de 2024? | Longitudinal | Solo los sorteados en 2024 |

## Un ejemplo resuelto
Son datos inventados. Un hogar de 2026 tiene cuatro personas:

| | En la muestra de 2024 | Peso de 2024 |
|:--|:--|--:|
| Ana | Sí | 300 |
| Su hermano | Sí | 300 |
| Su esposo, que se mudó con ella | No | 0 |
| Su hijo, nacido en 2025 | No existía | |

:::anota
$$w_H=\frac{\n{1}{300+300+0}}{\n{2}{3}}=200$$
1 arriba | los sorteados
2 abajo | el hijo no pudo salir en 2024
:::
**Cada uno de los cuatro lleva 200.** Con el peso de Ana se diría que hay 300 hogares como este por cada uno, y hay 200.

**Por qué funciona.** Si se repitiera el sorteo de 2024 muchas veces, cada miembro aportaría en promedio $1/M$. Entre los tres suman 1, y el hogar se cuenta una vez.

## Problemas
### Hogar que se formó después
Dos personas sorteadas, con peso 240 cada una, viven ahora con dos que no salieron en la muestra. Las cuatro existían al inicio. ¿Qué peso lleva el hogar?
:::respuesta 120
Correcto.
:::
:::si 240
Es el peso de una sorteada. El hogar tenía cuatro caminos para entrar.
:::
:::si 480
Falta dividir entre los cuatro.
:::
:::pista
La suma de los pesos es 480.
:::
:::solución
$$\frac{240+240+0+0}4=120$$
:::
### Bebé en el hogar
Una pareja fue sorteada completa, con peso 150 cada uno. El año pasado tuvieron un bebé. ¿Qué peso lleva el bebé en el análisis de este año?
:::respuesta 150
Correcto.
:::
:::si 100
Dividiste entre tres. El bebé no existía cuando se hizo el sorteo.
:::
:::si 0
Con peso cero, los niños nacidos desde el inicio faltarían en el país.
:::
:::pista
¿Entre cuántos se divide?
:::
:::solución
$$\frac{150+150}2=150$$
Lo llevan los tres.
:::
### Peso para medir un cambio
Quieres saber qué parte de los pobres de 2024 dejó de serlo en 2026. ¿Qué peso usas?
:::opciones
- El longitudinal, solo con los sorteados en 2024 :: Correcto. La pregunta es por la gente de 2024. Quien se unió después no tiene dato de ese año.
- El compartido, con todos los miembros :: Sirve para describir 2026. De los que se unieron no se sabe si eran pobres en 2024.
- Ninguno, porque es un panel :: Los pesos del sorteo siguen haciendo falta, y además hay que corregir por quienes se fueron.
:::
:::pista
¿De qué año es la población de la pregunta?
:::
:::solución
La primera. Ese peso se corrige por las [[perdidas-panel|pérdidas del panel]].
:::

## Cuándo no vale
- **Llegó gente nueva al país.** Un hogar donde nadie estaba en 2024 no tiene ningún camino para entrar. Hace falta una muestra de refresco.
- **No se sabe quién existía al inicio.** Se pregunta a cada miembro nuevo dónde vivía en la fecha del sorteo.
- **Se busca la menor varianza.** Dividir por igual no usa el peso de los que no salieron. Si se conociera, se podría repartir mejor.
- **Hubo pérdidas.** Antes de compartir, cada peso se corrige por quienes dejaron de contestar.

## En R
```r
comparte <- function(w, existian) sum(w) / existian
c(ejemplo = comparte(c(300, 300, 0), 3), cuatro = comparte(c(240, 240, 0, 0), 4), bebe = comparte(c(150, 150), 2))    # 200 120 150
```

## Para el informe
:::anota
"Los resultados de 2026 usan {1:un peso por hogar, compartido entre sus miembros}. Los cambios entre 2024 y 2026 usan {2:el peso de las personas sorteadas en 2024}. {3:Los hogares llegados al país después de esa fecha no están representados}."
1 arriba | para describir hoy
2 abajo | para medir el cambio
3 abajo | el límite del panel
:::

## Dónde leerlo
- <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2013001/article/11827/section3-eng.htm" target="_blank" rel="noreferrer">Un panel de hogares en Statistics Canada (2013)</a>, abierto y en inglés. Los pasos completos, con falta de respuesta y ajuste final.
- <a href="https://www150.statcan.gc.ca/n1/en/catalogue/12-001-X199500114413" target="_blank" rel="noreferrer">Lavallée (1995)</a>, resumen en inglés. De dónde viene la regla.
