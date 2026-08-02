const Transaction = require("../models/Transaction");



const addTransaction = async (req, res) => {

    try {

        console.log("Received Body:", req.body);


        const {
            title,
            amount,
            type,
            category,
            date,
            note
        } = req.body;



        console.log("Amount received:", amount);



        const transaction = await Transaction.create({

            user: req.user.id,

            title,

            amount: Number(amount),

            type,

            category,

            date,

            note

        });



        console.log("Amount saved:", transaction.amount);



        res.status(201).json({

            success: true,

            message: "Transaction added successfully",

            transaction

        });


    } catch (error) {

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};





const getTransactions = async (req, res) => {

    try {


        const transactions = await Transaction.find({

            user:req.user.id

        }).sort({

            date:-1

        });



        res.status(200).json({

            success:true,

            transactions

        });


    } catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};






const getTransactionById = async(req,res)=>{

    try{


        const transaction = await Transaction.findOne({

            _id:req.params.id,

            user:req.user.id

        });



        if(!transaction){

            return res.status(404).json({

                success:false,

                message:"Transaction not found"

            });

        }



        res.status(200).json({

            success:true,

            transaction

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};







const updateTransaction = async(req,res)=>{

    try{


        console.log("Update body:",req.body);



        const transaction = await Transaction.findOneAndUpdate(

            {

                _id:req.params.id,

                user:req.user.id

            },


            {

                ...req.body,

                amount:Number(req.body.amount)

            },


            {

                new:true,

                runValidators:true

            }

        );



        if(!transaction){

            return res.status(404).json({

                success:false,

                message:"Transaction not found"

            });

        }



        console.log("Updated amount:",transaction.amount);



        res.status(200).json({

            success:true,

            message:"Transaction updated successfully",

            transaction

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};








const deleteTransaction = async(req,res)=>{

    try{


        const transaction = await Transaction.findOneAndDelete({

            _id:req.params.id,

            user:req.user.id

        });



        if(!transaction){

            return res.status(404).json({

                success:false,

                message:"Transaction not found"

            });

        }



        res.status(200).json({

            success:true,

            message:"Transaction deleted successfully"

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};



module.exports = {

    addTransaction,

    getTransactions,

    getTransactionById,

    updateTransaction,

    deleteTransaction

};