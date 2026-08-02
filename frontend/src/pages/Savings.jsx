import { useEffect, useState } from "react";

import Layout from "../components/Layout";

import {
    getSavings,
    addSaving,
    updateSaving,
    deleteSaving
} from "../services/savingsService";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import {
    FaPen,
    FaTrash
} from "react-icons/fa6";

import "../styles/savings.css";

function Savings(){

    const [savings,setSavings] = useState([]);

    const [editingId,setEditingId] = useState(null);

    const [selectedDate,setSelectedDate] = useState(null);

    const [formData,setFormData] = useState({

        goalName:"",
        targetAmount:"",
        currentAmount:"",
        targetDate:""

    });

    useEffect(()=>{

        fetchSavings();

    },[]);

    const fetchSavings = async()=>{

        try{

            const data = await getSavings();

            setSavings(data.savings);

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

        const data={

            goalName:formData.goalName,

            targetAmount:Number(formData.targetAmount),

            currentAmount:Number(formData.currentAmount),

            targetDate:formData.targetDate

        };

        try{

            if(editingId){

                await updateSaving(
                    editingId,
                    data
                );

            }
            else{

                await addSaving(data);

            }

            resetForm();

            fetchSavings();

        }
        catch(error){

            console.log(error);

        }

    };

    const editSaving=(saving)=>{

        setEditingId(saving._id);

        setFormData({

            goalName:saving.goalName,

            targetAmount:String(saving.targetAmount),

            currentAmount:String(saving.currentAmount),

            targetDate:saving.targetDate

        });

        setSelectedDate(
            new Date(saving.targetDate)
        );

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    };

    const removeSaving=async(id)=>{

        try{

            await deleteSaving(id);

            fetchSavings();

        }
        catch(error){

            console.log(error);

        }

    };

    const resetForm=()=>{

        setFormData({

            goalName:"",
            targetAmount:"",
            currentAmount:"",
            targetDate:""

        });

        setSelectedDate(null);

        setEditingId(null);

    };

    const totalTarget = savings.reduce(

        (sum,item)=>sum+Number(item.targetAmount),

        0

    );

    const totalSaved = savings.reduce(

        (sum,item)=>sum+Number(item.currentAmount),

        0

    );

    const overallProgress =

        totalTarget>0

        ?

        Math.round((totalSaved/totalTarget)*100)

        :

        0;

    return(

    <Layout>

    <div className="savings-page">

        <div className="saving-summary">

            <div className="saving-card">

                <p>Total Goals</p>

                <h2>{savings.length}</h2>

            </div>

            <div className="saving-card">

                <p>Total Saved</p>

                <h2>
                    ₹ {totalSaved.toLocaleString("en-IN")}
                </h2>

            </div>

            <div className="saving-card">

                <p>Total Target</p>

                <h2>
                    ₹ {totalTarget.toLocaleString("en-IN")}
                </h2>

            </div>

            <div className="saving-card">

                <p>Overall Progress</p>

                <h2>{overallProgress}%</h2>

            </div>
                    </div>

        <form
            className="saving-form"
            onSubmit={handleSubmit}
        >

            <h3>

                {
                    editingId
                    ?
                    "Edit Goal"
                    :
                    "Create Saving Goal"
                }

            </h3>

            <input
                name="goalName"
                placeholder="Goal Name"
                value={formData.goalName}
                onChange={handleChange}
                required
            />

            <input
                type="number"
                name="targetAmount"
                placeholder="Target Amount"
                value={formData.targetAmount}
                onChange={handleChange}
                required
            />

            <input
                type="number"
                name="currentAmount"
                placeholder="Current Saved Amount"
                value={formData.currentAmount}
                onChange={handleChange}
            />

            <DatePicker

                selected={selectedDate}

                onChange={(date)=>{

                    setSelectedDate(date);

                    setFormData({

                        ...formData,

                        targetDate:date

                    });

                }}

                dateFormat="dd MMMM yyyy"

                placeholderText="Target Date"

                className="date-picker"

            />

            <button className="primary-btn">

                {
                    editingId
                    ?
                    "Update Goal"
                    :
                    "Create Goal"
                }

            </button>

        </form>

        <div className="saving-list">

        {

            savings.map((saving)=>{

                const percentage = Math.min(

                    Math.round(
                        (saving.currentAmount / saving.targetAmount) * 100
                    ),

                    100

                );

                const remaining =

                    saving.targetAmount - saving.currentAmount;

                return(

                <div

                    className="saving-item"

                    key={saving._id}

                >

                    <div className="saving-top">

                        <h3>
                            {saving.goalName}
                        </h3>

                        <div>

                            <button

                                className="edit-btn"

                                onClick={()=>editSaving(saving)}

                            >

                                <FaPen/>

                            </button>

                            <button

                                className="delete-btn"

                                onClick={()=>removeSaving(saving._id)}

                            >

                                <FaTrash/>

                            </button>

                        </div>

                    </div>

                    <p>

                        <strong>Target:</strong>

                        ₹ {saving.targetAmount.toLocaleString("en-IN")}

                    </p>

                    <p>

                        <strong>Saved:</strong>

                        ₹ {saving.currentAmount.toLocaleString("en-IN")}

                    </p>

                    <p>

                        <strong>Remaining:</strong>

                        ₹ {remaining.toLocaleString("en-IN")}

                    </p>

                    <div className="progress-bar">

                        <div

                            className={

                                percentage >= 100

                                ?

                                "progress"

                                :

                                percentage >= 70

                                ?

                                "progress warning"

                                :

                                "progress danger"

                            }

                            style={{

                                width:`${percentage}%`

                            }}

                        >

                        </div>

                    </div>

                    <p>

                        {percentage}% Completed

                    </p>

                    <p>

                        <strong>Target Date:</strong>{" "}

                        {

                            saving.targetDate

                            ?

                            new Date(saving.targetDate)

                            .toLocaleDateString("en-IN")

                            :

                            "Not Set"

                        }

                    </p>

                </div>

                );

            })

        }

        </div>

    </div>

    </Layout>

    );

}

export default Savings;