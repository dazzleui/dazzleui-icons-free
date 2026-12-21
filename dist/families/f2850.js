import {createElement} from "react";
import {LinearHalloweenWand} from "../icons/LinearHalloweenWand.js";
const styles={linear:LinearHalloweenWand};
function Wand({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Wand};
