import {createElement} from "react";
import {LinearHalloweenMask} from "../icons/LinearHalloweenMask.js";
const styles={linear:LinearHalloweenMask};
function Mask({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Mask};
