import {createElement} from "react";
import {LinearHalloweenCrow} from "../icons/LinearHalloweenCrow.js";
const styles={linear:LinearHalloweenCrow};
function Crow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Crow};
