import {createElement} from "react";
import {LinearShapesSquareDazzle} from "../icons/LinearShapesSquareDazzle.js";
const styles={linear:LinearShapesSquareDazzle};
function SquareDazzle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareDazzle};
