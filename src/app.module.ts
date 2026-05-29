import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { MetadataController } from './metadata.controller';
import { PrismaService } from './prisma.service';
import { LoggingMiddleware } from './logging.middleware';
import { MerkleTree, merkleHash } from './merkle.service';
import { CnftController } from './cnft.controller';
import { NftRepository } from './nft.repository';
import { CnftRepository } from './cnft.repository';
import { MetadataService } from './metadata.service';
import { CnftService } from './cnft.service';

@Module({
  imports: [],
  controllers: [MetadataController, CnftController],
  providers: [
    PrismaService,
    NftRepository,
    CnftRepository,
    MetadataService,
    CnftService,
    {
      provide: MerkleTree,
      useFactory: () => {
        return new MerkleTree([], 0, merkleHash);
      },
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggingMiddleware).forRoutes('*');
  }
}
