import {createElement} from "react";
import {LinearMapsSearchAlt2} from "../icons/LinearMapsSearchAlt2.js";
const styles={linear:LinearMapsSearchAlt2};
function SearchAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SearchAlt2};
