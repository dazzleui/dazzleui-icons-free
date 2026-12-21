import {createElement} from "react";
import {LinearShapesDiamondXmark} from "../icons/LinearShapesDiamondXmark.js";
const styles={linear:LinearShapesDiamondXmark};
function DiamondXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiamondXmark};
