import {createElement} from "react";
import {LinearSecurityKey} from "../icons/LinearSecurityKey.js";
const styles={linear:LinearSecurityKey};
function Key({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Key};
