import React, { use } from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";


const statsDataPromise = fetch('/statsData.json')
    .then(res => res.json());

const StatsSection = () => {
    const stats = use(statsDataPromise);
    const { ref, inView } = useInView({
        triggerOnce: true, 
        threshold: 0.3, 
    });

    return (
        <div
            ref={ref}
            className="bg-gradient-to-r from-black via-[#020024] to-[#010037] shadow-md p-10 rounded-xl flex flex-col md:flex-row justify-around items-center gap-10 md:gap-0"
        >
            {stats.map((item, index) => (
                <div key={index} className="text-center">
                    <h2 className="text-6xl font-bold text-blue-600">
                        {inView ? (
                            <CountUp
                                start={0}
                                end={item.number}
                                duration={2.5}
                                suffix={item.suffix}
                            />
                        ) : (
                            0
                        )}
                    </h2>
                    <h3 className="text-lg font-semibold text-gray-50 tracking-wide mt-2">
                        {item.label}
                    </h3>
                    <p className="text-sm text-gray-600 font-medium tracking-widest mt-2 uppercase">
                        {item.description}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default StatsSection;
