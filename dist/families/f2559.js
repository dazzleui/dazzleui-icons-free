import {createElement} from "react";
import {LinearEducationLayerGroup} from "../icons/LinearEducationLayerGroup.js";
const styles={linear:LinearEducationLayerGroup};
function LayerGroup({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LayerGroup};
