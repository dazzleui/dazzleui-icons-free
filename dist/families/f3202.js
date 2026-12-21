import {createElement} from "react";
import {LinearShapesSeal} from "../icons/LinearShapesSeal.js";
const styles={linear:LinearShapesSeal};
function Seal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Seal};
