import {createElement} from "react";
import {LinearMoneyAustralSign} from "../icons/LinearMoneyAustralSign.js";
const styles={linear:LinearMoneyAustralSign};
function AustralSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AustralSign};
