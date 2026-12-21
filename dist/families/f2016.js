import {createElement} from "react";
import {LinearBusinessCreditCardScan} from "../icons/LinearBusinessCreditCardScan.js";
const styles={linear:LinearBusinessCreditCardScan};
function CreditCardScan({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CreditCardScan};
