import { useEffect, useState } from "react";
import Layout from "../components/Layout";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend
} from "recharts";

import {
    getInvestments,
    addInvestment,
    updateInvestment,
    deleteInvestment
} from "../services/investmentService";

import "../styles/investments.css";

function Investments() {

    const COLORS = [

        "#f97316",
        "#22c55e",
        "#3b82f6",
        "#eab308",
        "#a855f7",
        "#ef4444"

    ];

    const [investments, setInvestments] = useState([]);

    const [editId, setEditId] = useState(null);

    const [date, setDate] = useState(null);

    const [form, setForm] = useState({

        investmentName: "",
        amount: "",
        investmentType: "",
        purchaseDate: "",
        currentValue: ""

    });

    useEffect(()=>{

        loadInvestments();

    },[]);

    const loadInvestments = async()=>{

        const data = await getInvestments();

        setInvestments(data.investments);

    };

    const handleChange = (e)=>{

        const {name,value}=e.target;

        setForm({

            ...form,

            [name]:

            name==="amount" || name==="currentValue"

            ?

            value === "" ? "" : Number(value)

            :

            value

        });

    };

    const handleSubmit = async(e)=>{

        e.preventDefault();

        const data = {

            ...form,

            amount:Number(form.amount),

            currentValue:Number(form.currentValue),

            purchaseDate:date

        };

        if(editId){

            await updateInvestment(

                editId,

                data

            );

        }

        else{

            await addInvestment(data);

        }

        setForm({

            investmentName:"",
            amount:"",
            investmentType:"",
            purchaseDate:"",
            currentValue:""

        });

        setDate(null);

        setEditId(null);

        loadInvestments();

    };

    const editHandler=(item)=>{

        setEditId(item._id);

        setForm({

            investmentName:item.investmentName,

            amount:Number(item.amount),

            investmentType:item.investmentType,

            purchaseDate:item.purchaseDate,

            currentValue:Number(item.currentValue)

        });

        setDate(

            new Date(item.purchaseDate)

        );

    };

    const deleteHandler=async(id)=>{

        await deleteInvestment(id);

        loadInvestments();

    };

    const totalInvested = investments.reduce(

        (sum,item)=>

        sum + Number(item.amount),

        0

    );

    const currentValue = investments.reduce(

        (sum,item)=>

        sum + Number(item.currentValue),

        0

    );

    const totalReturn = currentValue - totalInvested;

    // Portfolio Allocation Pie Chart

    const portfolioData = [];

    investments.forEach((item)=>{

        const existing = portfolioData.find(

            data=>data.name===item.investmentType

        );

        if(existing){

            existing.value += Number(item.amount);

        }

        else{

            portfolioData.push({

                name:item.investmentType,

                value:Number(item.amount)

            });

        }

    });

    // Invested vs Current Value

    const performanceData = investments.map((item)=>({

        name:item.investmentName,

        Invested:Number(item.amount),

        Current:Number(item.currentValue)

    }));
        return(

        <Layout>

            <div className="investments-page">

                <div className="investment-summary">

                    <div className="investment-card">

                        <p>Total Invested</p>

                        <h2>
                            ₹ {totalInvested.toLocaleString("en-IN")}
                        </h2>

                    </div>

                    <div className="investment-card">

                        <p>Current Value</p>

                        <h2>
                            ₹ {currentValue.toLocaleString("en-IN")}
                        </h2>

                    </div>

                    <div className="investment-card">

                        <p>Total Return</p>

                        <h2
                            className={
                                totalReturn >= 0
                                ?
                                "income"
                                :
                                "expense"
                            }
                        >
                            ₹ {totalReturn.toLocaleString("en-IN")}
                        </h2>

                    </div>

                </div>


                {/* Portfolio Allocation */}

                <div className="investment-chart">

                    <h3>

                        Portfolio Allocation

                    </h3>

                    <ResponsiveContainer
                        width="100%"
                        height={320}
                    >

                        <PieChart>

                            <Pie

                                data={portfolioData}

                                dataKey="value"

                                nameKey="name"

                                outerRadius={110}

                                label

                            >

                                {

                                    portfolioData.map((entry,index)=>(

                                        <Cell

                                            key={index}

                                            fill={
                                                COLORS[
                                                    index % COLORS.length
                                                ]
                                            }

                                        />

                                    ))

                                }

                            </Pie>

                            <Tooltip

                                contentStyle={{

                                    background:"#1e293b",

                                    border:"1px solid #334155"

                                }}

                            />

                        </PieChart>

                    </ResponsiveContainer>

                </div>


                {/* Performance Chart */}

                <div className="investment-chart">

                    <h3>

                        Invested vs Current Value

                    </h3>

                    <ResponsiveContainer
                        width="100%"
                        height={330}
                    >

                        <BarChart data={performanceData}>

                            <CartesianGrid strokeDasharray="3 3"/>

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

                                dataKey="Invested"

                                fill="#f97316"

                            />

                            <Bar

                                dataKey="Current"

                                fill="#22c55e"

                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>


                <form

                    className="investment-form"

                    onSubmit={handleSubmit}

                >

                    <h3>

                        {

                            editId

                            ?

                            "Update Investment"

                            :

                            "Add Investment"

                        }

                    </h3>

                    <input

                        name="investmentName"

                        placeholder="Investment Name"

                        value={form.investmentName}

                        onChange={handleChange}

                    />

                    <input

                        name="amount"

                        type="number"

                        placeholder="Invested Amount"

                        value={form.amount}

                        onChange={handleChange}

                    />

                    <select

                        name="investmentType"

                        value={form.investmentType}

                        onChange={handleChange}

                    >

                        <option value="">

                            Select Investment Type

                        </option>

                        <option>

                            Stock

                        </option>

                        <option>

                            Mutual Fund

                        </option>

                        <option>

                            Gold

                        </option>

                        <option>

                            Crypto

                        </option>

                    </select>

                    <DatePicker

                        selected={date}

                        onChange={(d)=>setDate(d)}

                        className="date-picker"

                        placeholderText="Select Purchase Date"

                        dateFormat="dd-MM-yyyy"

                    />

                    <input

                        name="currentValue"

                        type="number"

                        placeholder="Current Value"

                        value={form.currentValue}

                        onChange={handleChange}

                    />

                    <button className="primary-btn">

                        {

                            editId

                            ?

                            "Update"

                            :

                            "Save"

                        }

                    </button>

                </form>

                <div className="investment-list">
                    {

    investments.map((item)=>(

        <div

            className="investment-item"

            key={item._id}

        >

            <h3>

                {item.investmentName}

            </h3>

            <p>

                <strong>Type:</strong> {item.investmentType}

            </p>

            <p>

                <strong>Invested:</strong>

                ₹ {Number(item.amount).toLocaleString("en-IN")}

            </p>

            <p>

                <strong>Current:</strong>

                ₹ {Number(item.currentValue).toLocaleString("en-IN")}

            </p>

            <p>

                <strong>Return:</strong>

                <span

                    className={

                        Number(item.currentValue) >= Number(item.amount)

                        ?

                        "income"

                        :

                        "expense"

                    }

                >

                    ₹ {

                        (

                            Number(item.currentValue)

                            -

                            Number(item.amount)

                        ).toLocaleString("en-IN")

                    }

                </span>

            </p>

            <div className="investment-actions">

                <button

                    className="edit-btn"

                    onClick={()=>editHandler(item)}

                >

                    Edit

                </button>

                <button

                    className="delete-btn"

                    onClick={()=>deleteHandler(item._id)}

                >

                    Delete

                </button>

            </div>

        </div>

    ))

}

</div>

</div>

</Layout>

);

}

export default Investments;