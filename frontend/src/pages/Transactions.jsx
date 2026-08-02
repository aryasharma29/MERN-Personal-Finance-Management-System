import { useEffect, useState } from "react";
import Layout from "../components/Layout";

import {
    getTransactions,
    addTransaction,
    updateTransaction,
    deleteTransaction
} from "../services/transactionService";

import {
    FaPen,
    FaTrash
} from "react-icons/fa6";

import "../styles/transactions.css";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    Legend
} from "recharts";


function Transactions(){


    const [transactions,setTransactions] = useState([]);

    const [editingId,setEditingId] = useState(null);

    const [month, setMonth] = useState(
    new Date().toISOString().slice(0,7)
);

    const [searchText,setSearchText] = useState("");

    const [filterType,setFilterType] = useState("All");

    const [filterCategory,setFilterCategory] = useState("All");



    const expenseCategories = [

        "Food",
        "Transport",
        "Shopping",
        "Bills",
        "Entertainment",
        "Health",
        "Education",
        "Other"

    ];



    const incomeCategories = [

        "Salary",
        "Business",
        "Freelance",
        "Investment",
        "Gift",
        "Other"

    ];





    const [formData,setFormData] = useState({

        amount:"",

        type:"Expense",

        category:"Food",

        date:new Date()
        .toISOString()
        .split("T")[0],

        note:""

    });






    useEffect(()=>{

        fetchTransactions();

    },[]);







    const fetchTransactions = async()=>{

        try{

            const data = await getTransactions();

            setTransactions(data.transactions);

        }
        catch(error){

            console.log(error);

        }

    };







    const handleChange=(e)=>{

        const {name,value}=e.target;


        if(name==="type"){


            setFormData({

                ...formData,

                type:value,

                category:

                value==="Expense"

                ?

                "Food"

                :

                "Salary"

            });


        }

        else{


            setFormData({

                ...formData,

                [name]:value

            });


        }


    };








    const handleSubmit=async(e)=>{


        e.preventDefault();


        const transactionData={


            title:formData.category,


            amount:Number(formData.amount),


            type:formData.type,


            category:formData.category,


            date:formData.date,


            note:formData.note


        };





        try{


            if(editingId){


                await updateTransaction(

                    editingId,

                    transactionData

                );


            }

            else{


                await addTransaction(

                    transactionData

                );


            }



            resetForm();


            setSelectedDate(new Date());


            await fetchTransactions();


        }


        catch(error){


            console.log(error);


        }


    };


    const resetForm=()=>{


        setFormData({

            amount:"",

            type:"Expense",

            category:"Food",

            date:new Date()
            .toISOString()
            .split("T")[0],

            note:""

        });



        setEditingId(null);


    };

    const editTransaction=(item)=>{


        setEditingId(item._id);



        setFormData({

            amount:String(item.amount),

            type:item.type,

            category:item.category,

            date:item.date.split("T")[0],

            note:item.note || ""

        });


        window.scrollTo({

            top:0,

            behavior:"smooth"

        });


    };


    const removeTransaction=async(id)=>{


        try{


            await deleteTransaction(id);


            await fetchTransactions();


        }

        catch(error){

            console.log(error);

        }


    };
    const filteredTransactions = transactions.filter((item)=>{

   const monthMatch =
    item.date.slice(0,7) === month;

    const searchMatch =

        (item.category || "")
        .toLowerCase()
        .includes(
            searchText.toLowerCase()
        )

        ||

        (item.title || "")
        .toLowerCase()
        .includes(
            searchText.toLowerCase()
        )

        ||

        (item.note || "")
        .toLowerCase()
        .includes(
            searchText.toLowerCase()
        );




    const typeMatch =

        filterType==="All"

        ||

        item.type===filterType;



    const categoryMatch =

        filterCategory==="All"

        ||

        item.category===filterCategory;



    return (

    monthMatch

    &&

    searchMatch

    &&

    typeMatch

    &&

    categoryMatch

);


});



const income = filteredTransactions

.filter(item=>item.type==="Income")

.reduce(

(sum,item)=>sum+Number(item.amount),

0

);



const expense = filteredTransactions

.filter(item=>item.type==="Expense")

.reduce(

(sum,item)=>sum+Number(item.amount),

0

);

const chartData = [

    {

        name: "Transactions",

        Income: income,

        Expense: expense

    }

];


return(

<Layout>


<div className="transactions-page">

<div className="transaction-filters">

<input
    type="month"
    value={month}
    onChange={(e)=>setMonth(e.target.value)}
/>

<input

placeholder="Search..."

value={searchText}

onChange={(e)=>setSearchText(e.target.value)}

/>


<select

value={filterType}

onChange={(e)=>setFilterType(e.target.value)}

>

<option>
All
</option>

<option>
Income
</option>

<option>
Expense
</option>


</select>





<select

value={filterCategory}

onChange={(e)=>setFilterCategory(e.target.value)}

>


<option>
All
</option>


{

[

...expenseCategories,

...incomeCategories

]

.map(cat=>(

<option key={cat}>
{cat}
</option>

))

}


</select>





</div>








<div className="transaction-summary">


<div className="transaction-card">

<p>
Income
</p>

<h2 className="income">

₹ {income.toLocaleString("en-IN")}

</h2>

</div>





<div className="transaction-card">

<p>
Expense
</p>

<h2 className="expense">

₹ {expense.toLocaleString("en-IN")}

</h2>

</div>





<div className="transaction-card">

<p>
Balance
</p>

<h2>

₹ {(income-expense)
.toLocaleString("en-IN")}

</h2>

</div>

</div>

<div className="transaction-chart">

    <h3>

        Income vs Expense

    </h3>

    <ResponsiveContainer
        width="100%"
        height={300}
    >

        <BarChart data={chartData}>

            <CartesianGrid
                strokeDasharray="3 3"
            />

            <XAxis dataKey="name"/>

            <YAxis/>

            <Tooltip
                contentStyle={{

                    background:"#1e293b",

                    border:"1px solid #334155"

                }}
            />

            <Legend/>

            <Bar
                dataKey="Income"
                fill="#22c55e"
            />

            <Bar
                dataKey="Expense"
                fill="#ef4444"
            />

        </BarChart>

    </ResponsiveContainer>

</div>

<form

className="transaction-form"

onSubmit={handleSubmit}

>


<h3>

{
editingId
?
"Edit Transaction"
:
"Add Transaction"
}

</h3>





<input

name="amount"

type="number"

placeholder="Amount"

value={formData.amount}

onChange={handleChange}

required

/>







<select

name="type"

value={formData.type}

onChange={handleChange}

>


<option>
Expense
</option>


<option>
Income
</option>


</select>







<select

name="category"

value={formData.category}

onChange={handleChange}

>


{

(

formData.type==="Expense"

?

expenseCategories

:

incomeCategories

)

.map(cat=>(

<option key={cat}>
{cat}
</option>

))

}


</select>



<input

name="date"

type="date"

value={formData.date}

onChange={handleChange}

required

/>


<textarea

name="note"

placeholder="Note"

value={formData.note}

onChange={handleChange}

/>








<button

type="submit"

className="primary-btn"

>


{

editingId

?

"Update Transaction"

:

"Save Transaction"

}


</button>



</form>
<div className="transaction-table-card">


<table className="transaction-table">


<thead>

<tr>

<th>
Category
</th>


<th>
Amount
</th>


<th>
Type
</th>


<th>
Date
</th>


<th>
Action
</th>


</tr>

</thead>





<tbody>


{

filteredTransactions.map(item=>(


<tr key={item._id}>


<td>

{item.category}

</td>




<td>

₹ {Number(item.amount)
.toLocaleString("en-IN")}

</td>





<td

className={

item.type==="Income"

?

"income"

:

"expense"

}

>

{item.type}

</td>





<td>

{

new Date(item.date)

.toLocaleDateString("en-IN")

}

</td>







<td>



<button

className="edit-btn"

onClick={()=>editTransaction(item)}

>

<FaPen/>

</button>







<button

className="delete-btn"

onClick={()=>removeTransaction(item._id)}

>

<FaTrash/>

</button>



</td>




</tr>


))

}



</tbody>



</table>



</div>







</div>


</Layout>


);


}


export default Transactions;