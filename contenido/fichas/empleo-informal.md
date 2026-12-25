---
en: informal employment, informal sector
simbolos: []
alias: [informalidad, tasa de informalidad, trabajo informal, sector informal, empleo sin beneficios, economía informal, informal employment]
preguntas: ["¿Cómo se mide la informalidad?", "¿Qué diferencia hay entre empleo informal y sector informal?"]
respuesta: "Es la parte de los trabajadores cuyo empleo no tiene los beneficios de ley. Se mira el empleo de cada persona, aunque la empresa sea formal."
formula: |
  $$\text{informalidad}=\frac{\n{1}{I_d}+\n{2}{I_f}}{\n{3}{O}}$$
  1 arriba | en negocios informales
  2 arriba | en todo lo demás
  3 abajo | todos los que trabajan
  lee | los empleos informales, dentro y fuera de los negocios informales, entre todos los ocupados.
figura: empleo-informal
confunde:
  - [empleo, "**\"Un trabajador de una empresa formal tiene un empleo formal.\"** Es falso si no le pagan el seguro: su empleo es informal. En la otra ficha se separa a quien trabaja de quien busca. Aquí se parte a los que ya trabajan."]
---
## La idea
Hay dos preguntas y se mezclan todo el tiempo.

- **¿Cómo es el negocio?** El **sector informal** reúne los negocios que no son una sociedad y no están registrados en la administración tributaria.
- **¿Cómo es el empleo?** El **empleo informal** es el que no tiene los beneficios de ley, como seguro de salud, gratificación o vacaciones pagadas.

El INEI cuenta como empleo informal, según lo que hace la persona:

| Trabaja como | Es informal si |
|:--|:--|
| Independiente o dueño | su negocio es del sector informal |
| Asalariado | su empleador no le paga un seguro social |
| Familiar sin pago | siempre |

**Se divide entre los que trabajan.** No entre toda la población ni entre los negocios.

**Una parte grande no se ve en la calle.** En el Perú, en 2023, el 56.5 % de los trabajadores estaba en el sector informal. Otro 14.7 % tenía un empleo informal fuera de él: en empresas registradas, en el Estado o en casas. Juntos son cerca del 71 %.

**Y producen menos de lo que pesan.** Ese mismo año el sector informal hizo el 18.3 % de la producción del país. Son dos porcentajes distintos: uno es de personas y el otro, de dinero.

## Un ejemplo resuelto
Son datos inventados. En una ciudad trabajan 1000 personas:

| | Empleo informal | Empleo formal | Total |
|:--|--:|--:|--:|
| Negocio informal | 480 | 0 | 480 |
| Empresa, Estado u hogar | 160 | 360 | 520 |

:::anota
$$\frac{480+\n{1}{160}}{1000}=64\,\%$$
1 arriba | no aparecen si solo se miran los negocios
:::
**De los 520 que trabajan fuera de los negocios informales, 160 no tienen beneficios: el 31 %.** Una campaña para registrar negocios no los toca. Una de inspección del trabajo, sí.

## Problemas
### Tasa de empleo informal
En un distrito trabajan 800 personas. Hay 360 en negocios informales y 140 sin beneficios en empresas registradas. ¿Cuál es la tasa de empleo informal?
:::respuesta 62.5 % 0.1
Correcto.
:::
:::si 45
Contaste solo a los de negocios informales. Faltan los 140 de las empresas.
:::
:::si 17.5
Son solo los de las empresas.
:::
:::pista
Se suman los dos grupos.
:::
:::solución
$$\frac{360+140}{800}=0.625$$
:::
### Dentro de las empresas
En el mismo tipo de cuenta, otra ciudad tiene 2000 trabajadores: 900 en negocios informales y 1100 en empresas. De los de empresas, 220 no tienen beneficios. ¿Qué porcentaje de los que trabajan en empresas tiene un empleo informal?
:::respuesta 20 %
Correcto.
:::
:::si 11
Dividiste entre todos los trabajadores. Se pregunta solo por los de empresas.
:::
:::si 56
Es la tasa de toda la ciudad.
:::
:::pista
¿Entre cuántos se divide si solo interesan las empresas?
:::
:::solución
$$\frac{220}{1100}=0.20$$
:::
### Dos cifras distintas
Un diario dice "la informalidad es de 71 %" y otro, "la economía informal es el 18 %". Los dos citan la misma fuente. ¿Quién se equivoca?
:::opciones
- Ninguno: una es de trabajadores y la otra, de producción :: Correcto. Mucha gente trabaja en negocios que producen poco cada uno. Lo que falta es decir de qué es cada porcentaje.
- El primero :: Es la parte de los que trabajan.
- El segundo :: Es la parte de lo que produce el país.
:::
:::pista
¿De qué total es cada porcentaje?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Se compara el campo con la ciudad.** Las chacras familiares cuentan como informales por definición. En 2025 el empleo informal rural era 94.8 % y el urbano, 64.5 %. Conviene dar aparte la tasa sin agricultura.
- **Se compara con otro país.** Cambia cómo se decide quién tiene beneficios. Se usa la serie armonizada de la OIT.
- **Se lee como evasión.** Aquí nadie midió impuestos. Muchos no ganan lo suficiente para pagarlos.
- **Alguien tiene dos trabajos.** Se clasifica el principal.

## En R
```r
c(ejemplo = 100 * (480 + 160) / 1000, fuera = 100 * 160 / 520)     # 64.00000 30.76923
c(100 * (360 + 140) / 800, 100 * 220 / 1100)                       # 62.5 20
# Con la encuesta y su diseño: svymean(~I(informal == 1), subset(diseno, ocupado == 1))
```

## Para el informe
:::anota
"{1:El 64 % de las personas que trabajan} tiene un empleo sin los beneficios de ley. {2:La cuarta parte de ellas está en empresas, instituciones u hogares}. {3:Se usó la definición del INEI, para el empleo principal}."
1 arriba | de quiénes es el porcentaje
2 abajo | 160 de 640
3 abajo | la definición, para poder comparar
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1996/libro.pdf" target="_blank" rel="noreferrer">Producción y empleo informal en el Perú, INEI</a>, abierto y en español. Las definiciones y las cifras de 2023.
- <a href="https://m.inei.gob.pe/media/MenuRecursivo/boletines/01-informe-tecnico-empleo-nacional.pdf" target="_blank" rel="noreferrer">Informe técnico de empleo nacional, INEI</a>, abierto y en español. Las tasas de 2025 en ciudad y campo.
