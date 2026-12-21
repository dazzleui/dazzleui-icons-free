import {createElement} from "react";
import {LinearShapesCrown} from "../icons/LinearShapesCrown.js";
const styles={linear:LinearShapesCrown};
function Crown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Crown};
