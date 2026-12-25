---
en: Demographic and Health Survey, DHS Peru
simbolos: []
alias: [endes, dhs, encuesta demográfica y de salud familiar, hv005, v005, hv001, hv022, peso15_amas, salud materna, anemia, demographic and health survey]
preguntas: ["¿Cómo se usa la ENDES?", "¿Por qué el peso viene en millones?", "¿Qué peso uso para niños, mujeres o adultos?"]
respuesta: "Es la encuesta anual del INEI sobre salud, niñez y fecundidad. Cada archivo tiene su población y su peso, y el peso se divide entre un millón."
formula: |
  $$\n{1}{w}=\frac{\n{2}{\text{HV005}}}{\n{3}{1\,000\,000}}$$
  1 abajo | el peso listo para usar
  2 arriba | como viene en la base, sin decimales
  3 abajo | devuelve los seis decimales
  lee | la columna del peso dividida entre un millón.
figura: endes
confunde:
  - [enaho, "**\"La suma de los pesos de la ENDES es la población del país.\"** Es falso. En este tipo de encuesta los pesos suelen promediar 1: sirven para porcentajes y promedios. Los factores de la ENAHO sí suman hogares o personas."]
---
## La idea
La ENDES sigue el modelo de las encuestas DHS, que se hacen en muchos países con preguntas parecidas. Por eso sus variables tienen códigos como `HV001`. Estos son los datos de su diseño de 2026, según la ficha técnica:

| Dato | ENDES 2026 |
|:--|:--|
| Muestra | 36 760 viviendas en 3254 conglomerados |
| Por conglomerado | 10 viviendas en ciudad, 15 en zona rural |
| Sorteo | Dos etapas, equilibrado |
| Resultados anuales | País, urbano y rural, regiones naturales, 24 departamentos y Callao |
| Resultados semestrales | País, urbano y rural, regiones naturales |

Equilibrado quiere decir que se usa el [[cubo|método del cubo]] para que la muestra reproduzca datos ya conocidos.

**Lo que cambia entre archivos es a quién se entrevistó.** Y con eso, el peso:

| Tema | Población | Peso | Conglomerado |
|:--|:--|:--|:--|
| Hogar, anemia y desnutrición en menores de 5 | Todos en el hogar | `HV005` | `HV001` |
| Fecundidad, embarazo, violencia | Mujeres de 12 a 49 | `V005` | `V001` |
| Presión, diabetes, salud mental | Una persona de 15 o más por hogar | `PESO15_AMAS` | `QHCLUSTER` |

En la tercera fila se sortea a **una sola persona por hogar**. Su peso ya incluye ese sorteo, y con el peso del hogar saldría mal.

**El estrato** es `HV022` para el hogar y para la persona de 15 o más, y `V022` para las mujeres.

## Un ejemplo resuelto
Tres menores en una base inventada, con su peso como viene:

| Menor | HV005 | Peso | ¿Anemia? |
|:--|:--|:--|:--|
| 1 | 800 000 | 0.8 | Sí |
| 2 | 1 700 000 | 1.7 | No |
| 3 | 500 000 | 0.5 | Sí |

:::anota
$$\frac{\n{1}{0.8+0.5}}{\n{2}{0.8+1.7+0.5}}=\frac{1.3}{3.0}=43.3\,\%$$
1 arriba | los pesos de quienes tienen anemia
2 abajo | todos los pesos
:::
Sin pesos saldría 66.7 %. **Dividir entre un millón no cambia el porcentaje,** porque está arriba y abajo. Cambia los totales, y evita que un programa crea que hay millones de casos.

## Problemas
### Porcentaje con peso
Tres mujeres tienen `V005` de 1 500 000, 500 000 y 2 000 000. Solo la primera usa un método anticonceptivo moderno. ¿Qué porcentaje sale con pesos?
:::respuesta 37.5 %
Correcto: 1.5 de 4.
:::
:::si 33.3
Contaste una de tres. Cada mujer tiene su peso.
:::
:::si 60
Dividiste 1.5 entre los otros dos pesos. El total incluye también a la primera.
:::
:::pista
Los pesos son 1.5, 0.5 y 2.
:::
:::solución
$$\frac{1.5}{1.5+0.5+2}=\frac{1.5}{4}=37.5\,\%$$
:::
### Peso para la presión arterial
Vas a calcular qué porcentaje de adultos tiene la presión alta. ¿Qué peso usas?
:::opciones
- El de personas de 15 años o más :: Correcto. En cada hogar se midió a una sola persona. En un hogar de cinco adultos, ella representa a los cinco.
- El del hogar, porque la persona vive ahí :: Contaría igual a quien vive solo y a quien salió entre cinco. Quedarían de más los que viven solos.
- El de mujeres, porque son las que más contestan :: Ese es de otra población, y deja fuera a los hombres.
:::
:::pista
¿A cuántas personas del hogar se les midió la presión?
:::
:::solución
La primera. El sorteo dentro del hogar está en [[persona-hogar|selección de una persona por hogar]].
:::

## Cuándo no vale
- **No da el total de personas con anemia.** Se calcula el porcentaje y se multiplica por la población proyectada.
- **Quién cuenta como residente.** Muchos resultados usan a quienes durmieron ahí la noche anterior. Hay que aplicar el mismo filtro que la tabla que quieres repetir.
- **Una parte de los conglomerados se repite de un año a otro.** Al comparar dos años, las muestras no son del todo independientes.
- **Datos de 2026.** Cada año se revisa la ficha, porque cambian tamaños y módulos.
- **La tasa global de fecundidad no es un promedio de hijos ya nacidos.** Se arma con las tasas de cada edad: [[fecundidad]].

## En R
```r
hv005 <- c(800000, 1700000, 500000); anemia <- c(1, 0, 1)
round(100 * weighted.mean(anemia, hv005 / 1e6), 1)   # 43.3
# con la base:
# d <- svydesign(ids = ~HV001, strata = ~HV022, weights = ~I(HV005 / 1e6), data = b, nest = TRUE)
```

## Para el informe
:::anota
"Fuente: INEI, ENDES 2026. {1:Niñas y niños de 6 a 59 meses}. Porcentajes {2:con el peso del hogar}."
1 arriba | la población exacta del indicador
2 abajo | cada archivo tiene el suyo
:::

## Dónde leerlo
- <a href="https://cdn.www.gob.pe/uploads/document/file/3041581/8604-ficha-tecnica-2026.pdf" target="_blank" rel="noreferrer">INEI, ficha técnica de la ENDES 2026</a>, abierta. Dice el peso, el estrato y el conglomerado de cada archivo.
- <a href="https://proyectos.inei.gob.pe/endes/2022/DOCUMENTOS/FICHA_TECNICA_ENDES_2022.pdf" target="_blank" rel="noreferrer">INEI, ficha técnica de la ENDES 2022</a>, abierta. Explica cómo rota la muestra.
