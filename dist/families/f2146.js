import {createElement} from "react";
import {LinearCodingSidebar} from "../icons/LinearCodingSidebar.js";
const styles={linear:LinearCodingSidebar};
function Sidebar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Sidebar};
