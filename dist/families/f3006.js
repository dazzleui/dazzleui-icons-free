import {createElement} from "react";
import {LinearMoneyCashRegister} from "../icons/LinearMoneyCashRegister.js";
const styles={linear:LinearMoneyCashRegister};
function CashRegister({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CashRegister};
