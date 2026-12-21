import {createElement} from "react";
import {LinearShapesDazzle} from "../icons/LinearShapesDazzle.js";
const styles={linear:LinearShapesDazzle};
function Dazzle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Dazzle};
