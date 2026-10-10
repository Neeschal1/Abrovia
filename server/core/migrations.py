from sqlalchemy import inspect, text


def ensure_schema(engine, base):
    """Add any model columns missing from existing tables.

    `create_all` only creates missing *tables* — columns added to models
    later (e.g. ``Users.is_admin``) would otherwise crash every query with
    ``no such column`` (HTTP 500). This only ever ADDs nullable columns,
    never modifies or drops anything, so it is safe on production data.
    """

    inspector = inspect(engine)
    existing_tables = set(inspector.get_table_names())

    with engine.begin() as conn:
        for table in base.metadata.sorted_tables:
            if table.name not in existing_tables:
                continue
            existing_columns = {
                column["name"] for column in inspector.get_columns(table.name)
            }
            for column in table.columns:
                if column.name in existing_columns:
                    continue
                coltype = column.type.compile(dialect=engine.dialect)
                ddl = f'ALTER TABLE "{table.name}" ADD COLUMN "{column.name}" {coltype}'
                conn.execute(text(ddl))
                print(f"Schema update: added column {table.name}.{column.name}")
