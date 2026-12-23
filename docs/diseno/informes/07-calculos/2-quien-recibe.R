set.seed(7); C<-read.csv("ciudad.csv"); y0<-C$gasto; N<-900; tau<-3; R<-4000
cat("== Quien recibe el programa (+3 soles a cada uno) ==\n")
y1<-y0+tau; pobres<-order(y0)[1:450]; T1<-seq_len(N)%in%pobres
cat("Focalizado a los 450 mas pobres: diferencia",mean(y1[T1])-mean(y0[!T1]),"ATT",tau,"sesgo",mean(y0[T1])-mean(y0[!T1]),"\n")
cat("A los 450 menos pobres:",mean(y1[!T1])-mean(y0[T1]),"\n")
s<-replicate(R,{z<-sample(rep(0:1,450));mean(y1[z==1])-mean(y0[z==0])}); cat("Sorteo por hogar: media",mean(s),"DE",sd(s)," rango 95%",quantile(s,c(.025,.975)),"\n")
sm<-replicate(R,{z<-sample(rep(0:1,18))[C$manzana];mean(y1[z==1])-mean(y0[z==0])}); cat("Sorteo por manzana: media",mean(sm),"DE",sd(sm)," rango 95%",quantile(sm,c(.025,.975)),"\n")
# manzanas estratificando por distrito: ver manzanas por distrito
md<-unique(C[,c("manzana","distrito")]); print(table(md$distrito))
md<-md[order(md$manzana),]
cat("manzanas en un solo distrito:",nrow(md)==36,"\n")
