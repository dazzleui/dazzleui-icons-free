import {createElement} from "react";
import {LinearMapsLocationArrowAlt} from "../icons/LinearMapsLocationArrowAlt.js";
const styles={linear:LinearMapsLocationArrowAlt};
function LocationArrowAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LocationArrowAlt};
