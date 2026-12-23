set.seed(11); C<-read.csv("ciudad.csv"); y0<-C$gasto; N<-900; R<-2000
md<-unique(C[,c("manzana","distrito")]);md<-md[order(md$manzana),]
e<-replicate(R,{t<-integer(36);k<-sample(c(4,4,5,5));for(j in 1:4){id<-md$manzana[md$distrito==j];t[sample(id,k[j])]<-1};z<-t[C$manzana];coef(lm(y0+3*z~z+factor(C$distrito)))[2]})
cat("Sorteo por manzana dentro de distrito: media",mean(e),"DE",sd(e),"EMD aprox",2.8*sd(e),"\n")
cat("\n== ITT / LATE en la Ciudad: aceptan 64%, sobre todo los mas pobres; efecto 3 a quien participa ==\n")
r<-rank(y0)/N; acepta<- { set.seed(3); u<-runif(N); p<-pmin(1,pmax(0,1.14-r)); u<p }; cat("aceptarian",mean(acepta),"\n")
s<-replicate(R,{z<-sample(rep(0:1,450));d<-z*acepta;y<-y0+3*d;itt<-mean(y[z==1])-mean(y[z==0]);fs<-mean(d[z==1])-mean(d[z==0]);c(itt=itt,participan=fs,wald=itt/fs,recibio=mean(y[d==1])-mean(y[d==0]),porprotocolo=mean(y[z==1&d==1])-mean(y[z==0]))})
print(round(rbind(media=rowMeans(s),DE=apply(s,1,sd)),2))
cat("\n== Discontinuidad ==\n")
# puntaje de pobreza: ruidoso; elegible si puntaje<=18; efecto +3
f<-function(){x<-y0*.7+21.6*.3+rnorm(N,0,4);d<-x<=20;y<-y0+3*d;c1<-x-20;loc<-function(h){w<-pmax(0,1-abs(c1)/h);-unname(coef(lm(y~I(c1>0)*c1,weights=w,subset=w>0))[2])}
 p6<-tryCatch(-unname(coef(lm(y~I(c1>0)+poly(c1,5):I(c1>0)))[2]),error=function(e)NA)
 c(todos=mean(y[d])-mean(y[!d]),h2=loc(2),h4=loc(4),h8=loc(8),recta_todo=-unname(coef(lm(y~I(c1>0)*c1))[2]),n2=sum(abs(c1)<2),n4=sum(abs(c1)<4),n8=sum(abs(c1)<8),eleg=sum(d))}
s<-replicate(R,f());print(round(rbind(media=rowMeans(s),DE=apply(s,1,sd)),2))
