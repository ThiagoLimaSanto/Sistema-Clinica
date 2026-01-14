const validarUsuario = async (req, res, next) => {
    const { nome, email, telefone, senha } = req.body

    if (!nome || !email || !senha || !telefone) {
        res.status(422).json({
            message: "Os campos são obrigatórios!"
        })
        return;
    }
    next()
}

const validarConsulta = async (req, res, next) => {
    const { paciente, medico, data, hora, prioridade} = req.body

    if (!paciente || !medico ||! data || !hora || !prioridade) {
        res.status(422).json({
            message: "Os campos são obrigatórios!"
        })
        return;
    }
    next()
}

const validarAtendente = async (req, res, next) => {
    const { matricula, turno } = req.body

    if (!matricula || !turno) {
        console.log(req.body);

        res.status(422).json({
            message: "Os campos são obrigatórios!"
        })
        return;
    }
    next()
}

const validarMedico = async (req, res, next) => {
    const { crm, especialidade } = req.body

    if (!crm || !especialidade) {
        res.status(422).json({
            message: "Os campos são obrigatórios!"
        })
        return;
    }
    next()
}

const validarPaciente = async (req, res, next) => {
    const { nome, cpf, rg, data_nascimento, endereco, telefone } = req.body

    if (!nome || !cpf || !rg || !data_nascimento || !endereco || !telefone) {
        res.status(422).json({
            message: "Os campos são obrigatórios!"
        })
        return;
    }
    next()
}

module.exports = {
    validarUsuario,
    validarConsulta,
    validarAtendente,
    validarMedico,
    validarPaciente
}