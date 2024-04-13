import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangeUploadingEntitySizeToBigInt1707759756757
  implements MigrationInterface
{
  name = 'ChangeUploadingEntitySizeToBigInt1707759756757';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "uploaded_video" ADD "sizeTemp" BIGINT`,
    );
    await queryRunner.query(`UPDATE "uploaded_video" SET "sizeTemp"=size`);
    await queryRunner.query(`ALTER TABLE "uploaded_video" DROP COLUMN "size"`);
    await queryRunner.query(`ALTER TABLE "uploaded_video" ADD "size" BIGINT`);
    await queryRunner.query(`UPDATE "uploaded_video" SET size="sizeTemp"`);
    await queryRunner.query(
      `ALTER TABLE "uploaded_video" DROP COLUMN "sizeTemp"`,
    );
    await queryRunner.query(
      `ALTER TABLE "uploaded_video" ALTER COLUMN "size" SET NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "uploaded_video" ADD "size" BIGINT`);
    await queryRunner.query(`UPDATE "uploaded_video" SET size="sizeTemp"`);
    await queryRunner.query(
      `ALTER TABLE "uploaded_video" DROP COLUMN "sizeTemp"`,
    );
    await queryRunner.query(
      `ALTER TABLE "uploaded_video" ADD "sizeTemp" BIGINT`,
    );
    await queryRunner.query(`UPDATE "uploaded_video" SET "sizeTemp"=size`);
    await queryRunner.query(`ALTER TABLE "uploaded_video" DROP COLUMN "size"`);
    await queryRunner.query(
      `ALTER TABLE "uploaded_video" ALTER COLUMN "size" SET NOT NULL`,
    );
  }
}
