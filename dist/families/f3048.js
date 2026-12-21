import {createElement} from "react";
import {LinearMoneyMoneyStack} from "../icons/LinearMoneyMoneyStack.js";
const styles={linear:LinearMoneyMoneyStack};
function MoneyStack({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MoneyStack};
