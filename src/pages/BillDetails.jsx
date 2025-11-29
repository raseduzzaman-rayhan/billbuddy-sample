import React from 'react';
import Logo from '../components/Logo';
import Navbar from '../components/Navbar';
import { useParams } from 'react-router';

const utilityBills = [
    {
        id: 1,
        bill_type: "Electricity",
        icon: "https://img.icons8.com/?size=100&id=69682&format=png&color=000000",
        organization: "DPDC",
        amount: 1760,
        due_date: "2025-03-25T06:57:58.110Z",
        image: "https://img.icons8.com/?size=100&id=69682&format=png&color=000000",
    },
    {
        id: 2,
        bill_type: "Water",
        icon: "https://cdn-icons-png.flaticon.com/512/728/728093.png",
        organization: "Dhaka WASA",
        amount: 650,
        due_date: "2025-03-18T06:57:58.110Z",
        image: "https://wasa.portal.gov.bd/sites/default/files/files/wasa.portal.gov.bd/page/25b0c88f_cfb3_4f10_8cb0_2b4b205c81d7/dhaka-wasa.jpg",
    },
    {
        id: 3,
        bill_type: "Gas",
        icon: "https://img.icons8.com/?size=100&id=119555&format=png&color=000000",
        organization: "Titas Gas",
        amount: 980,
        due_date: "2025-03-19T06:57:58.110Z",
        image: "https://i.ibb.co.com/392f2HBV/titas.jpg",
    },
    {
        id: 4,
        bill_type: "Telephone",
        icon: "https://cdn-icons-png.flaticon.com/512/597/597177.png",
        organization: "BTCL",
        amount: 420,
        due_date: "2025-03-26T06:57:58.110Z",
        image: "https://btcl.portal.gov.bd/sites/default/files/files/btcl.portal.gov.bd/page/53b4d61d_1b57_4b37_9a0c_10c0ef01d67b/btcl-building.jpg",
    },
    {
        id: 5,
        bill_type: "Internet",
        icon: "https://cdn-icons-png.flaticon.com/512/1042/1042339.png",
        organization: "Link3 Technologies",
        amount: 1300,
        due_date: "2025-03-24T06:57:58.110Z",
        image: "https://link3.net/storage/company-profile/link3-banner.jpg",
    },
    {
        id: 6,
        bill_type: "Mobile Postpaid",
        icon: "https://i.ibb.co.com/N8DyBRb/robi.png",
        organization: "Robi",
        amount: 890,
        due_date: "2025-03-23T06:57:58.110Z",
        image: "https://i.ibb.co.com/N8DyBRb/robi.png",
    },
    {
        id: 7,
        bill_type: "Waste Management",
        icon: "https://cdn-icons-png.flaticon.com/512/2907/2907263.png",
        organization: "DNCC Waste Service",
        amount: 250,
        due_date: "2025-03-25T06:57:58.110Z",
        image: "https://www.dncc.gov.bd/sites/default/files/files/dncc.portal.gov.bd/page/dncc-waste.jpg",
    },
    {
        id: 8,
        bill_type: "Akash TV",
        icon: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
        organization: "Skynet Cable TV",
        amount: 500,
        due_date: "2025-03-19T06:57:58.110Z",
        image: "https://skynetbd.net/assets/img/banner.jpg",
    },
    {
        id: 9,
        bill_type: "Community Service",
        icon: "https://cdn-icons-png.flaticon.com/512/1006/1006543.png",
        organization: "Bashundhara Housing Society",
        amount: 850,
        due_date: "2025-03-20T06:57:58.110Z",
        image: "https://bashundharar-a-block.com/images/society-office.jpg",
    },
];

const BillDetails = () => {
    const { id } = useParams();
    const bill = utilityBills.find((item) => item.id === parseInt(id));

    return (
        <div className="bg-gradient-to-r from-black via-[#020024] to-[#010037]">
            <header className="w-full px-6 flex justify-between items-center">
                <Logo />
                <Navbar />
            </header>
            <main className="w-9/12 mx-auto py-10">

                <div className="bg-green-100 rounded-lg shadow-md p-5 flex flex-col hover:shadow-lg transition duration-300">
                    <div
                        className="p-5 flex items-center justify-between"
                    >
                        <div className="w-32 h-32 rounded-full border-4 border-green-400 flex items-center justify-center">
                            <img
                                src={bill.image}
                                className="w-28 h-28 rounded-full object-cover"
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
                        // onClick={() => handlePay(bill.id)}
                        className="mt-2 px-4 py-2 bg-orange-400 text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition"
                    >
                        Pay Now
                    </button>
                </div>
            </main>
        </div>
    );
};

export default BillDetails;