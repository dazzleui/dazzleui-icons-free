import {createElement} from "react";
import {LinearEducationRulerTraingle} from "../icons/LinearEducationRulerTraingle.js";
const styles={linear:LinearEducationRulerTraingle};
function RulerTraingle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RulerTraingle};
