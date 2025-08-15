const express = require('express');

const EmpRouter = express.Router();

const {getData, postData,deleteData,updateData} = require("../../Controller/empController/empCntroller")

EmpRouter.get("/getdata", getData)
EmpRouter.post("/savedata",postData )
EmpRouter.delete("/deletedata", deleteData)
EmpRouter.put("/updatedata",updateData)

module.exports = EmpRouter