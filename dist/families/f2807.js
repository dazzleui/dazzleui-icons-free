import {createElement} from "react";
import {LinearHalloweenCandy} from "../icons/LinearHalloweenCandy.js";
const styles={linear:LinearHalloweenCandy};
function Candy({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Candy};
