import {createElement} from "react";
import {LinearCodingSquareTerminal} from "../icons/LinearCodingSquareTerminal.js";
const styles={linear:LinearCodingSquareTerminal};
function SquareTerminal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareTerminal};
