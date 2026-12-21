import {createElement} from "react";
import {LinearMoneyEuroCircle} from "../icons/LinearMoneyEuroCircle.js";
const styles={linear:LinearMoneyEuroCircle};
function EuroCircle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {EuroCircle};
