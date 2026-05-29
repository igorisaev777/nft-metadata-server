import { Injectable, NotFoundException } from '@nestjs/common';
import { NftRepository } from './nft.repository';

@Injectable()
export class MetadataService {
  constructor(private readonly nftRepository: NftRepository) {}

  async getCollection(id: number) {
    const collection = await this.nftRepository.findCollectionById(id);
    if (!collection) throw new NotFoundException('Collection not found');
    return collection;
  }

  async getToken(collectionId: number, tokenId: number) {
    const token = await this.nftRepository.findToken(collectionId, tokenId);
    if (!token) throw new NotFoundException('Token not found');
    return token;
  }
}
