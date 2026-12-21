import {createElement} from "react";
import {LinearMoneyMoneyWithdrawal} from "../icons/LinearMoneyMoneyWithdrawal.js";
const styles={linear:LinearMoneyMoneyWithdrawal};
function MoneyWithdrawal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MoneyWithdrawal};
