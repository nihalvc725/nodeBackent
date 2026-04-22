const oddController = {
    check: (req, res) => {
        const Number = req.body.number;

        if (Number % 2 === 0) {
            
            res.send("The number is even");

        } else {
            
            res.send("The number is odd");
        }
    }
};

module.exports = oddController;