import dados from "../models/dados.js";
const { bruxos } = dados;

const getALLBruxos = (req,res) => {
    const resultado = bruxos;

    res.status(200).json({
        total:bruxos.length,
        bruxos:resultado,
        message:"Lista de bruxos convocada com sucesso!"
    })
}
const getBruxosByid = (req,res) =>{
    let id = parseInt(req.params.id);

    const bruxo = bruxos.find(b => b.id  === id);

    if(bruxo){
        res.status(200).json(bruxo);
    } else {
            res.status(404).json(bruxo);({
                success: false,
                message: "“Nenhum bruxo foi encontrado no Beco Diagonal!",
                "error": "bruxo não encontrado",
                "suggestions": [
                  "cheque se o bruxo esta escrito de forma certa",
                  "verfique se o bruxo esta reistrado"
                ]
            })
    }
}
const createBruxo = (req,res) => {
    const {nome,casa,anoNascimento, especialidade, nivelMagia,ativo} = req.body;
    if(!nome || !casa){
        return res.status(400).json({
            sucess:false,
            message:"nome e casa são obrigatorios para um bruxo!!"
        });
    }

    const novoBruxo = {
        id: bruxos.length + 1,
        nome:nome,
        casa:casa,
        anoNascimento:anoNascimento,
        especialidade:especialidade,
        nivelMagia:nivelMagia,
        ativo:ativo
    }

    const existeNome = bruxos.find(b => b.nome.toLowerCase() === nome.toLowerCase());

    if (existeNome){
        res.status(409).json({
            success:false,
            message:"ja existe um bruxo com esse nome existe!",
            error:"BRUXO_FOI_DUPLICADO!",
            Bruxo_duplicado:existeNome
        })
    } else{
        bruxos.push(novoBruxo);
        res.status(201).json({
            sucess:true,
            message:"bruxo cadastrado com sucesso",
            bruxo:novoBruxo
        })
    }

}
const deleteBruxo= (req,res)=>{
    let id = parseInt(req.params.id);

    const bruxoParaRemover = bruxos.find(b => b.id === id);

    if (!bruxoParaRemover) {
        return res.status(404).json({
            sucess:false,
            message:`esse bruxo não existe, ${id}`
        })
    }

    const bruxosFiltrados = bruxos.filter(bruxo => bruxo.id != id);
    bruxos.splice(0, bruxos.length, ...bruxosFiltrados);

    res.status(200).json({
        sucess:true,
        message:"o bruxo foi expulso de hogwarts",
        bruxoRemovido:bruxoParaRemover
    })
}
const updateBruxo = (req, res) => {
    const { id } = req.params;
    const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo } = req.body;

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID deve ser um número válido!"
        });
    }

    const idParaEditar = parseInt(id);
    
    const bruxoExiste = bruxos.find(b => b.id === idParaEditar);
    if (!bruxoExiste) {
        return res.status(404).json({
            success: false,
            message: `Bruxo com ID ${id} não encontrado para atualização!`
        });
    }

    const bruxosAtualizados = bruxos.map(bruxo => 
        bruxo.id === idParaEditar 
            ? { 
                ...bruxo, 
                ...(nome && { nome }),
                ...(casa && { casa }),
                ...(anoNascimento && { anoNascimento: parseInt(anoNascimento) }),
                ...(especialidade && { especialidade }),
                ...(nivelMagia && { nivelMagia }),
                ...(ativo !== undefined && { ativo })
              }
            : bruxo
    );

    bruxos.splice(0, bruxos.length, ...bruxosAtualizados);
    
    const bruxoAtualizado = bruxos.find(b => b.id === idParaEditar);

    res.status(200).json({
        success: true,
        message: `Dados do bruxo ID ${id} atualizados com sucesso!`,
        bruxo: bruxoAtualizado
    });
};
export {getALLBruxos,getBruxosByid,createBruxo, deleteBruxo,updateBruxo};