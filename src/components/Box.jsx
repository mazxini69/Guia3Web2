import {useState} from "react";
export const Box = ({children}) => {
    const [isOpen, setIsOpen] = useState(true);
    
    return (
        <div className="box">
            <button 
            className="btn-toggle" onClick={() => setIsOpen(!isOpen)}>
                 {isOpen ? "–" : "+"}
                 </button>
                 {isOpen && children}
            </div>
    );
}