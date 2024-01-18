import { MigrationInterface, QueryRunner } from "typeorm";

export class AddNewTables1705601822415 implements MigrationInterface {
    name = 'AddNewTables1705601822415'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "user" ("createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "id" uuid NOT NULL DEFAULT uuid_generate_v4(), "handle" character varying NOT NULL, "role" character varying NOT NULL DEFAULT 'USER', "accessKey" character varying NOT NULL, CONSTRAINT "UQ_53197e5dba5dbaf94d29c8edbd3" UNIQUE ("handle"), CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_6620cd026ee2b231beac7cfe57" ON "user" ("role") `);
        await queryRunner.query(`CREATE TABLE "uploaded_video" ("createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "filename" character varying NOT NULL, "hash" character varying NOT NULL, "status" character varying NOT NULL DEFAULT 'IN_PROGRESS', "chunks" integer NOT NULL, "currentChunk" integer NOT NULL DEFAULT '1', "chunkSize" integer NOT NULL, "size" integer NOT NULL, "mimeType" character varying, "transcodedStatus" character varying NOT NULL DEFAULT 'NOT_TRANSCODED', "errorReason" text, "userId" uuid NOT NULL, CONSTRAINT "UQ_717a8ab1e8d953d2b96537ec2cc" UNIQUE ("hash"), CONSTRAINT "PK_5e313b10c912333a7bcf9ec71bf" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "uploaded_video" ADD CONSTRAINT "FK_4e3b798fc0318d1ddc180b942d2" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "uploaded_video" DROP CONSTRAINT "FK_4e3b798fc0318d1ddc180b942d2"`);
        await queryRunner.query(`DROP TABLE "uploaded_video"`);
        await queryRunner.query(`DROP INDEX "IDX_6620cd026ee2b231beac7cfe57"`);
        await queryRunner.query(`DROP TABLE "user"`);
    }

}
