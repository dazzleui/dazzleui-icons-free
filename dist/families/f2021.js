import {createElement} from "react";
import {LinearBusinessMarker} from "../icons/LinearBusinessMarker.js";
const styles={linear:LinearBusinessMarker};
function Marker({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Marker};
