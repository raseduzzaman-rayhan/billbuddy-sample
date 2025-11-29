import React from 'react';
import { FaChevronDown } from 'react-icons/fa';

const FAQCard = ({ index, faq, toggleFAQ,openIndex }) => {
    return (
        <div
            key={index}
            className="border border-gray-200 rounded-2xl shadow-sm overflow-hidden bg-white"
        >
            <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-gray-800 hover:bg-gray-50"
            >
                <span>{faq.question}</span>
                <FaChevronDown
                    className={`transition-transform duration-300 ${openIndex === index ? "rotate-180 text-blue-600" : ""
                        }`}
                />
            </button>
            {openIndex === index && (
                <div className="px-6 pb-4 text-gray-600">{faq.answer}</div>
            )}
        </div>
    );
};

export default FAQCard;