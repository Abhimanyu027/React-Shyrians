
import React from "react";
import RightCard from "./RightCard";

const Rightcontent = (props) => {
  return (
    <div className="h-full p-4 w-2/3 flex flex-nowrap gap-6">
      {props.users && props.users.map((elem, index) => {
        return (
          <RightCard
            key={index}
            img={elem.img}
          />
        );
      })}
    </div>
  );
};

export default Rightcontent;
