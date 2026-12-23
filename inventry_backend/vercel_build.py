import os
import subprocess
import sys


def main() -> None:
    database_url = os.environ.get("DATABASE_URL_UNPOOLED") or os.environ.get("DATABASE_URL")
    vercel_env = os.environ.get("VERCEL_ENV", "")
    force_migrate = os.environ.get("RUN_MIGRATIONS_ON_BUILD", "").lower() in {"1", "true", "yes"}

    if not database_url:
        print("Skipping Django migrations: DATABASE_URL is not set.")
        return

    if vercel_env and vercel_env != "production" and not force_migrate:
        print(f"Skipping Django migrations for VERCEL_ENV={vercel_env!r}.")
        return

    env = os.environ.copy()
    env["DATABASE_URL"] = database_url

    print("Running Django database migrations...")
    subprocess.run(
        [sys.executable, "manage.py", "migrate", "--noinput"],
        check=True,
        env=env,
    )


if __name__ == "__main__":
    main()
