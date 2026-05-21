//import { MouseEvent } from "react";
interface Props {
    items: string[];
    heading: string;
    // (item: string) => void
    onSelectItem: (item: string) => void; //onclick
}
import { useState } from "react";

// React.createElement('h1')
function ListGroup({ items, heading, onSelectItem }: Props) {
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const [itemList, setItemList] = useState(items);
    const [inputValue, setInputValue] = useState("");
    const [completedItems, setCompletedItems] = useState<number[]>([]);

    return (
        <>
            <h1>{heading}</h1>
            <div className="input-group mt-2">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Add item..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && inputValue.trim() !== "") {
                            setItemList([...itemList, inputValue]);
                            setInputValue("");
                        }
                    }}
                />
                <button
                    className="btn btn-primary"
                    onClick={() => {
                        if (inputValue.trim() !== "") {
                            setItemList([...itemList, inputValue]);
                            setInputValue("");
                        }
                    }}
                >
                    Add
                </button>

            </div>
            {itemList.length === 0 && <p>No item found</p>}
            <ul className="list-group">
                {itemList.map((item, index) => (
                    <li
                        className='list-group-item'
                        key={item}
                        onClick={() => {
                            setCompletedItems(
                                completedItems.includes(index)
                                    ? completedItems.filter(i => i !== index)
                                    : [...completedItems, index]
                            );
                        }}
                        style={{
                            textDecoration: completedItems.includes(index) ? 'line-through' : 'none',
                            cursor: 'pointer'
                        }}
                    >
                        {item}
                        <button
                            className="btn btn-sm btn-danger float-end"
                            onClick={(e) => {
                                e.stopPropagation();
                                setItemList(itemList.filter((_, i) => i !== index));
                            }}
                        >
                            ✕
                        </button>
                    </li>
                ))}
            </ul>


        </>
    );
}
export default ListGroup;