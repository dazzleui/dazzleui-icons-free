import {createElement} from "react";
import {LinearCodingSidebarFlip} from "../icons/LinearCodingSidebarFlip.js";
const styles={linear:LinearCodingSidebarFlip};
function SidebarFlip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SidebarFlip};
