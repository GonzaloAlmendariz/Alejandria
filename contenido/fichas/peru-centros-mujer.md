---
en: what works, women's justice centers
simbolos: ["V", "r"]
alias: [CEM, Centro de Emergencia Mujer, atención a víctimas de violencia, denuncias por violencia, women's justice centers]
preguntas: ["¿Los Centros de Emergencia Mujer bajan la violencia?", "¿Es malo que suban las denuncias?"]
respuesta: "Cerca de un Centro de Emergencia Mujer hubo menos violencia y más denuncias. Las denuncias son violencia por la parte que se denuncia, y las dos se movieron."
formula: |
  $$\text{denuncias}=\n{1}{V}\cdot\n{2}{r}$$
  1 arriba | casos de violencia
  2 abajo | parte que se denuncia
  lee | las denuncias son los casos de violencia por la parte que se denuncia.
figura: peru-centros-mujer
confunde:
  - [victimizacion, "**\"Subieron las denuncias, así que hay más violencia.\"** Es falso. Puede haber menos casos y más confianza para denunciar. Esa ficha explica cómo se mide lo que no se denuncia."]
  - [funciona-violencia, "Reúne programas para prevenir la violencia. Este es un servicio que atiende y acompaña la denuncia."]
---
## La idea
Los Centros de Emergencia Mujer reúnen en un lugar atención legal, psicológica y social. El primero abrió en 1999 y a fines de 2014 había 226, en casi todas las provincias.

**Como abrieron poco a poco, se puede comparar.** Un estudio miró zonas de una misma provincia, con centro y todavía sin él:

| Cerca de un centro | Cambio |
|:--|--:|
| Mujeres que cuentan violencia de su pareja en la encuesta | 2.2 puntos menos |
| Denuncias por violencia de género | cerca de 40 % más |
| Asistencia de los hijos a primaria | unos 2 puntos más |

**Los dos primeros parecen contradecirse y no lo hacen.** La encuesta pregunta qué pasó, se haya denunciado o no. La comisaría solo cuenta lo que llega.

Si solo se mira la comisaría, el centro parece empeorar las cosas. Pasa con muchos servicios que dan confianza: contra la corrupción, el acoso escolar o los accidentes de trabajo.

En la cuenta, $V$ son los casos y $r$ la parte que se denuncia.

## Un ejemplo resuelto
En un distrito había 400 casos al año y se denunciaba el 10 %. Con el centro hay 376 casos y se denuncia el 15 %. Son cifras inventadas.
:::anota
$$\n{1}{376}\cdot\n{2}{0.15}=\n{3}{56.4}$$
1 arriba | casos con el centro
2 abajo | se denuncia más
3 arriba | antes eran 40
:::
Las denuncias suben de 40 a unas 56, un 41 % más. **Los casos bajaron 6 %.**

Para separar las dos cosas hace falta una encuesta donde se pregunte por la violencia en privado. La ENDES lo hace.

## Problemas
### Denuncias esperadas
Había 600 casos y se denunciaba el 20 %. Un programa baja los casos a 500 y la denuncia sube al 30 %. ¿Cuántas denuncias habrá?
:::respuesta 150
Correcto. Antes eran 120.
:::
:::si 180
Usaste los casos de antes.
:::
:::si 100
Usaste la parte que denunciaba antes.
:::
:::pista
Usa las dos cifras nuevas.
:::
:::solución
$500\cdot0.30=150$.
:::
### Parte que denuncia
Una encuesta estima 800 casos en un distrito y la comisaría registra 96. ¿Qué por ciento se denuncia?
:::respuesta 12
Correcto.
:::
:::si 88
Es la parte que no se denuncia.
:::
:::si 8.33
Dividiste al revés.
:::
:::pista
96 entre 800.
:::
:::solución
$100\cdot96/800=12$.
:::
### Indicador principal
Un cliente quiere evaluar una línea telefónica contra el acoso escolar con el número de quejas. Su meta es que bajen. ¿Qué propones?
:::opciones
- Medir el acoso con una encuesta anónima y leer las quejas aparte :: Correcto. Si la línea da confianza, las quejas suben primero.
- Mantener la meta, porque menos quejas es menos acoso :: También bajan si nadie confía en la línea.
- Poner como meta que suban las quejas :: Subirían también si hay más acoso.
:::
:::pista
¿Qué pasa con las quejas si la línea funciona bien?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Una encuesta tampoco lo ve todo.** Hay quien no cuenta la violencia ni en privado, y un programa puede cambiar eso también.
- **Los centros no se abrieron por sorteo.** El estudio revisó si las zonas iban parecido antes.
- **Con pocos años de datos** antes de abrir, esa revisión es débil para muertes y hospitalizaciones.

## Para el informe
:::anota
"{1:La violencia que cuentan las mujeres bajó} y {2:las denuncias subieron}. Las dos son buenas noticias: {3:hay menos casos y más mujeres piden ayuda}."
1 arriba | dato de la encuesta
2 abajo | dato de la comisaría
3 abajo | cómo se leen juntas
:::

## Dónde leerlo
- Kavanaugh, Sviatschi y Trako, <a href="https://conference.nber.org/conf_papers/f120377.pdf" target="_blank" rel="noreferrer">documento de trabajo de 2019</a>, en inglés. Se leyó salvo el tramo final. El documento da 35 % en una tabla y 40 % en otra parte para las denuncias.
