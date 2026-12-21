import {createElement} from "react";
import {LinearShapesOctagon} from "../icons/LinearShapesOctagon.js";
const styles={linear:LinearShapesOctagon};
function Octagon({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Octagon};
