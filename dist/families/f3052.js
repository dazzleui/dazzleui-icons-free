import {createElement} from "react";
import {LinearMoneyPoundSign} from "../icons/LinearMoneyPoundSign.js";
const styles={linear:LinearMoneyPoundSign};
function PoundSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PoundSign};
