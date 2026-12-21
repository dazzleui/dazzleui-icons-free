import {createElement} from "react";
import {LinearHalloweenCleaver} from "../icons/LinearHalloweenCleaver.js";
const styles={linear:LinearHalloweenCleaver};
function Cleaver({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Cleaver};
