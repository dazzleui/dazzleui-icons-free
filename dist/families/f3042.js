import {createElement} from "react";
import {LinearMoneyMoneyBill} from "../icons/LinearMoneyMoneyBill.js";
const styles={linear:LinearMoneyMoneyBill};
function MoneyBill({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MoneyBill};
