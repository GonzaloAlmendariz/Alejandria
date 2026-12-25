---
en: data verification factor, data quality audit
alias: [verificación de registros, calidad de registros administrativos, factor de verificación, auditoría de datos, recuento, verification factor, data quality assessment, DQA, subregistro, sobrerregistro]
preguntas: ["¿Le puedo creer a los registros del programa?", "¿Cómo compruebo las cifras que mandan los centros?"]
respuesta: "Se eligen algunos centros, se vuelve a contar en sus cuadernos y se divide lo contado entre lo informado. Menos de uno quiere decir que informaron de más."
formula: |
  $$\text{factor}=\frac{\n{1}{\text{contado}}}{\n{2}{\text{informado}}}$$
  1 arriba | lo que hay en los cuadernos
  2 abajo | lo que el centro envió
  lee | el factor es lo que se volvió a contar entre lo que se había informado.
figura: verificar-registros
confunde:
  - [supervision, "La supervisión de campo comprueba entrevistas de una encuesta. Aquí se comprueban registros que un programa junta todos los días."]
  - [cobertura, "**\"Si los registros están completos, la cobertura es correcta.\"** Es falso. El registro da el número de atenciones. Falta saber si son personas distintas y sobre qué total se divide."]
---
## La idea
Un programa informa 5000 atenciones. Antes de usar esa cifra conviene hacer cuatro preguntas:

1. **¿Está completa?** Cuántos de los informes que debían llegar llegaron, y cuántos a tiempo.
1. **¿Tiene sentido por dentro?** Un centro que salta de 40 a 400, o más terceras dosis que primeras.
1. **¿Coincide con otra fuente?** Una encuesta, las compras de insumos, el padrón.
1. **¿Coincide con el cuaderno?** Es la **verificación**: se va al centro y se vuelve a contar.

**Cómo se lee el factor.** En salud se suele aceptar entre 0.9 y 1.1. Menos de 0.9: se informó de más. Más de 1.1: se informó de menos.

**Qué centros visitar.** Se eligen al azar, con más probabilidad para los más grandes ([[dos-etapas|probabilidad proporcional al tamaño]]). Si se van a revisar los sospechosos, se hace aparte: sirven para corregir, no para calcular el total.

## Un ejemplo resuelto
Se visitan tres centros. Cifras inventadas.

| Centro | Informado | Contado | Factor |
|:--|--:|--:|--:|
| Norte | 120 | 108 | 0.9 |
| Centro | 200 | 150 | 0.75 |
| Sur | 80 | 84 | 1.05 |
| **Total** | 400 | 342 | **0.855** |

El factor del conjunto se saca con los totales, no con el promedio de los tres factores, que daría 0.9 y le daría a Sur tanto peso como a Centro.

**Total corregido.** Si la región informó 5000 atenciones, la mejor estimación es $5000\cdot0.855=4275$. Es un [[razon|estimador de razón]], y con tres centros su margen es muy grande.

**Después se busca por qué.** En Centro se anotaba como atención cada visita a la farmacia. No era mentira: usaban otra definición.

## Problemas
### Un centro
Un centro informó 240 controles y en el cuaderno hay 180. ¿Cuál es el factor?
:::respuesta 0.75
Correcto: informó de más.
:::
:::si 1.3333
Dividiste lo informado entre lo contado.
:::
:::pista
Lo contado va arriba.
:::
:::solución
$180/240=0.75$.
:::
### Corregir el total
En una muestra al azar de centros se informaron 1500 atenciones y se contaron 1200. Toda la región informó 3000. ¿Cuántas hubo, según la muestra?
:::respuesta 2400 atenciones
Correcto.
:::
:::si 3750
Multiplicaste por el factor al revés.
:::
:::si 2700
Restaste las 300 de la muestra. En el resto de la región también se informó de más.
:::
:::pista
El factor es $1200/1500$.
:::
:::solución
$3000\cdot0.8=2400$.
:::
### Un factor perfecto
Diez centros suman 1000 informados y 1000 contados: factor de 1. Cinco tienen factor de 0.7 y cinco, de 1.3. ¿Qué dices en el informe?
:::opciones
- Que el total es confiable y el dato de cada centro no lo es :: Correcto. Los errores se compensan al sumar. Para comparar centros o pagar por atención, esos datos no sirven.
- Que la calidad de los registros es muy buena :: Lo es solo para el total, y por suerte.
- Que hay que descartar todo :: El total se puede usar, diciendo su límite.
:::
:::pista
¿Para qué se va a usar el dato: para el total o para cada centro?
:::
:::solución
La primera. Conviene informar el factor del total y cuántos centros quedan entre 0.9 y 1.1.
:::

## Cuándo no vale
- **Si el cuaderno también está mal,** contar dos veces da lo mismo dos veces. Se llama a algunos usuarios para comprobar.
- **Un buen factor no dice nada de la atención.** Solo que se contó bien.
- **Avisar qué día y qué indicador se revisará** da tiempo a completar cuadernos.
- **Cada indicador tiene el suyo.** En 76 centros de Ruanda, los partos coincidían en casi todos (99 %), y los controles prenatales a tiempo, solo en uno de cada cuatro.

## Para el informe
:::anota
"Se revisaron {1:12 centros elegidos al azar}. Por cada 100 atenciones informadas se encontraron {2:86 en los registros}. {3:La mayor parte de la diferencia viene de contar visitas a la farmacia}, y no de datos inventados."
1 arriba | cómo se eligieron
2 abajo | el factor, en palabras
3 abajo | la causa, para poder corregirla
:::

## Dónde leerlo
- Organización Mundial de la Salud, <a href="https://cdn.who.int/media/docs/default-source/data-quality-pages/2021_dqa_module-1-framework-and-metrics-19-04-21.pdf" target="_blank" rel="noreferrer">Data quality assurance, módulo 1</a>, en inglés. Ordena las preguntas y propone límites para cada una.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7367468" target="_blank" rel="noreferrer">El estudio de 76 centros de Ruanda</a>, abierto y en inglés. Se leyó casi completo.
