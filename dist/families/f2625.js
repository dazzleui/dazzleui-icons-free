import {createElement} from "react";
import {LinearEnergySunAlt} from "../icons/LinearEnergySunAlt.js";
const styles={linear:LinearEnergySunAlt};
function SunAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SunAlt};
