import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { CartEntity } from './carts';

@Entity('cart_items')
export class CartItemEntity {
  @PrimaryColumn('uuid')
  cart_id: string; // FK to carts.id

  @PrimaryColumn('uuid')
  product_id: string; // not null (no FK constraint if products table not present)

  @ManyToOne(() => CartEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cart_id' })
  cart: CartEntity;

  @Column({ type: 'int' })
  count: number;
}
