import {createElement} from "react";
import {LinearMoneyMoneyInsert} from "../icons/LinearMoneyMoneyInsert.js";
const styles={linear:LinearMoneyMoneyInsert};
function MoneyInsert({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MoneyInsert};
