import { useState } from "react";
import formatClientDate from "./../../utils/formatClientDate.js";
export default function TimePointList({ timePointList = [], fun = () => {} }) {
  const [selectedIndex, setSelectedIndex] = useState(timePointList.length - 1);
  return timePointList.map((element, i) => {
    const date = formatClientDate(element)
    return (
      <li
        className={
          `timePointListBlock__elem ${(selectedIndex === i)
            ? "is-active"
            : null}`
        }
        onClick={() => {
          setSelectedIndex(i);
          fun(i);
        }}
        key={i}
      >
        {date}
      </li>
    );
  });
}
