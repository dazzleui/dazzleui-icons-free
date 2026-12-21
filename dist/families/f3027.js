import {createElement} from "react";
import {LinearMoneyCreditCardAlt} from "../icons/LinearMoneyCreditCardAlt.js";
const styles={linear:LinearMoneyCreditCardAlt};
function CreditCardAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CreditCardAlt};
