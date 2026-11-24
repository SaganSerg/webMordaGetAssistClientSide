import getContent from "../../utils/getContent.js";
import { useState } from 'react';
export default function ServiceList({ serviceList, fun = ()=>{} } ) {
    const [selectedIndex, setSelectedIndex] = useState(0);
  return serviceList.map((element, i) => {
    return (
      <label className="servise__inputLabel inputLabel" key={i}>
        <input
          type="radio"
          name="servises"
          className="servises__input serviseInput"
          checked={selectedIndex === i}
          value={element.serviseName}
          onChange={() => {
                setSelectedIndex(i)
                fun(element.serviseName)
          }}
        />
        {getContent(element.contentCode)}
      </label>
    );
  });
}

