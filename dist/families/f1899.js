import {createElement} from "react";
import {LinearAutomotiveCar} from "../icons/LinearAutomotiveCar.js";
const styles={linear:LinearAutomotiveCar};
function Car({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Car};
