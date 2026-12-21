import {createElement} from "react";
import {LinearBusinessReceiptAlt2} from "../icons/LinearBusinessReceiptAlt2.js";
const styles={linear:LinearBusinessReceiptAlt2};
function ReceiptAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ReceiptAlt2};
