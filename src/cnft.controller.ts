import { Controller, Get, Param, Query } from '@nestjs/common';
import { CnftService } from './cnft.service';

@Controller(['cnft', 'compressed'])
export class CnftController {
  constructor(private readonly cnftService: CnftService) {}

  @Get(':collectionId/v1/items/:index')
  getItem(
    @Param('collectionId') collectionId: string,
    @Param('index') index: string,
  ) {
    return this.cnftService.getItem(Number(collectionId), Number(index));
  }

  @Get(':collectionId/v1/items')
  getItems(
    @Param('collectionId') collectionId: string,
    @Query('offset') offset: string,
    @Query('count') count: string,
  ) {
    return this.cnftService.getItems(
      Number(collectionId),
      parseInt(offset) || 0,
      parseInt(count) || 0,
    );
  }

  @Get(':collectionId/v1/state')
  getState(@Param('collectionId') collectionId: string) {
    return this.cnftService.getState(Number(collectionId));
  }
}
