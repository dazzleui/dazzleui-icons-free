import {createElement} from "react";
import {LinearAutomotiveGaugeLow} from "../icons/LinearAutomotiveGaugeLow.js";
const styles={linear:LinearAutomotiveGaugeLow};
function GaugeLow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GaugeLow};
