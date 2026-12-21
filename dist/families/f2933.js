import {createElement} from "react";
import {LinearMapsSearchAlt} from "../icons/LinearMapsSearchAlt.js";
const styles={linear:LinearMapsSearchAlt};
function SearchAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SearchAlt};
