import {createElement} from "react";
import {LinearShapesHeartCrack} from "../icons/LinearShapesHeartCrack.js";
const styles={linear:LinearShapesHeartCrack};
function HeartCrack({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HeartCrack};
