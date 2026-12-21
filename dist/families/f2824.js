import {createElement} from "react";
import {LinearHalloweenHalloweenDecorations} from "../icons/LinearHalloweenHalloweenDecorations.js";
const styles={linear:LinearHalloweenHalloweenDecorations};
function HalloweenDecorations({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HalloweenDecorations};
