import {createElement} from "react";
import {LinearTextFormattingSigma} from "../icons/LinearTextFormattingSigma.js";
const styles={linear:LinearTextFormattingSigma};
function Sigma({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Sigma};
