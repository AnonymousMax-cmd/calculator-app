const express = require("express");

const router = express.Router();

// POST /calculate
router.post("/calculate", (req, res) => {

    const { num1, num2, operation } = req.body;

    console.log(req.body);

    let result;

    switch (operation) {

        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

case "/":

    if(num2===0){

        return res.status(400).json({

            message:"Division by zero is not allowed."

        });

    }

    result=num1/num2;

    break;

        default:
            return res.status(400).json({
                message: "Invalid Operation"
            });

    }

    res.json({
        result: result
    });

});

module.exports = router;