---
en: personal network size, known populations
simbolos: ["d"]
alias: [cuántas personas conoce alguien, tamaño de la red personal, número de conocidos, nombres para contar conocidos, how many people do you know, grado de una persona]
preguntas: ["¿A cuánta gente conoce una persona?", "¿Cómo pregunto algo que nadie puede contar?"]
respuesta: "Nadie sabe a cuánta gente conoce. Se le pregunta a cuántas personas conoce con ciertos nombres, y como se sabe cuánta gente los lleva, se calcula el total."
formula: |
  $$\hat d=\n{1}{N}\cdot\frac{\n{2}{\sum y_k}}{\n{3}{\sum N_k}}$$
  1 abajo | la población
  2 arriba | conocidos que llevan esos nombres
  3 abajo | habitantes que los llevan
  lee | la población, por los conocidos con esos nombres, dividido entre toda la gente que los lleva.
figura: conocidos-nombres
confunde:
  - [red-contactos, "**\"Basta preguntar: ¿a cuánta gente conoce?\"** Es falso. La gente contesta 50, 100 o 1000, sin poder contar. Esta ficha calcula ese número. La otra lo usa para estimar el tamaño de un grupo."]
---
## La idea
¿A cuántas personas conoces? No lo sabes, y nadie lo sabe. Pero sí puedes contestar: "¿a cuántas mujeres llamadas Teófila conoces?"

**Si en el país hay 1 Teófila por cada 1000 habitantes y conoces a una, conoces más o menos a 1000 personas.** Con un solo nombre es muy impreciso. Con diez o doce, mejora.

**Los nombres se eligen con cuidado:**
- **Poco comunes.** Nadie recuerda a todas las Marías. Un estudio recomienda nombres que lleve entre el 0.1 % y el 0.2 % de la gente.
- **De todas las edades y de los dos sexos.** Si todos son nombres de abuelas, los jóvenes parecerán conocer a poca gente.
- **Sin apodos.** Quien se llama Teófila y a quien todos dicen Tina no aparece.

También sirven otros grupos de tamaño conocido, como bomberos o mellizos. Los nombres tienen una ventaja: de casi todos los conocidos se sabe el nombre.

**Cuántos salen.** Con 1370 adultos de Estados Unidos y doce nombres, la mitad conocía a menos de 472 personas. El promedio fue 611, porque unos pocos conocen a muchísima gente.

## Un ejemplo resuelto
Son datos inventados. Una región tiene 1 000 000 de habitantes. Se usan seis nombres:

| | Los llevan | Conoce la persona |
|:--|--:|--:|
| Los seis nombres juntos | 12 000 | 5 |

:::anota
$$\hat d=1\,000\,000\cdot\frac{\n{1}{5}}{\n{2}{12\,000}}=417$$
1 arriba | conocidos con esos nombres
2 abajo | habitantes con esos nombres
:::
**Una sola persona da un número muy incierto.** Si conociera a una más, saldrían 500. Lo que se usa es la suma de toda la muestra, y ahí esos saltos se compensan.

## Problemas
### Conocidos de una persona
Una región tiene 600 000 habitantes. Tres nombres los llevan 2000, 3000 y 5000 personas. Alguien conoce a 1, 0 y 3. ¿A cuántas personas conoce, según el método?
:::respuesta 240
Correcto.
:::
:::si 220
Calculaste cada nombre por separado y promediaste. Así, un nombre raro pesa tanto como uno común, y el error crece.
:::
:::si 720
Dividiste entre el promedio de los tres. Va entre la suma.
:::
:::pista
Conoce a 4 de los 10 000 que llevan esos nombres.
:::
:::solución
$$600\,000\cdot\frac4{10\,000}=240$$
:::
### Elección de nombres
¿Qué lista sirve mejor?
:::opciones
- Doce nombres poco comunes, de mujer y de hombre, de distintas épocas :: Correcto. Se recuerdan bien, y juntos se parecen a la población.
- Doce nombres muy comunes :: La gente no recuerda a todos los Juan que conoce, y contesta de menos.
- Un solo nombre muy raro :: Casi todos dirán cero, y el resultado dependerá de unos pocos.
:::
:::pista
¿De cuáles puede acordarse alguien?
:::
:::solución
La primera. El registro de identidad dice cuánta gente lleva cada nombre, y de qué edad.
:::
### Comprobación del método
¿Cómo se puede saber si las preguntas funcionan, antes de usarlas para un grupo desconocido?
:::opciones
- Dejar fuera un nombre, estimar cuánta gente lo lleva y compararlo con el registro :: Correcto. Se repite con cada nombre. Si las estimaciones se alejan, algo anda mal.
- Preguntar si la persona está segura :: Se puede estar seguro y equivocado.
- Hacer más entrevistas :: Baja el azar. No dice si el método se inclina hacia un lado.
:::
:::pista
¿De qué grupo ya se conoce la respuesta?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No hay un registro de nombres.** Se usan otros grupos con conteo confiable, y del mismo lugar y año.
- **Los nombres dependen de la zona.** Un nombre común en Puno puede no existir en Piura. Los tamaños se toman de donde vive la gente.
- **Se conoce a quien se parece.** Los jóvenes conocen a más jóvenes. La lista debe tener nombres de cada edad.
- **Se redondea.** Muchos dicen 5, 10 o 20. Con nombres poco comunes pasa menos.

## En R
```r
conoce <- function(N, y, Nk) N * sum(y) / sum(Nk)
c(ejemplo = conoce(1e6, 5, 12000), problema = conoce(6e5, c(1, 0, 3), c(2000, 3000, 5000)))    # 416.7 240.0
6e5 * mean(c(1, 0, 3) / c(2000, 3000, 5000))      # 220
```

## Para el informe
:::anota
"El número de conocidos se estimó con {1:doce nombres poco comunes, según el registro de identidad}. La mediana es {2:470 personas}. Al {3:dejar fuera cada nombre}, el error típico de la estimación fue de 15 %."
1 arriba | de dónde sale
2 abajo | mediana, porque unos pocos conocen a muchos
3 abajo | la comprobación
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3666355" target="_blank" rel="noreferrer">McCormick, Salganik y Zheng (2010)</a>, abierto y en inglés. Qué nombres elegir, y los resultados con 1370 adultos.
- <a href="https://arxiv.org/pdf/2011.12516v2" target="_blank" rel="noreferrer">Una revisión de los métodos de red</a>, abierta y en inglés. Otras maneras de estimar a cuánta gente se conoce.
