import React, { useState } from 'react';
import { FaQuestionCircle } from 'react-icons/fa';

import Line from './Components/Line';
import GalleryWidget from './Components/GalleryWidget';

const tabs = ['About Me', 'Experiences', 'Recommended'];

const RightSidebar = () => {
  const [activeTab, setActiveTab] = useState('About Me');

  return (
    <div className="w-full bg-transparent text-white p-2 md:p-6 overflow-x-hidden">
      <div className="bg-[#2b2b2b] p-2 rounded-xl shadow-md border border-[#3a3a3a] flex">

        {/* Left side: Icons column */}
        <div className="flex flex-col items-center  w-[10%] ">
          
          <FaQuestionCircle className="text-gray-400 text-lg mb-4" />

          {/* 6 small containers in a row using grid */}
          <div className="gap-[0.5] mt-9 grid grid-cols-2 p-2 rounded-lg border-[#3a3a3a]">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="w-2 h-2 rounded-sm bg-[#3a3a3a] hover:bg-[#555] transition"
              />
            ))}
          </div>

        </div>

        {/* Right side: Tabs + Content */}
        <div className="flex-1 ">
          {/* Tabs */}
          <div className="flex justify-evenly mb-4 border-[#3a3a3a] rounded-2xl p-2 pb-3 bg-[#1e1e1e] ">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full w-full mr-1 font-medium transition-all ${activeTab === tab
                  ? 'bg-zinc-700  text-white shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
                  : 'bg-transparent hover:bg-[#3a3a3a] hover:shadow text-gray-300'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>



          {/* Tab Content */}
          <div className="text-sm leading-relaxed max-h-50 overflow-y-auto text-gray-300 pr-2 pb-2 ">
            <p className=''>
              Hello! I'm Piyush Singh, I Mern Stack Developer with Great UnderStanding of Frontend and Backend I’ve been working at this awesome company for 3 years now.
            </p>
            <br />
            <p>
              I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters - Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <Line />
      </div>
      <div className="mt-6">
        <GalleryWidget />
      </div>
      <div className="mt-6">
        <Line />
      </div>
    </div>
  );
};

export default RightSidebar;
