import {createElement} from "react";
import {LinearShapesCubeAlt} from "../icons/LinearShapesCubeAlt.js";
const styles={linear:LinearShapesCubeAlt};
function CubeAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CubeAlt};
