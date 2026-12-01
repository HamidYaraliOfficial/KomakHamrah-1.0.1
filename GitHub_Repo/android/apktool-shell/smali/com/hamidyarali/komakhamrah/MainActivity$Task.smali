.class Lcom/hamidyarali/komakhamrah/MainActivity$Task;
.super Ljava/lang/Object;
.implements Ljava/lang/Runnable;

.field final act:Lcom/hamidyarali/komakhamrah/MainActivity;
.field final op:I
.field final arg:Ljava/lang/String;

.method constructor <init>(Lcom/hamidyarali/komakhamrah/MainActivity;ILjava/lang/String;)V
    .locals 0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1, p0, Lcom/hamidyarali/komakhamrah/MainActivity$Task;->act:Lcom/hamidyarali/komakhamrah/MainActivity;
    iput p2, p0, Lcom/hamidyarali/komakhamrah/MainActivity$Task;->op:I
    iput-object p3, p0, Lcom/hamidyarali/komakhamrah/MainActivity$Task;->arg:Ljava/lang/String;
    return-void
.end method

.method public run()V
    .locals 3
    iget-object v0, p0, Lcom/hamidyarali/komakhamrah/MainActivity$Task;->act:Lcom/hamidyarali/komakhamrah/MainActivity;
    iget v1, p0, Lcom/hamidyarali/komakhamrah/MainActivity$Task;->op:I
    iget-object v2, p0, Lcom/hamidyarali/komakhamrah/MainActivity$Task;->arg:Ljava/lang/String;
    invoke-virtual {v0, v1, v2}, Lcom/hamidyarali/komakhamrah/MainActivity;->ky(ILjava/lang/String;)V
    return-void
.end method
