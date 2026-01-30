import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('news')
export class News {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  date: string;

  @Column()
  title_en: string;

  @Column()
  title_pt: string;

  @Column('text')
  explanation_en: string;

  @Column('text')
  explanation_pt: string;

  @Column()
  url: string;

  @Column({ nullable: true })
  hdurl: string;

  @Column()
  media_type: string;

  @Column({ nullable: true })
  copyright: string;

  @CreateDateColumn()
  createdAt: Date;
}
