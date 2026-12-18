---
title: "ZFS no homelab: o que aprendi montando um pool espelhado com snapshots automáticos"
date: 2025-08-14 20:00:00 -0300
categories: [Computação]
tags: [zfs, homelab, linux]
description: Espelho, snapshots e scrub, e o erro que quase me custou os dados.
---

Montei um pool espelhado com dois discos de 4 TB. Custou R$ 1.200 no total e US$ 0 em licença.

## Por que espelho

Um espelho (`mirror`) sobrevive à perda de um disco[^1]. Para dois discos é a única opção que faz sentido.

```bash
zpool create tanque mirror /dev/disk/by-id/ata-A /dev/disk/by-id/ata-B
zfs set compression=zstd tanque
```

> Nunca use `/dev/sdX` para criar o pool: os nomes mudam entre reinicializações.
{: .alerta }

## Snapshots

### Automáticos

Uso o `sanoid` com uma política simples.

### Manuais

Antes de qualquer atualização grande: `zfs snapshot -r tanque@antes-upgrade`.

## Scrub

Uma vez por mês. A taxa de erro esperada é de cerca de $$10^{-14}$$ por bit lido.

> Scrub não é backup. Backup é outra cópia, em outro lugar.
{: .destaque }

[^1]: Desde que o outro disco esteja saudável, claro.
