from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from app.config import settings

engine = create_async_engine(settings.DATABASE_URL, echo=False)
async_session = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


async def get_db():
    async with async_session() as session:
        yield session


async def init_db():
    from app.models import Base

    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    await _seed_data()


async def _seed_data():
    from sqlalchemy import select

    from app.models import User

    async with async_session() as session:
        result = await session.execute(select(User).limit(1))
        if result.scalar_one_or_none() is not None:
            return

        manager = User(
            name="Rahul Verma",
            email="rahul.verma@company.com",
            role="manager",
        )
        session.add(manager)
        await session.flush()

        employee = User(
            name="Priya Sharma",
            email="priya.sharma@company.com",
            role="employee",
            manager_id=manager.id,
        )
        session.add(employee)
        await session.commit()
