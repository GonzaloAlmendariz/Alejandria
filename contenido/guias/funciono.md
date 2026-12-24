---
orden: 8
titulo: Evaluación de un programa
preguntas: ["¿Cómo sé si el programa tuvo efecto?", "¿Qué método de evaluación uso?", "¿Puedo comparar beneficiarios con no beneficiarios?"]
---
El método depende de cómo entraron las personas al programa, porque eso define con quién se las puede comparar.

## Asignación por sorteo
Si había más postulantes que cupos y se sorteó, compara a todos los que ganaron con todos los que perdieron, hayan participado o no. Es el método con menos supuestos. Si se sortearon colegios, aulas o manzanas en lugar de personas, el error se calcula por grupo sorteado: contar a cada persona por separado daría efectos que no existen ([[sortear-manzanas]]). La explicación está en [[sorteo|asignación por sorteo]] y [[ofrecido|efecto de ofrecer y de recibir]].

## Asignación por puntaje de corte
Si entraron los de menos de cierto puntaje, compara a quienes quedaron apenas a cada lado. El resultado vale para personas cerca del corte. Es [[rd|regresión discontinua]].
:::calculadora rd
:::

## Datos de antes y después con grupo de comparación
Al cambio de quienes participaron se le resta el cambio de quienes no. Supone que, sin el programa, los dos grupos habrían cambiado igual. Es [[did|diferencias en diferencias]], y [[paralelas|tendencias paralelas]] explica cómo justificarlo.
:::calculadora did
:::

## Sin sorteo, corte ni datos previos
Se puede comparar a personas parecidas en las características medidas, con [[emparejar|emparejamiento y ponderación]]. El resultado puede tener sesgo por características no medidas, como el interés en participar. Un antes y después sin grupo de comparación no separa el efecto del programa de otros cambios.

## Límites del resultado
El informe indica para quiénes vale el resultado, qué supuestos necesita y qué ocurre si no se cumplen. La tabla completa está en [[metodos|supuestos de cada método]].
:::copia
El programa no se asignó por sorteo. Se comparó el cambio de los participantes con el de un grupo que no lo recibió, bajo el supuesto de que sin el programa ambos habrían cambiado igual. Ese supuesto no se puede comprobar directamente. Los resultados valen para las zonas estudiadas.
:::
