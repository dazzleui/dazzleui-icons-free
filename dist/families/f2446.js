import {createElement} from "react";
import {LinearEditingCube} from "../icons/LinearEditingCube.js";
const styles={linear:LinearEditingCube};
function Cube({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Cube};
