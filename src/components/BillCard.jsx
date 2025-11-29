import React from 'react';

const BillCard = ({ bill, handleSeeDetails }) => {
    return (
        <div className="bg-green-100 rounded-lg shadow-md p-5 flex flex-col hover:shadow-lg transition duration-300">
            <div
                key={bill.id}
                className="p-5 flex items-center justify-between"
            >
                <div className="flex items-center gap-4">
                    <img
                        src={bill.icon}
                        alt={bill.bill_type}
                        className="w-20 h-20 object-contain"
                    />
                </div>
                <div className="text-right">
                    <h2 className="text-lg text-black font-semibold capitalize">
                        Bill : {bill.bill_type}
                    </h2>
                    <p className="text-md font-bold text-green-600">Amount : {bill.amount}tk</p>
                </div>
            </div>
            <button
                onClick={() => handleSeeDetails(bill.id)}
                className="mt-2 px-4 py-2 bg-orange-400 text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition"
            >
                See Details
            </button>
        </div>
    );
};

export default BillCard;