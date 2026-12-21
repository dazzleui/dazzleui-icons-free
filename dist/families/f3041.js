import {createElement} from "react";
import {LinearMoneyMoneyBillStack} from "../icons/LinearMoneyMoneyBillStack.js";
const styles={linear:LinearMoneyMoneyBillStack};
function MoneyBillStack({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MoneyBillStack};
