import {createElement} from "react";
import {LinearHalloweenBat} from "../icons/LinearHalloweenBat.js";
const styles={linear:LinearHalloweenBat};
function Bat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Bat};
