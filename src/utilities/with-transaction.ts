import { Knex } from "knex";

export async function withTransaction<T>(
	executor: (tx: Knex.Transaction) => T | Promise<T>,
	db: Knex,
	trx?: Knex.Transaction
): Promise<T> {
	if (trx != null) {
		return executor(trx);
	} else {
		return db.transaction(async (tx) => executor(tx));
	}
}
