const prisma = require('../prisma');

exports.getAll = async (req, res, next) => {
    try{
        const {portfolioId} = req.params;

        const portfolioStocks = await prisma.portfolio.findUnique({
            where: {id: portfolioId, userId: req.user.userId},
            include: {stocks: true}
        })

        if(!portfolioStocks){
            return res.status(404).json({message: 'you dont have access to this stock'})
        }

        res.json(portfolioStocks);

    }catch(error){
        next(error);
    }
}

exports.create = async (req, res, next) => {
    try {
        const {portfolioId} = req.params;
         // Verify portfolio belongs to this user
        const portfolio = await prisma.portfolio.findUnique({
            where: { id: portfolioId, userId: req.user.userId }
        });

        if (!portfolio) {
            return res.status(404).json({ message: 'Portfolio not found or access denied' });
        }

        const stock = await prisma.stock.create({
            data: { ...req.body, portfolioId }
        });


        res.status(201).json({stock, message:'created'})
    } catch (error) {
        next(error);
    }
}