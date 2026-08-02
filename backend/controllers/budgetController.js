const Budget = require("../models/Budget");
const Transaction = require("../models/Transaction");



const addBudget = async (req, res) => {

    try {


        const {
            category,
            limit,
            month
        } = req.body;



        const budget = await Budget.create({

            user:req.user.id,

            category,

            limit,

            month

        });



        res.status(201).json({

            success:true,

            message:"Budget added successfully",

            budget

        });



    } catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};







const getBudgets = async (req, res) => {

    try {



        const budgets = await Budget.find({

            user:req.user.id

        });





        const updatedBudgets = await Promise.all(


            budgets.map(async (budget)=>{

        const allTransactions = await Transaction.find({
    user: budget.user,
    category: budget.category,
    type:"Expense"
});

                const spentData = await Transaction.aggregate([

    {
        $match:{

            user:budget.user,

            category:budget.category,

            type:"Expense"

        }
    },


    {
        $addFields:{

            transactionMonth:{

                $dateToString:{

                    format:"%B %Y",

                    date:"$date"

                }

            }

        }
    },


    {
        $match:{

            transactionMonth:budget.month

        }
    },


    {
        $group:{

            _id:null,

            total:{

                $sum:"$amount"

            }

        }
    }

]);





                const spent =

                spentData.length > 0

                ?

                spentData[0].total

                :

                0;



                const remaining =

                budget.limit - spent;





                const percentage =

                budget.limit > 0

                ?

                Math.round(

                    (spent / budget.limit) * 100

                )

                :

                0;





                return {


                    ...budget._doc,


                    spent,


                    remaining,


                    percentage


                };



            })

        );






        res.status(200).json({


            success:true,


            budgets:updatedBudgets


        });




    } catch(error){


        res.status(500).json({


            success:false,


            message:error.message


        });


    }

};








const getBudgetById = async (req, res) => {

    try {


        const budget = await Budget.findOne({

            _id:req.params.id,

            user:req.user.id

        });



        if(!budget){

            return res.status(404).json({

                success:false,

                message:"Budget not found"

            });

        }




        res.status(200).json({

            success:true,

            budget

        });



    } catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};








const updateBudget = async (req, res) => {

    try {



        const budget = await Budget.findOneAndUpdate(

            {

                _id:req.params.id,

                user:req.user.id

            },


            req.body,


            {

                new:true,

                runValidators:true

            }

        );





        if(!budget){


            return res.status(404).json({

                success:false,

                message:"Budget not found"

            });


        }





        res.status(200).json({

            success:true,

            message:"Budget updated successfully",

            budget

        });




    } catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};








const deleteBudget = async (req, res) => {

    try {



        const budget = await Budget.findOneAndDelete({

            _id:req.params.id,

            user:req.user.id

        });





        if(!budget){


            return res.status(404).json({

                success:false,

                message:"Budget not found"

            });


        }





        res.status(200).json({

            success:true,

            message:"Budget deleted successfully"

        });





    } catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};







module.exports = {


    addBudget,

    getBudgets,

    getBudgetById,

    updateBudget,

    deleteBudget


};