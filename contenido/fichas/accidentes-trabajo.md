---
en: injury frequency rate, severity rate
simbolos: ["A", "T"]
alias: [índice de frecuencia, índice de gravedad, índice de accidentabilidad, seguridad y salud en el trabajo, SST, accidentes de trabajo, injury rate]
preguntas: ["¿Cómo comparo los accidentes de dos obras?", "¿Cómo se calcula el índice de frecuencia de accidentes?"]
respuesta: "Cuenta los accidentes por cada millón de horas trabajadas. Así se comparan una obra grande y una chica. El de gravedad cuenta días perdidos en lugar de accidentes."
formula: |
  $$\text{frecuencia}=\frac{\n{1}{A}\cdot\n{2}{1\,000\,000}}{\n{3}{T}}$$
  1 arriba | accidentes del periodo
  2 arriba | para no usar decimales diminutos
  3 abajo | horas trabajadas por todos
  lee | la frecuencia son los accidentes por un millón, entre las horas trabajadas.
figura: accidentes-trabajo
confunde:
  - [muertes-transito, "Tiene el mismo problema: elegir entre qué se divide. Allá son habitantes, autos o kilómetros."]
---
## La idea
Una obra tuvo tres accidentes y otra, uno. La primera tiene diez veces más gente. **Se comparan accidentes por hora de exposición, no accidentes.**

$A$ son los accidentes y $T$, las horas trabajadas por todo el personal. En el Perú se usan tres índices:

- **Frecuencia:** accidentes por millón de horas.
- **Gravedad:** días perdidos por millón de horas.
- **Accidentabilidad:** los dos multiplicados, entre mil.

**El primero depende de lo que se reporta.** El de gravedad es más difícil de esconder, aunque un solo caso serio lo mueve entero.

## Un ejemplo resuelto
Datos inventados. En un año, 200 personas trabajaron 480 000 horas y hubo tres accidentes, con 60 días perdidos:
:::anota
$$\frac{\n{1}{3}\cdot\n{2}{1\,000\,000}}{\n{3}{480\,000}}=6.25$$
1 arriba | accidentes con descanso
2 arriba | por millón de horas
3 abajo | 2400 horas por persona
:::
La gravedad es $60\cdot1\,000\,000/480\,000=125$ y la accidentabilidad, $6.25\cdot125/1000=0.78$.

Con dos accidentes menos la frecuencia sería 2.08. **Con números tan chicos, bajar de tres a uno puede ser suerte.** Conviene mirar varios años.

## Problemas
### Frecuencia de una obra
Una obra trabajó 800 000 horas y tuvo cuatro accidentes. ¿Cuál es su índice de frecuencia?
:::respuesta 5
Correcto.
:::
:::si 0.2
Dividiste las horas entre los accidentes, en millones.
:::
:::si 3.2
Multiplicaste por las horas en millones. Se divide.
:::
:::pista
Cuatro millones entre 800 000.
:::
:::solución
$4\,000\,000/800\,000=5$.
:::
### Gravedad
En 600 000 horas se perdieron 90 días por accidentes. ¿Cuál es el índice de gravedad?
:::respuesta 150
Correcto.
:::
:::si 54
Multiplicaste por las horas en millones. Se divide.
:::
:::pista
Días por millón de horas.
:::
:::solución
$90\cdot1\,000\,000/600\,000=150$.
:::
### Cero accidentes
Una empresa ofrece un bono si no hay accidentes. Al año siguiente reporta cero y antes tenía seis. ¿Mejoró la seguridad?
:::opciones
- No se sabe: el bono también premia callar :: Correcto. Se compara con las atenciones médicas y con lo que cuentan los trabajadores.
- Sí, bajó de seis a cero :: Bajó el número reportado.
- No, seguro mienten :: Tampoco se sabe. Hay que verificar.
:::
:::pista
¿Quién pierde dinero si alguien avisa que se lastimó?
:::
:::solución
La primera. Es un [[trampas-meta|efecto de premiar una meta]].
:::

## Cuándo no vale
- **Si los contratistas no se cuentan,** los accidentes se van con ellos y el índice baja.
- **Un accidente mortal no son "días perdidos".** Se informa aparte, siempre, con lo que se cambió.
- **Comparar rubros** solo muestra que construir es más peligroso que facturar.

## Para el informe
:::anota
"Hubo 6.25 accidentes por millón de horas, {1:tres en el año}. {2:Son pocos para afirmar que bajó}."
1 arriba | la cantidad, junto al índice
2 abajo | lo que no se puede concluir
:::

## Dónde leerlo
- Modelo.pe, <a href="https://modelo.pe/registro-de-estadisticas-de-seguridad-y-salud-en-el-trabajo-indices-de-frecuencia-y-gravedad/" target="_blank" rel="noreferrer">registro de estadísticas de seguridad</a>. Las tres fórmulas y las normas peruanas que piden el registro. Para un informe conviene citar la norma misma, que aquí no se leyó.
