import {createElement} from "react";
import {LinearMoneyCreditCardPlus} from "../icons/LinearMoneyCreditCardPlus.js";
const styles={linear:LinearMoneyCreditCardPlus};
function CreditCardPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CreditCardPlus};
