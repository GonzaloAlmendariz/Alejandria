---
en: what works, hot spots policing and lighting
simbolos: ["m", "d", "v", "q"]
alias: [qué funciona en seguridad, seguridad ciudadana, patrullaje, puntos críticos, alumbrado público, desplazamiento del delito, hot spots policing, street lighting, crime displacement]
preguntas: ["¿Más patrullaje baja el delito o lo mueve?", "¿Sirve iluminar las calles contra el robo?"]
respuesta: "Vigilar los puntos críticos suele bajar el delito ahí. Falta mirar las calles vecinas: en Bogotá los robos parecen haberse mudado."
formula: |
  $$\text{cambio}=\n{1}{m\,d}+\n{2}{v\,q}$$
  1 arriba | en las calles vigiladas
  2 abajo | en las vecinas
  lee | el cambio total es el de las calles vigiladas más el de las calles vecinas.
figura: funciona-seguridad
confunde:
  - [derrames, "Es la misma idea en general: lo que un programa causa en quien no lo recibió. Aquí se ve por qué un efecto pequeño en muchas calles pesa más que uno grande en pocas."]
  - [regresion-media, "**\"Pusimos patrullas en la peor esquina y bajaron los robos.\"** Es falso que eso baste. La peor esquina de este mes suele estar mejor el siguiente. La otra ficha explica por qué."]
---
## La idea
El delito se junta en pocas calles. En Bogotá, el 2 % de las cuadras reunía una quinta parte de los delitos. Mandar ahí a la policía parece lo lógico.

**Una revisión de 65 estudios** encontró que vigilar puntos críticos baja el delito en esos puntos: 62 de 78 pruebas vieron una mejora. Casi todas son de los Estados Unidos. En las que miraron alrededor, lo más frecuente fue que las calles vecinas también mejoraran un poco.

**Bogotá, a gran escala, salió distinto.** Se sortearon 1919 cuadras. Durante ocho meses, unas recibieron 77 minutos más de patrulla al día. Resultado:

| Qué se miró | Qué pasó |
|:--|:--|
| Cuadras solo con más patrulla | Mejora pequeña, que no se distingue de cero |
| Cuadras con patrulla y además limpieza y alumbrado | Bajó más de la mitad |
| Robos en calles vecinas | Parece que subieron, con dudas |
| Homicidios y delitos sexuales en total | Bajaron 7 %, sin poder descartar el azar |

**El alumbrado se probó en Nueva York.** Se sortearon 80 conjuntos de vivienda y a la mitad se le pusieron torres de luz. Los delitos graves de noche, al aire libre, bajaron al menos 36 % contando los alrededores.

**Por qué los vecinos mandan en la cuenta.** Se usan $m$ calles vigiladas, que cambian $d$ delitos cada una, y $v$ calles vecinas, que cambian $q$. Las vecinas son muchas más.

## Un ejemplo resuelto
Una ciudad inventada vigila 100 cuadras. Cada una baja 2 robos al mes. Alrededor hay 1000 cuadras, y cada una sube 0.15:
:::anota
$$\n{1}{100\cdot(-2)}+\n{2}{1000\cdot0.15}=-50$$
1 arriba | 200 robos menos, lo que se anuncia
2 abajo | 150 más, que nadie miró
:::
El anuncio dirá 200 robos menos. Son **50**. Y un aumento de 0.15 por cuadra es tan pequeño que nadie lo nota si no lo busca.

## Problemas
### Cambio en toda la zona
Se vigilan 40 cuadras, y cada una baja 3 delitos. En 300 cuadras vecinas sube 0.2 en cada una. ¿Cuánto cambia el total?
:::respuesta -60
Correcto: 60 menos.
:::
:::si -120
Ese es el cambio en las cuadras vigiladas. Falta sumar las vecinas.
:::
:::si -180
Las vecinas subieron. Se suman, no se restan.
:::
:::pista
$40\cdot(-3)+300\cdot0.2$.
:::
:::solución
$-120+60=-60$.
:::
### Cuándo no se gana nada
Se vigilan 50 cuadras y cada una baja 4 delitos. Hay 800 vecinas. ¿Cuánto tendría que subir cada vecina para que el total no cambie?
:::respuesta 0.25
Correcto. Uno más por cada cuatro cuadras.
:::
:::si 4
Con 4 en cada una de las 800 subiría muchísimo más de lo que bajó.
:::
:::pista
Reparte los 200 entre las vecinas.
:::
:::solución
$50\cdot4/800=0.25$.
:::
### Un piloto exitoso
Un distrito puso patrullas en sus 20 peores esquinas. Al mes siguiente bajaron los robos 30 % ahí. ¿Qué comparación pides?
:::opciones
- Otras esquinas igual de malas sin patrulla, y las calles de alrededor :: Correcto. Unas dicen si habría bajado igual, y las otras, si el robo se mudó.
- Las mismas esquinas el año pasado :: Ayuda poco: se eligieron por estar en su peor momento.
- El resto del distrito :: Son calles tranquilas. No se parecen.
:::
:::pista
Hay dos cosas que descartar.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La denuncia no es el delito.** En Bogotá denunciaba uno de cada cuatro. Si hay más policía cerca, puede subir la denuncia sin que suba el robo.
- **Las torres de Nueva York eran muy brillantes y temporales.** Un poste común puede hacer menos.
- **El trato importa.** Más patrullas con abuso traen otro daño, que la cifra de robos no muestra.

## Para el informe
:::anota
"En las cuadras vigiladas hubo {1:200 robos menos}. En las vecinas, {2:unos 150 más}. {3:El distrito ganó 50 al mes}."
1 arriba | lo que se ve primero
2 abajo | lo que hay que buscar
3 abajo | lo que importa al alcalde
:::

## Dónde leerlo
- Blattman y otros, <a href="https://www.nber.org/papers/w23941.pdf" target="_blank" rel="noreferrer">experimento de Bogotá</a>, en inglés.
- Braga y otros, 2019, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8356500" target="_blank" rel="noreferrer">revisión sobre puntos críticos</a>, en inglés.
- NBER, <a href="https://www.nber.org/digest/jul19/bright-lights-fewer-serious-crimes-new-york-city-projects" target="_blank" rel="noreferrer">resumen del alumbrado en Nueva York</a>, en inglés. El artículo completo no se leyó.
