import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { CartStatuses } from '../models';

@Entity('carts')
export class CartEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string; // auto generated PK

  @Column({ type: 'uuid', nullable: false })
  user_id: string; // not a FK (no users table)

  @Column({
    type: 'enum',
    enum: CartStatuses,
    default: CartStatuses.OPEN,
  })
  status: CartStatuses;
  // add inside CartEntity
  @Column({ type: 'bigint', default: () => Date.now().toString() })
  created_at: number;

  @Column({ type: 'bigint', default: () => Date.now().toString() })
  updated_at: number;
}
