import {createElement} from "react";
import {LinearTimeBellAlt} from "../icons/LinearTimeBellAlt.js";
const styles={linear:LinearTimeBellAlt};
function BellAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BellAlt};
