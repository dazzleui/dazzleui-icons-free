import {createElement} from "react";
import {LinearMoneyCreditCardAlt1} from "../icons/LinearMoneyCreditCardAlt1.js";
const styles={linear:LinearMoneyCreditCardAlt1};
function CreditCardAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CreditCardAlt1};
