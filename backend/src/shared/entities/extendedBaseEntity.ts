import { BaseEntity, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export class ExtendedBaseEntity extends BaseEntity {
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
