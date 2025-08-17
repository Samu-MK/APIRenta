const db = require("../models");
const Cliente = db.cliente;
const Op = db.Sequelize.Op;

exports.create = (req, res) =>{
    if(!req.body.nombre){
        return res.status(400).send({
            message: "Content can not be empty"
        });
    }

    const cliente ={
        id_cliente: req.body.id_cliente,
        nombre: req.body.nombre,
        email: req.body.email,
        telefono: req.body.telefono,
        direccion: req.body.direccion,
        fecha_registro: req.body.fecha_registro,

        status: req.body.status ? req.body.status : false
    };

    Cliente.create(cliente)
        .then(data =>{
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                err.message || "Ocurrio un erro al crear al cliente "
            });
        });
}

exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    const condition = nombre ? {nombre: { [Op.iLike]: `%${nombre}%` }} : null;

    Cliente.findAll({ where: condition})
        .then(data => res.send(data))
        .catch(err =>{
            res.status(500).send({
                message: err.message || "Error al obtener al cliente " 
            });
        });
};

exports.findOneById = (req, res) => {
    const id = req.params.id;

    Cliente.findByPk(id)
        .then(data => {
            if(data){
                res.send(data);
            }else{
                res.status(404).send({
                    message: `No se encontró la canción con id=${id}`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al obtemer al cliente con id =" + id
            });
        });
};

exports.findOneByNombre = (req, res) => {
    const nombre = req.params.nombre;
    
    Cliente.findOne({
        where: {
            nombre: {
                 [Op.like]: nombre
            }
        }
    })

        .then(data => {
            if(data){
                res.send(data);
            }else {
                res.status(400).send({
                    message: `No se encontró el cliente con nombre=${nombre}`
                });
            }
        })
        .catch(err =>{
            res.estatus(500).send({
                message: "Error al obtener el nombre del cliente"
            });
        });
};

exports.update = (req, res) => {
    const id = req.params.id;

    Cliente.update(req.body, { where: {id: id}})
        .then(num =>{
            if (num == 1){
                res.send({ message: "Cliente actualizado correctamente"})
            }else{
                res.send({
                    message: `No se pudo actualizar el cliente con id=${id}. Tal vez no fue encontrado o el cuerpo está vacío.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar el cliente id" + id
            });
        });
};

exports.delete = (req, res) => {
    const id = req.params.id;

    Cliente.destroy({ where: {id: id}})
        .then(num =>{
            if (num == 1){
                res.send({ message: "Cliente eliminado correctamente"})
            }else{
                res.send({
                    message: `No se pudo eliminar el cliente id=${id}. Tal vez no fue encontrado.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar el cliente con id=" + id
            });
        });
};

exports.deleteAll = (req, res) =>{
    Cliente.destroy({ where: {}, truncate: false})
    .then(nums =>{
        res.send({ message: `${nums} clientes fueron eliminados correctamente.`});
    })
    .catch(err =>{
        res.status(500).send({
            message: err.message || "Error al eliminar todos los clientes."
        });
    });
};