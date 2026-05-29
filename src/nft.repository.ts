import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class NftRepository {
  constructor(private readonly database: PrismaService) {}

  findCollectionById(id: number) {
    return this.database.nft_collection.findUnique({
      where: { id },
      select: {
        name: true,
        description: true,
        image: true,
      },
    });
  }

  findToken(collectionId: number, tokenId: number) {
    return this.database.nft_token.findFirst({
      where: {
        id: tokenId,
        collection_id: collectionId,
      },
      select: {
        name: true,
        description: true,
        image: true,
        content_url: true,
        attributes: true,
      },
    });
  }
}
