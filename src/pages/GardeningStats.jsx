import React from "react";
import { FaLeaf, FaUserFriends, FaSeedling, FaAward } from "react-icons/fa";
import CountUp from "react-countup";

const GardeningStats = () => {
  const stats = [
    { icon: <FaUserFriends />, title: "Gardeners", value: 1200, suffix: "+" },
    { icon: <FaSeedling />, title: "Tips Shared", value: 850, suffix: "+" },
    { icon: <FaAward />, title: "Featured Experts", value: 50, suffix: "+" },
    { icon: <FaLeaf />, title: "Plant Types Covered", value: 300, suffix: "+" }
  ];

  return (
    <div className="py-10 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-green-500 mb-8">📊 Gardening Community Stats</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((stat, index) => (
          <div key={index} className="p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all">
            <div className="text-green-400 text-4xl mb-3">{stat.icon}</div>
            <h3 className="text-xl font-bold text-green-400">
              <CountUp end={stat.value} duration={10} suffix={stat.suffix} />
            </h3>
            <p className="">{stat.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GardeningStats;