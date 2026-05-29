import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class CnftRepository {
  constructor(private readonly database: PrismaService) {}

  findTokensByCollection(collectionId: number) {
    return this.database.compressed_nft.findMany({
      where: {
        token: {
          collection: { id: collectionId },
        },
      },
      orderBy: { token_id: 'asc' },
    });
  }

  findTokensByCollectionWithAddress(collectionId: number) {
    return this.database.compressed_nft.findMany({
      where: {
        token: {
          collection: { id: collectionId },
        },
      },
      include: {
        token: {
          select: {
            collection: {
              select: { address: true },
            },
          },
        },
      },
      orderBy: { token_id: 'asc' },
    });
  }
}
