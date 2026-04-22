const newController = {

    add:(req,res)=>{
        let n1 = 10;
        let n2 = 20;
        
        let result = n1+n2;

        res.send("The sum is:" + result);
    },

    sub:(req,res)=>{
        let n1 = 50;
        let n2 = 30;

        let result = n1-n2;

        res.send("The difference is:" + result);
    },

    multi:(req,res)=>{
        let n1 = 10;
        let n2 = 10;
        let result = n1*n2;

        res.send("The product is:" + result);
    },

    div:(req,res)=>{
        let n1 = 100;
        let n2 = 5;

        let result = n1 / n2;
        
        res.send("The quotient is:" + result)
    }
};
module.exports = newController