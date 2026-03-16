const bcrypt = require('bcrypt');
const prisma = require('../prisma');
const jwt = require('jsonwebtoken')

exports.register = async(req, res, next) =>{
    try{
        const {name, email, password} = req.body;

        const hashedpassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {email, password: hashedpassword, name},
            select: {id: true, name: true, email: true}
        })

        const token = jwt.sign({
            userId: user.id, 
            email: user.email
        },
        process.env.JWT_SECRET,
        { expiresIn: '7d'}
    );

    res.status(201).json({user, token});
    }catch(err){
        next(err);
    }
}

exports.signIn = async (req, res, next) => {
    try{
        const {email, password} = req.body;

        const user = await prisma.user.findUnique({where: {email}});

        if(!user){
            return res.status(401).json({error: 'Invalid credentials'})
        }

        const validUser = await bcrypt.compare(password, user.password)

        if(!validUser){
            return res.status(401).json({error: 'Invalid credentials'})
        }

        const token = jwt.sign(
            {userId: user.id, email: user.email},
            process.env.JWT_SECRET,
            {expiresIn: '7d'}
        );

        const {password: _, ...userWithoutPassword} = user;

        res.json({...userWithoutPassword, token});

    }catch(err){
        next(err);
    }
}