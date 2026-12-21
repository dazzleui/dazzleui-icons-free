import {createElement} from "react";
import {LinearBusinessReceiptAlt} from "../icons/LinearBusinessReceiptAlt.js";
const styles={linear:LinearBusinessReceiptAlt};
function ReceiptAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ReceiptAlt};
