import {createElement} from "react";
import {LinearCodingCode} from "../icons/LinearCodingCode.js";
const styles={linear:LinearCodingCode};
function Code({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Code};
