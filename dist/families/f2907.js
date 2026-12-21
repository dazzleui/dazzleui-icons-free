import {createElement} from "react";
import {LinearMapsGlobeAlt} from "../icons/LinearMapsGlobeAlt.js";
const styles={linear:LinearMapsGlobeAlt};
function MapsGlobeAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MapsGlobeAlt};
