const Investment = require("../models/Investment");



const addInvestment = async (req, res) => {

    try {


        const {
            investmentName,
            amount,
            investmentType,
            purchaseDate,
            currentValue
        } = req.body;




        const investment = await Investment.create({

            user: req.user.id,

            investmentName,

            amount: Number(amount),

            investmentType,

            purchaseDate,

            currentValue: Number(currentValue)

        });





        res.status(201).json({

            success:true,

            message:"Investment added successfully",

            investment

        });



    }
    catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};









const getInvestments = async (req,res)=>{


    try{


        const investments = await Investment.find({

            user:req.user.id

        });




        res.status(200).json({

            success:true,

            investments

        });



    }
    catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }


};









const getInvestmentById = async(req,res)=>{


    try{


        const investment = await Investment.findOne({

            _id:req.params.id,

            user:req.user.id

        });





        if(!investment){


            return res.status(404).json({

                success:false,

                message:"Investment not found"

            });


        }





        res.status(200).json({

            success:true,

            investment

        });



    }
    catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }


};









const updateInvestment = async(req,res)=>{


    try{


        const investment = await Investment.findOneAndUpdate(


            {

                _id:req.params.id,

                user:req.user.id

            },


            {

                ...req.body,

                amount:Number(req.body.amount),

                currentValue:Number(req.body.currentValue)

            },


            {

                new:true,

                runValidators:true

            }


        );






        if(!investment){


            return res.status(404).json({

                success:false,

                message:"Investment not found"

            });


        }





        res.status(200).json({

            success:true,

            message:"Investment updated successfully",

            investment

        });



    }
    catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }


};









const deleteInvestment = async(req,res)=>{


    try{


        const investment = await Investment.findOneAndDelete({

            _id:req.params.id,

            user:req.user.id

        });






        if(!investment){


            return res.status(404).json({

                success:false,

                message:"Investment not found"

            });


        }





        res.status(200).json({

            success:true,

            message:"Investment deleted successfully"

        });



    }
    catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }


};







module.exports = {

    addInvestment,

    getInvestments,

    getInvestmentById,

    updateInvestment,

    deleteInvestment

};