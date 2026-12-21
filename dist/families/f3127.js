import {createElement} from "react";
import {LinearSecurityDoNotEnter} from "../icons/LinearSecurityDoNotEnter.js";
const styles={linear:LinearSecurityDoNotEnter};
function DoNotEnter({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DoNotEnter};
