import {createElement} from "react";
import {LinearDevicesDrawingTablet} from "../icons/LinearDevicesDrawingTablet.js";
const styles={linear:LinearDevicesDrawingTablet};
function DrawingTablet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DrawingTablet};
