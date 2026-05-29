import { Controller, Get, Param } from '@nestjs/common';
import { MetadataService } from './metadata.service';

@Controller()
export class MetadataController {
  constructor(private readonly metadataService: MetadataService) {}

  @Get()
  getHello(): string {
    return 'NFT Metadata service (c) Igor Isaev 2025';
  }

  @Get('metadata/collection/:id')
  @Get('metadata/collection/:id.json')
  getCollection(@Param('id') id: string) {
    return this.metadataService.getCollection(Number(id));
  }

  @Get('metadata/collection/:collectionId/token/:tokenId')
  @Get('metadata/collection/:collectionId/token/:tokenId.json')
  getToken(
    @Param('collectionId') collectionId: string,
    @Param('tokenId') tokenId: string,
  ) {
    return this.metadataService.getToken(
      Number(collectionId),
      Number(tokenId.replace('.json', '')),
    );
  }
}
