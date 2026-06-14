import {useState} from "react";
import './StyleToggler.css';

function StyleToggler() {

    const [highlighted, setHighlighted] = useState(false);

    const handleClick = () => {
        setHighlighted(isHighlighted => !isHighlighted);
    };

    return (
        <div>
            <p className={highlighted ? 'active': undefined}>
                Style me!
            </p>
            <button onClick={handleClick}>
                Toggle style
            </button>
        </div>
    );

}

export default StyleToggler;