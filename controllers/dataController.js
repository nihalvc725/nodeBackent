const dataController = {

    Body:(req,res)=>{
        const{name,email} = req.body
        res.send({name,email})
    },

    reqParams:(req,res)=>{

        const {name} = req.params;
        res.send({name})
    },

    reqQuery:(req,res)=>{

        const {name,email} = req.query;
        res.send({name,email})
    },

    check: (req, res) => {
    const { num } = req.params;
    const result = num * num;
    
    res.send({ 
        square: result 
    });
},

sum: (req, res) => {
    const { num1, num2 } = req.query;
    
    const result = Number(num1) + Number(num2);

    res.send({ 
        sum: result 
    });
}

}
module.exports = dataController