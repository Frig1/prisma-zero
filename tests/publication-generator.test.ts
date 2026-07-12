import {describe, expect, it} from 'vitest';
import {generatePublicationSql} from '../src/generators/publication-generator';

describe('publication generator', () => {
  it('quotes mapped database names and only emits transformed columns', () => {
    const sql = generatePublicationSql(
      {
        enums: [],
        models: [
          {
            schemaName: 'private-data',
            tableName: 'User',
            originalTableName: 'users',
            modelName: 'User',
            zeroTableName: 'userTable',
            columns: {
              id: {type: 'string()', isOptional: false, mappedName: null},
              displayName: {
                type: 'string()',
                isOptional: false,
                mappedName: 'display_name',
              },
            },
            relationships: {},
            primaryKey: ['id'],
          },
        ],
      },
      'zero_data',
    );

    expect(sql).toContain(
      "EXECUTE format('CREATE PUBLICATION %I', 'zero_data')",
    );
    expect(sql).toContain(
      'TABLE "private-data"."users" ("id", "display_name")',
    );
  });
});
