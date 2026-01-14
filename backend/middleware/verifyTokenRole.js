const checkTokenRole = (role) => {
    return (req, res, next) => {
        if (!req.usuario) {
            return res.status(403).json({ message: "Acesso negado!" });
        }

        const { role: userRole } = req.usuario

        if (role.includes(userRole)) {
            next()
        } else {
            return res.status(403).json({
                message: `Acesso negado! Rota Exclusiva.`
            });
        }
    }
}

module.exports = {
    checkTokenRole
}