import {createElement} from "react";
import {LinearBusinessReceiptAlt1} from "../icons/LinearBusinessReceiptAlt1.js";
const styles={linear:LinearBusinessReceiptAlt1};
function ReceiptAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ReceiptAlt1};
