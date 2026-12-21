import {createElement} from "react";
import {LinearMoneyCreditCard} from "../icons/LinearMoneyCreditCard.js";
const styles={linear:LinearMoneyCreditCard};
function CreditCard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CreditCard};
