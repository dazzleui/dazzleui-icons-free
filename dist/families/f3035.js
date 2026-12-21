import {createElement} from "react";
import {LinearMoneyDollarSign} from "../icons/LinearMoneyDollarSign.js";
const styles={linear:LinearMoneyDollarSign};
function DollarSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DollarSign};
