import {createElement} from "react";
import {LinearBusinessCalculator} from "../icons/LinearBusinessCalculator.js";
const styles={linear:LinearBusinessCalculator};
function Calculator({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Calculator};
