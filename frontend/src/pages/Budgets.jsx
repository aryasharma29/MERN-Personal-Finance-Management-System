import { useEffect, useState } from "react";

import Layout from "../components/Layout";

import {
    getBudgets,
    addBudget,
    updateBudget,
    deleteBudget
} from "../services/budgetService";

import { getBudgetUtilization } from "../services/dashboardService";

import {
    FaPen,
    FaTrash
} from "react-icons/fa6";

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

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import "../styles/budgets.css";

function Budgets(){

    const categories = [

        "Food",
        "Transport",
        "Shopping",
        "Bills",
        "Entertainment",
        "Health",
        "Education",
        "Other"

    ];

    const [budgets,setBudgets] = useState([]);

    const [budgetChart,setBudgetChart] = useState([]);

    const [editingId,setEditingId] = useState(null);

    const [selectedMonth,setSelectedMonth] = useState(null);

    const [formData,setFormData] = useState({

        category:"Food",

        limit:"",

        month:""

    });

    useEffect(()=>{

        fetchBudgets();

        fetchBudgetChart();

    },[]);

    const fetchBudgets = async()=>{

        try{

            const data = await getBudgets();

            setBudgets(data.budgets);

        }

        catch(error){

            console.log(error);

        }

    };

    const fetchBudgetChart = async()=>{

        try{

            const data = await getBudgetUtilization();

            setBudgetChart(data.budgets);

        }

        catch(error){

            console.log(error);

        }

    };

    const handleChange=(e)=>{

        setFormData({

            ...formData,

            [e.target.name]:e.target.value

        });

    };

    const handleSubmit=async(e)=>{

        e.preventDefault();

        const budgetData={

            category:formData.category,

            limit:Number(formData.limit),

            month:formData.month

        };

        try{

            if(editingId){

                await updateBudget(
                    editingId,
                    budgetData
                );

            }

            else{

                await addBudget(
                    budgetData
                );

            }

            resetForm();

            fetchBudgets();

            fetchBudgetChart();

        }

        catch(error){

            console.log(error);

        }

    };

    const editBudget=(budget)=>{

        setEditingId(budget._id);

        setFormData({

            category:budget.category,

            limit:String(budget.limit),

            month:budget.month

        });

        setSelectedMonth(
            new Date(budget.month)
        );

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    };

    const removeBudget=async(id)=>{

        try{

            await deleteBudget(id);

            fetchBudgets();

            fetchBudgetChart();

        }

        catch(error){

            console.log(error);

        }

    };

    const resetForm=()=>{

        setFormData({

            category:"Food",

            limit:"",

            month:""

        });

        setSelectedMonth(null);

        setEditingId(null);

    };

    const totalBudget = budgets.reduce(

        (sum,item)=>sum+Number(item.limit),

        0

    );
        return(

<Layout>

<div className="budgets-page">

<div className="budget-summary">


<div className="budget-card">

<p>
    Total Budget
</p>

<h2>

₹ {totalBudget.toLocaleString("en-IN")}

</h2>

</div>



<div className="budget-card">

<p>
    Categories
</p>

<h2>

{budgets.length}

</h2>

</div>



<div className="budget-card">

<p>
    Current Month
</p>

<h2>

{

new Date().toLocaleString(

"default",

{

month:"long"

}

)

}

</h2>

</div>


</div>



{/* Budget Utilization Chart */}

<div className="budget-chart">

<h3>

Budget Utilization

</h3>

<ResponsiveContainer

width="100%"

height={320}

>

<BarChart data={budgetChart}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="category"/>

<YAxis/>

<Tooltip

contentStyle={{

background:"#1e293b",

border:"1px solid #334155"

}}

/>

<Legend/>

<Bar

dataKey="limit"

fill="#22c55e"

name="Budget"

/>

<Bar

dataKey="spent"

fill="#f97316"

name="Spent"

/>

</BarChart>

</ResponsiveContainer>

</div>



<form

className="budget-form"

onSubmit={handleSubmit}

>

<h3>

{

editingId

?

"Edit Budget"

:

"Create Budget"

}

</h3>

<select

name="category"

value={formData.category}

onChange={handleChange}

>

{

categories.map(category=>(

<option

key={category}

value={category}

>

{category}

</option>

))

}

</select>

<input

type="number"

name="limit"

placeholder="Budget Limit"

value={formData.limit}

onChange={handleChange}

required

/>

<DatePicker

selected={selectedMonth}

onChange={(date)=>{

setSelectedMonth(date);

setFormData({

...formData,

month:

date.toLocaleString(

"default",

{

month:"long",

year:"numeric"

}

)

});

}}

showMonthYearPicker

showYearDropdown

scrollableYearDropdown

yearDropdownItemNumber={10}

dateFormat="MMMM yyyy"

placeholderText="Select Month"

className="month-picker"

/>

<button className="primary-btn">

{

editingId

?

"Update Budget"

:

"Create Budget"

}

</button>

</form>



<div className="budget-list">
    {

budgets.map((budget)=>(

<div

className="budget-item"

key={budget._id}

>

<div className="budget-top">

<h3>

{budget.category}

</h3>

<div>

<button

className="edit-btn"

onClick={()=>editBudget(budget)}

>

<FaPen/>

</button>

<button

className="delete-btn"

onClick={()=>removeBudget(budget._id)}

>

<FaTrash/>

</button>

</div>

</div>

<div className="budget-details">

<div>

<p>

Budget

</p>

<h3>

₹ {Number(budget.limit).toLocaleString("en-IN")}

</h3>

</div>

<div>

<p>

Spent

</p>

<h3 className="expense">

₹ {Number(budget.spent || 0).toLocaleString("en-IN")}

</h3>

</div>

<div>

<p>

Remaining

</p>

<h3 className="income">

₹ {Number(budget.remaining || 0).toLocaleString("en-IN")}

</h3>

</div>

</div>

<div className="progress-container">

<div className="progress-bar">

<div

className={

budget.percentage >= 90

?

"progress danger"

:

budget.percentage >= 70

?

"progress warning"

:

"progress"

}

style={{

width:`${budget.percentage}%`

}}

>

</div>

</div>

<p>

{budget.percentage}% used

</p>

</div>

<p className="budget-month">

Month: {budget.month}

</p>

</div>

))

}

</div>

</div>

</Layout>

);

}

export default Budgets;