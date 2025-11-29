import React, { useState } from "react";
import FAQCard from "../components/FAQCard";
import Logo from "../components/Logo";
import Navbar from "../components/Navbar";

const faqs = [
    {
        question: "How can I pay my utility bills online?",
        answer:
            "Simply log in to your account, choose your bill type (electricity, gas, water, etc.), enter the required details, and click 'Pay Bill'.",
    },
    {
        question: "Which types of bills are supported?",
        answer:
            "You can pay DESCO, WASA, TITAS, Internet, and mobile bills — with more options coming soon.",
    },
    {
        question: "Is there any service charge?",
        answer:
            "A minimal transaction fee may apply depending on the payment gateway used.",
    },
    {
        question: "How can I check my payment history?",
        answer:
            "Go to the 'My Bills' section from the navbar. There you can view all your past payments with date and status.",
    },
    {
        question: "What should I do if payment fails?",
        answer:
            "If your payment fails, please retry after a few minutes. If money is deducted but not reflected, contact our support team with transaction details.",
    },
    {
        question: "Is my payment information secure?",
        answer:
            "Yes, all transactions are encrypted and processed through trusted payment gateways to ensure your data is safe.",
    },
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-black via-[#020024] to-[#010037]">
            <header className='flex justify-between items-center w-11/12 mx-auto'>
                <Logo></Logo>
                <Navbar></Navbar>
            </header>
            <section className="max-w-5xl mx-auto px-4 py-10">
                <h2 className="text-4xl font-bold text-center mb-10 text-orange-400">
                    Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <FAQCard
                            key={index}
                            index={index}
                            faq={faq}
                            openIndex={openIndex}
                            toggleFAQ={toggleFAQ}
                        ></FAQCard>
                    ))}
                </div>
            </section>
        </div>

    );
};

export default FAQ;
