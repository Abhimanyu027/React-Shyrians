import React from "react";

const RightCardContent = () => {
  return (
    <div className="h-full w-full  absolute flex flex-col top-0 left-0 justify-between p-9">
      <h2 className="bg-white rounded-full h-15 w-15 justify-center items-center text-2xl font-bold flex">
        1
      </h2>
      <div>
        <p className="text-white mb-20 text-xl leading-normal">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vitae
          aliquid sunt deleniti iure iste amet quidem dolore laudantium.
        </p>
        <div className="flex justify-between">
          <button className="bg-blue-500 px-6 py-3 rounded-full text-white font-semibold">
            Satisfied
          </button>
          <button className="bg-blue-500 px-6 py-3 rounded-full text-white font-semibold">
            {" "}
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
