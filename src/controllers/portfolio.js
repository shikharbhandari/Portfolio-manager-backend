const prisma = require("../prisma");

exports.getAll = async (req, res, next) => {
  try {
    const {search, sortBy = 'createdAt', order='desc', page = 1, limit = 10} = req.query;

    const where = {
        userId: req.user.userId,
        ...(search && {
            OR: [{
                name: {contains: search, mode: 'insensitive'}
            },
            {
                description: {contains: search, mode: 'insensitive'}
            }]
        })
    };

    const allowedSortFields = ['name', 'createdAt', 'updatedAt'];
    const safeSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';

    const [Portfolios, total] = await Promise.all([prisma.portfolio.findMany({
      where,
      orderBy: {[safeSortBy]: order},
      skip: (Number(page) -1) * Number(limit),
      take:Number(limit),
      include: {stocks : true}
    }),prisma.portfolio.count({where})])

    res.json({data: Portfolios, total, page: Number(page),limit: Number(limit)});
  } catch (error) {
    next(error);
  }
};

exports.getOne = (req, res, next) => {
  try {
    const portfolio = prisma.portfolio.findUnique({
      where: { userId: req.user.userId, id: req.params.id },
    });
    if (!portfolio) {
      return res.status(404).json({ error: "Not Found" });
    }
    res.json(portfolio);
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const portfolio = await prisma.portfolio.create({
      data: { ...req.body, userId: req.user.userId },
    });
    res.status(201).json({ ...portfolio, message: "created" });
  } catch (error) {
    next(error);
  }
};

exports.update = (req, res, next) => {
  try {
    const portfolio = prisma.portfolio.updateMany({
      where: { userId: req.user.userId, id: req.params.id },
      data: req.body,
    });
    if (portfolio.count === 0)
      return res.status(404).json({ error: "not found" });

    res.json({ ...portfolio, message: "updated" });
  } catch (error) {
    next(error);
  }
};

exports.deleteOne = async (req, res, next) => {
  try {
    await prisma.portfolio.deleteMany({
      where: { id: req.params.id, userId: req.user.userId },
    });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
