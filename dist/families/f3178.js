import {createElement} from "react";
import {LinearShapesCubeAlt2} from "../icons/LinearShapesCubeAlt2.js";
const styles={linear:LinearShapesCubeAlt2};
function CubeAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CubeAlt2};
