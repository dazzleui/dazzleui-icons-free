import {createElement} from "react";
import {LinearCodingSquareCode} from "../icons/LinearCodingSquareCode.js";
const styles={linear:LinearCodingSquareCode};
function SquareCode({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareCode};
