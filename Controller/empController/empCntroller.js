const connection = require('../../Model/dbConfig')

const getData = async (req, res) => {
    const sqlquery = "SELECT * FROM employee";
    await connection.query(sqlquery, (err, result) => {
        if (err) {
            res.send(err)
        }
        else {
            res.send(result)
        }
    })
}
const postData = async (req, res) => {
    const sqlquery = "INSERT INTO employee (id, name, salary) VALUES ($1, $2, $3)";
    const { id, name, salary } = req.body;
    await connection.query(sqlquery, [id, name, salary], (err, result) => {
        if (err) {
            res.send(err);
        } else {
            res.send(reault, "Data inserted successfully");
        }
    });
};

const deleteData = async (req,res) =>{
    const id = req.query.id;
    const sqlquery = `DELETE FROM employee WHERE id=$1`
    await connection.query(sqlquery, [id], (err, result) => {
        if (err) {
            res.send(err);
        } else {
            res.send("Data deleted successfully");
        }
    });
}

const updateData = async (req,res) =>{
    const {  name, salary } = req.body;
    const id = req.query.id;
    const sqlquery = `UPDATE employee SET name = $1, salary = $2 WHERE id = $3`;
    await connection.query(sqlquery, [name,salary, id], (err, result) => {
        if (err) {
            res.send(err);
        } else {
            res.send("Data updated successfully");
        }
    });
}

module.exports = { getData,postData, deleteData, updateData }