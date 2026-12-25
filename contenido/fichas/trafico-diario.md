---
en: annual average daily traffic
simbolos: [IMDA]
alias: [imda, imd, índice medio diario anual, tráfico diario, estudio de tráfico, conteo vehicular, volumen vehicular, tránsito promedio diario, AADT, garita]
preguntas: ["¿Cuántos autos pasan al día por una carretera?", "¿Cómo paso un conteo de una semana a un año?"]
respuesta: "Se cuentan los vehículos durante una semana, se promedia por día y se corrige según el mes. La corrección sale de un peaje que cuenta todo el año."
formula: |
  $$\text{IMDA}=\n{1}{\frac{\sum_{j=1}^7V_j}{7}}\cdot\n{2}{F}$$
  1 abajo | promedio de los siete días contados
  2 arriba | corrección del mes
  lee | el promedio diario de una semana, por la corrección de ese mes.
figura: trafico-diario
confunde:
  - [conteo-asistentes, "**\"Conté el martes y pasaron 3000: son 3000 al día.\"** Es falso: el domingo y las fiestas se mueven distinto. La otra ficha cuenta gente que entra y sale de un lugar. Aquí, vehículos que pasan por un punto, llevados a un año."]
---
## La idea
Una carretera se diseña para los vehículos que pasan en un día promedio del año. Contar los 365 días en todas las pistas es imposible. Se hace así:

1. **En la carretera del proyecto** se cuenta una semana entera, las 24 horas, por tipo de vehículo.
1. **En un peaje cercano** que cuenta todo el año se mira qué tan especial es ese mes.
1. Se multiplica.

**El factor del mes** es el promedio diario del año en el peaje, dividido entre el promedio diario de ese mes. Si en febrero pasan más autos que en un mes normal, el factor es menor que 1 y corrige hacia abajo.

**Autos y camiones van por separado.** En un estudio peruano, los factores de un mismo peaje eran 1.061 para livianos y 1.015 para pesados. Los camiones casi no cambian con las vacaciones.

**Lo que supone:** que tu carretera se mueve durante el año igual que la del peaje. Una pista a la playa no se corrige con el peaje de la sierra.

**Para seguir la economía,** el INEI publica cada mes un índice con lo que pasa por 67 peajes. En algunos departamentos, como Loreto o Ucayali, no hay ninguno: ahí el índice no dice nada.

## Un ejemplo resuelto
Son datos inventados. En una semana de febrero pasaron, de lunes a domingo, 900, 850, 880, 900, 1100, 1300 y 1070 autos.
:::anota
$$\n{1}{\frac{7000}{7}}=1000\qquad 1000\cdot\n{2}{\frac{4500}{5000}}=900$$
1 abajo | promedio de la semana
2 abajo | en el peaje: día promedio del año, entre día promedio de febrero
:::
**El IMDA es 900.** El que contó solo el sábado habría dicho 1300.

## Problemas
### De la semana al año
En una semana pasaron 4200 camiones. El factor del mes para pesados es 1.05. ¿Cuál es el IMDA de camiones?
:::respuesta 630
Correcto.
:::
:::si 600
Falta la corrección del mes.
:::
:::si 4410
Falta dividir entre los siete días.
:::
:::pista
$4200/7=600$.
:::
:::solución
$$600\cdot1.05=630$$
:::
### Factor de un mes
En un peaje, el promedio diario del año es 6000 vehículos y el de julio, 7500. ¿Cuál es el factor de julio?
:::respuesta 0.8
Correcto. Un conteo hecho en julio se corrige hacia abajo.
:::
:::si 1.25
Está al revés: eso agrandaría más un mes que ya es alto.
:::
:::si 1500
Esa es la resta. El factor es un cociente.
:::
:::pista
El año entre el mes.
:::
:::solución
$$\frac{6000}{7500}=0.8$$
:::
### Conteo de tres días
El presupuesto alcanza para tres días. ¿Cuáles conviene contar?
:::opciones
- Un día de trabajo, un sábado y un domingo, y dar peso 5 al primero :: Correcto. Los días de trabajo se parecen entre sí. El promedio es $(5L+S+D)/7$.
- Martes, miércoles y jueves :: Salen parecidos y no dicen nada del fin de semana.
- Viernes, sábado y domingo :: Suelen ser los de más autos. El promedio saldría alto.
:::
:::pista
¿Cuántos días de trabajo tiene una semana?
:::
:::solución
La primera. Con siete días el resultado es más firme: un paro o una lluvia pesa menos.
:::

## Cuándo no vale
- **Hubo algo raro esa semana.** Un bloqueo, un feriado largo, una feria. Se anota y se repite.
- **El peaje no se parece.** Se compara el perfil por día y por tipo de vehículo antes de usarlo.
- **El camino evita el peaje.** Los camiones pesados a veces toman otra ruta.
- **Para la hora más cargada.** El promedio diario no dice cuántos pasan a las 7 de la mañana.

## En R
```r
V <- c(900, 850, 880, 900, 1100, 1300, 1070)
c(semana = mean(V), IMDA = mean(V) * 4500 / 5000)            # 1000 900
c(4200 / 7 * 1.05, 6000 / 7500)                              # 630.0 0.8
```

## Para el informe
:::anota
"El IMDA es de {1:900 vehículos}, {2:a partir de un conteo de siete días de 24 horas en febrero}. {3:Se corrigió con los factores del peaje más cercano, de 2025}."
1 arriba | el resultado
2 abajo | qué se contó
3 abajo | con qué se llevó al año
:::

## Dónde leerlo
- <a href="https://repositorio.unica.edu.pe/bitstreams/ab4fb28f-2b0b-43c2-b136-525fc8edd459/download" target="_blank" rel="noreferrer">Tesis de la Universidad de Ica</a>, abierta. Un estudio completo, con los factores de un peaje. No se pudo abrir el manual del ministerio.
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/boletines/03-informe-tecnico-flujo-vehicular-enero-2025.pdf" target="_blank" rel="noreferrer">INEI, flujo vehicular de enero de 2025</a>, abierto. Qué peajes entran en el índice.
