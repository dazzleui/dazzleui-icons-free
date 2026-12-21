import {createElement} from "react";
import {LinearMoneyMoneyCheck} from "../icons/LinearMoneyMoneyCheck.js";
const styles={linear:LinearMoneyMoneyCheck};
function MoneyCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MoneyCheck};
