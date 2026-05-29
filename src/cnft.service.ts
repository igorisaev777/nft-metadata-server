import { Injectable, NotFoundException } from '@nestjs/common';
import { Address, beginCell } from 'ton';
import { CnftRepository } from './cnft.repository';
import { MerkleTree } from './merkle.service';

const MAX_ITEMS_PER_PAGE = 100;

const buildDataCell = (owner: string, individualContent: string) =>
  beginCell()
    .storeAddress(Address.parse(owner))
    .storeStringRefTail(individualContent)
    .endCell();

const buildContentCell = (individualContent: string) =>
  beginCell().storeStringTail(individualContent).endCell();

@Injectable()
export class CnftService {
  constructor(
    private readonly cnftRepository: CnftRepository,
    private readonly merkleTree: MerkleTree,
  ) {}

  async getItem(collectionId: number, index: number) {
    const tokens = await this.cnftRepository.findTokensByCollection(collectionId);
    const item = tokens[index];
    if (!item) throw new NotFoundException('Item not found');

    const tree = MerkleTree.fromTokens(tokens);
    const data_cell = buildDataCell(item.owner, item.individual_content);
    const proof = tree.proofForNode(tree.leafIndexToNodeIndex(index));
    const proof_cell = this.merkleTree.proofCell({ proof, data: data_cell });

    return {
      item: {
        metadata: {
          owner: item.owner,
          individual_content: buildContentCell(item.individual_content)
            .toBoc()
            .toString('base64'),
        },
        data_cell: data_cell.toBoc().toString('base64'),
        index: index.toString(),
      },
      root: tree.root().toString(16),
      proof_cell: proof_cell.toBoc().toString('base64'),
    };
  }

  async getItems(collectionId: number, offset: number, count: number) {
    const limit = Math.min(count || MAX_ITEMS_PER_PAGE, MAX_ITEMS_PER_PAGE);
    const tokens = await this.cnftRepository.findTokensByCollection(collectionId);
    const tree = MerkleTree.fromTokens(tokens);
    const items = tokens.slice(offset, offset + limit);

    return {
      items: items.map(({ owner, individual_content, token_id }) => ({
        metadata: {
          owner,
          individual_content: buildContentCell(individual_content)
            .toBoc()
            .toString('base64'),
        },
        data_cell: buildDataCell(owner, individual_content)
          .toBoc()
          .toString('base64'),
        index: token_id.toString(),
      })),
      last_index: (tokens.length - 1).toString(),
      root: tree.root().toString(16),
    };
  }

  async getState(collectionId: number) {
    const tokens =
      await this.cnftRepository.findTokensByCollectionWithAddress(collectionId);
    if (tokens.length === 0)
      throw new NotFoundException('Collection not found');

    const tree = MerkleTree.fromTokens(tokens);

    return {
      depth: tree.depth,
      capacity: Math.pow(2, tree.depth).toString(),
      last_index: (tokens.length - 1).toString(),
      root: tree.root().toString(16),
      address: tokens[0].token.collection.address,
    };
  }
}
