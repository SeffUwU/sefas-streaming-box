import { MigrationInterface, QueryRunner } from "typeorm";

export class AddVisibility1713021194512 implements MigrationInterface {
    name = 'AddVisibility1713021194512'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "uploaded_video" ADD "visibility" character varying NOT NULL DEFAULT 'PRIVATE'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "uploaded_video" DROP COLUMN "visibility"`);
    }

}
