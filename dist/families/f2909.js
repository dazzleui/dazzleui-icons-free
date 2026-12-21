import {createElement} from "react";
import {LinearMapsGlobe} from "../icons/LinearMapsGlobe.js";
const styles={linear:LinearMapsGlobe};
function Globe({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Globe};
