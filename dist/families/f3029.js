import {createElement} from "react";
import {LinearMoneyCreditCardArrowRight} from "../icons/LinearMoneyCreditCardArrowRight.js";
const styles={linear:LinearMoneyCreditCardArrowRight};
function CreditCardArrowRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CreditCardArrowRight};
