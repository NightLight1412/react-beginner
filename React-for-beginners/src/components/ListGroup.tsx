import { useState } from "react";

interface Props {
  items: string[];
  heading: string;
  onSelectItem: (item: string) => void;
}

// import { MouseEvent } from "react";
function ListGroup(props: Props) {
  const [selectedIndex, setSelectedIndex] = useState(-1);

  // arr[0]; // variable (selectedIndex)
  // arr[1]; // updater function
  // items = [];
  // const message = items.length === 0 ? <p>No item found</p> : null;

  // Event Handler
  // const handleClick = (event: MouseEvent) => console.log(event);
  const message = props.items.length === 0 && <p>No item found</p>;
  return (
    <>
      <h1>{props.heading}</h1>
      {message}
      <ul className="list-group">
        {props.items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => {
              setSelectedIndex(index);
              props.onSelectItem(item);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
